// Lee la tabla de ideas/turing.md, busca la foto libre de cada ganador en Wikimedia y guarda datos + miniaturas.
// Uso: node herramientas/traer-ganadores.mjs <ruta a turing.md>
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
const md = await readFile(process.argv[2], 'utf8');
const TITULOS = {
  'Jim Gray': 'Jim Gray (computer scientist)', 'John Cocke': 'John Cocke (computer scientist)', 'Robert Kahn': 'Bob Kahn',
  'David Patterson': 'David Patterson (computer scientist)', 'Charles H. Bennett': 'Charles H. Bennett (physicist)',
  'John McCarthy': 'John McCarthy (computer scientist)', 'Fred Brooks': 'Fred Brooks',
};
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const UA = { 'User-Agent': 'galeria-local/0.1 (uso educativo)' };
const lista = [];
for (const m of md.matchAll(/^\| (\d{4}) \| (.+?) \| (.+?) \| (.+?) \|\r?$/gm)) {
  for (const crudo of m[2].split(',')) {
    const nombre = crudo.replace('✎', '').trim();
    lista.push({ slug: slug(nombre), nombre, ano: +m[1], aporte: m[3].replaceAll('*', ''), tema: m[4], foto: null });
  }
}
const api = async (host, p) => {
  const r = await fetch(`https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', ...p }), { headers: UA });
  if (!r.ok) throw new Error(`${host} ${r.status}`);
  return r.json();
};
const porTitulo = new Map(lista.map((g) => [TITULOS[g.nombre] ?? g.nombre, g]));
const titulos = [...porTitulo.keys()];
for (let i = 0; i < titulos.length; i += 45) {
  const { query } = await api('en.wikipedia.org', { action: 'query', redirects: '1', prop: 'pageimages|description', piprop: 'thumbnail|name', pithumbsize: '330', pilimit: '50', pilicense: 'free', titles: titulos.slice(i, i + 45).join('|') });
  const de = new Map([...(query.redirects ?? []), ...(query.normalized ?? [])].map((r) => [r.to, r.from]));
  for (const p of query.pages) {
    let t = p.title; while (!porTitulo.has(t) && de.has(t)) t = de.get(t);
    const g = porTitulo.get(t);
    if (!g) { console.log('SIN CRUCE', p.title); continue; }
    g._desc = p.description;
    if (p.thumbnail) g.foto = { archivo: p.pageimage, url: p.thumbnail.source };
  }
}
const conFoto = lista.filter((g) => g.foto);
const limpio = (h) => (h ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
for (let i = 0; i < conFoto.length; i += 45) {
  const lote = conFoto.slice(i, i + 45);
  const { query } = await api('commons.wikimedia.org', { action: 'query', prop: 'imageinfo', iiprop: 'extmetadata|url', titles: lote.map((g) => 'File:' + g.foto.archivo.replaceAll('_', ' ')).join('|') });
  for (const p of query.pages) {
    const g = lote.find((x) => 'File:' + x.foto.archivo.replaceAll('_', ' ') === p.title); const ii = p.imageinfo?.[0];
    if (!g || !ii) { console.log('SIN LICENCIA', p.title); continue; }
    const e = ii.extmetadata;
    Object.assign(g.foto, { autor: limpio(e.Artist?.value), licencia: e.LicenseShortName?.value ?? '', enlace: ii.descriptionurl });
  }
}
await mkdir('src/assets/retratos', { recursive: true });
const cola = [...conFoto];
await Promise.all([1].map(async () => {
  for (let g; (g = cola.shift());) {
    const ext = g.foto.url.split('?')[0].split('.').pop().toLowerCase(); const ruta = `src/assets/retratos/${g.slug}.${ext}`;
    g.foto.local = `${g.slug}.${ext}`;
    try { await access(ruta); continue; } catch {}
    for (let n = 0; n < 4; n++) {
      const r = await fetch(g.foto.url, { headers: UA, signal: AbortSignal.timeout(20000) });
      if (r.ok) { await writeFile(ruta, Buffer.from(await r.arrayBuffer())); break; }
      if (n === 3) { console.log('FALLO', g.nombre, r.status); g.foto = null; }
      else await new Promise((s) => setTimeout(s, 4000 * (n + 1)));
    }
  }
}));
for (const g of lista) { console.log(g.ano, g.nombre, '|', g._desc, '|', g.foto ? `${g.foto.local} ${g.foto.licencia}` : '—'); delete g._desc; if (g.foto) delete g.foto.url; }
await writeFile('src/data/ganadores.json', JSON.stringify(lista, null, 1) + '\n');
console.log(lista.length, 'ganadores,', lista.filter((g) => g.foto).length, 'con foto');

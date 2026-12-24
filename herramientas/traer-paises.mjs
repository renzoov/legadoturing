// País actual del lugar de nacimiento de cada ganador, desde Wikidata -> src/data/paises.json
// Es un punto de partida: cada dato se contrasta al construir el perfil.
import { readFileSync, writeFileSync } from 'node:fs';
const gs = JSON.parse(readFileSync(new URL('../src/data/ganadores.json', import.meta.url)));
// Q185667 = Premio Turing (P166 premio recibido, P19 lugar de nacimiento, P17 país)
const q = `SELECT ?p ?pLabel ?lLabel ?c ?cLabel ?alt WHERE { ?p wdt:P166 wd:Q185667 . OPTIONAL { ?p wdt:P19 ?l . OPTIONAL { ?l wdt:P17 ?c } } OPTIONAL { ?p skos:altLabel ?alt FILTER(lang(?alt)="en") } SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } }`;
const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: { 'User-Agent': 'investigacion-local/1.0', Accept: 'application/sparql-results+json' }, signal: AbortSignal.timeout(50000) });
if (!r.ok) throw new Error(`Wikidata ${r.status}`);
const n = (t) => t.normalize('NFD').replace(/[\u0300-\u036f.]/g, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim(), corto = (t) => { const p = n(t).split(' '); return `${p[0]} ${p.at(-1)}`; };
// Nombre con el que figuran en Wikidata cuando no coincide con el nuestro
const OTRO = { 'Tony Hoare': 'C. A. R. Hoare', 'Fred Brooks': 'Frederick Brooks', 'Ron Rivest': 'Ronald Rivest', 'Andrew Barto': 'Andrew G. Barto', 'Charles H. Bennett': 'Charles Bennett' };
const por = new Map();
for (const b of (await r.json()).results.bindings) { const id = b.p.value; const o = por.get(id) ?? { id, nombres: new Set(), lugar: b.lLabel?.value, paises: new Set() }; o.nombres.add(n(b.pLabel.value)); if (b.alt) o.nombres.add(n(b.alt.value)); if (b.cLabel) o.paises.add(b.cLabel.value); por.set(id, o); }
const ps = [...por.values()], out = {}, mal = [];
for (const g of gs) { const c = ps.filter((p) => p.nombres.has(n(OTRO[g.nombre] ?? g.nombre))), d = c.length ? c : ps.filter((p) => [...p.nombres].some((x) => corto(x) === corto(g.nombre))); if (d.length !== 1 || d[0].paises.size !== 1) mal.push([g.nombre, d.map((x) => [x.id, x.lugar, [...x.paises].join('/')])]); if (d.length === 1) out[g.slug] = { lugar: d[0].lugar ?? null, pais: [...d[0].paises][0] ?? null, enlace: d[0].id }; }
// No figuran con el premio en Wikidata. De Andrew Barto no hay lugar de nacimiento: se deja sin confirmar.
out['charles-h-bennett'] ??= { lugar: 'Nueva York', pais: 'Estados Unidos', enlace: 'http://www.wikidata.org/entity/Q92931' };
out['andrew-barto'] ??= { lugar: null, pais: null, enlace: 'http://www.wikidata.org/entity/Q4756294' };
for (const o of Object.values(out)) if (o.pais === 'República Popular China') o.pais = 'China';
writeFileSync(new URL('../src/data/paises.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
console.log(ps.length, 'en Wikidata;', Object.keys(out).length, 'de', gs.length); console.log(JSON.stringify(mal, null, 0)); console.log('Sin pareja:', ps.filter((p) => !Object.values(out).some((o) => o.enlace === p.id)).map((p) => [p.id, [...p.nombres].slice(0, 4).join('|'), p.lugar, [...p.paises].join('/')].join(' ')).join('\n'));
const c = {}; for (const g of gs) { const p = out[g.slug]?.pais ?? '¿?'; (c[p] ??= []).push(g.nombre); } for (const [p, l] of Object.entries(c).sort((a, b) => b[1].length - a[1].length)) console.log(p, l.length, l.length < 9 ? l.join(', ') : '');

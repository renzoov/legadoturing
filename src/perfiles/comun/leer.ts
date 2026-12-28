// Lee el texto y las fuentes de una persona de investigacion/, para que la web y el borrador digan siempre lo mismo.
const textos = import.meta.glob<string>('../../../investigacion/*-texto.md', { eager: true, query: '?raw', import: 'default' });
const estudios = import.meta.glob<string>(['../../../investigacion/*.md', '!../../../investigacion/*-texto.md'], { eager: true, query: '?raw', import: 'default' });
const linea = (t: string) => t.replace(/`(.+?)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>');
const bloque = (b: string) => { const ls = b.split('\n'); return /^\d\. /.test(ls[0]) ? `<ol>${ls.map((l) => `<li>${linea(l.slice(3))}</li>`).join('')}</ol>` : ls[0].startsWith('- ') ? `<ul>${ls.map((l) => `<li>${linea(l.slice(2))}</li>`).join('')}</ul>` : `<p>${linea(ls.join(' '))}</p>`; };
export interface Foto { parte: number; orden: number; tras: number; archivo: string; alt: string; pie: string; autor: string; licencia: string; urlLicencia: string; url: string }

export function leer(slug: string, cortos: string[]) {
  const md = textos[`../../../investigacion/${slug}-texto.md`], est = estudios[`../../../investigacion/${slug}.md`];
  if (!md || !est) throw new Error(`Falta el texto o las fuentes de ${slug} en investigacion/`);
  const todas = md.replace(/\r/g, '').split(/^## /m).slice(1).map((s) => { const [t, ...r] = s.split('\n'); return { titulo: t.replace(/^\d+\. /, ''), bloques: r.join('\n').trim().split(/\n\n+/).map(bloque) }; });
  if (todas.length - 1 !== cortos.length) throw new Error(`${slug}: ${todas.length - 1} partes y ${cortos.length} nombres cortos`);
  // Las filas de la tabla «Fuentes» con cuatro columnas: clave, enlace, tipo y qué aporta
  const fuentes = est.replace(/\r/g, '').split(/^## /m).find((x) => x.startsWith('Fuentes'))!.split('\n').filter((l) => /^\| \w+ \| .*\]\(/.test(l)).map((l) => { const c = l.split('|').map((x) => x.trim()); return { que: c[2].replace(/\[(.+?)\]\((\S+?)\)(?=[^)]|$)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>'), para: c[4] }; });
  return { lema: todas[0].bloques.at(-1)!.replace(/<\/?p>/g, ''), secciones: todas.slice(1).map((s, i) => ({ ...s, id: `p${i + 1}`, corto: cortos[i] })), fuentes };
}

// Las listas «**Título.** texto» de «Hoy» y «Para seguir», separadas en título y texto
export const lista = (h: string) => [...h.matchAll(/<li><b>(.*?)<\/b>\s*(.*?)<\/li>/g)].map((m) => ({ t: m[1].replace(/[.:]$/, ''), d: m[2][0] === '<' ? m[2] : m[2][0].toUpperCase() + m[2].slice(1) }));

// Las fotos de una carpeta con su texto alternativo, listas para poner en <img>
export const imagenes = (glob: Record<string, { default: ImageMetadata }>, creditos: { archivo: string; alt: string }[]) => {
  const F = Object.fromEntries(Object.entries(glob).map(([k, v]) => [k.split('/').pop()!.slice(0, -5), v.default])), de = (n: string) => ({ src: F[n].src, width: F[n].width, height: F[n].height });
  return { cara: de('cara'), f: Object.fromEntries(creditos.map((c) => [c.archivo, { ...de(c.archivo), alt: c.alt, loading: 'lazy' as const }])) };
};

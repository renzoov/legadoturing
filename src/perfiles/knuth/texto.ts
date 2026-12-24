// El texto aprobado se lee del propio borrador: los bocetos usan exactamente las mismas palabras.
import md from '../../../investigacion/donald-knuth-texto.md?raw';
const linea = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/(www-cs-faculty\.stanford\.edu\/~knuth)/, '<a href="https://$1/" target="_blank" rel="noopener">$1</a>');
const bloque = (b: string) => { const ls = b.split('\n'), p = ls.filter((l) => !l.startsWith('- ')), li = ls.filter((l) => l.startsWith('- ')); return (p.length ? `<p>${linea(p.join(' '))}</p>` : '') + (li.length ? `<ul>${li.map((l) => `<li>${linea(l.slice(2))}</li>`).join('')}</ul>` : ''); };
const todas = md.replace(/\r/g, '').split(/^## /m).slice(1).map((s) => { const [t, ...r] = s.split('\n'); return { titulo: t.replace(/^\d+\. /, ''), bloques: r.join('\n').trim().split(/\n\n+/).filter((b) => !b.startsWith('*Aviso')).map(bloque) }; });
const cortos = ['Inicios', 'Estudios', 'Carrera', 'El aporte', 'Las letras', 'Hoy', 'Manías', 'Más'];
export const LEMA = todas[0].bloques.at(-1)!.replace(/<\/?p>/g, '');
export const SECCIONES = todas.slice(1).map((s, i) => ({ ...s, id: `p${i + 1}`, corto: cortos[i] }));

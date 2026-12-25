// El texto aprobado se lee del propio borrador: los bocetos usan exactamente las mismas palabras.
import md from '../../../investigacion/martin-hellman-texto.md?raw';
const linea = (t: string) => t.replace(/`(.+?)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>');
const bloque = (b: string) => { const ls = b.split('\n'); return /^\d\. /.test(ls[0]) ? `<ol>${ls.map((l) => `<li>${linea(l.slice(3))}</li>`).join('')}</ol>` : ls[0].startsWith('- ') ? `<ul>${ls.map((l) => `<li>${linea(l.slice(2))}</li>`).join('')}</ul>` : `<p>${linea(ls.join(' '))}</p>`; };
const todas = md.replace(/\r/g, '').split(/^## /m).slice(1).map((s) => { const [t, ...r] = s.split('\n'); return { titulo: t.replace(/^\d+\. /, ''), bloques: r.join('\n').trim().split(/\n\n+/).filter((b) => !b.startsWith('*Aviso')).map(bloque) }; });
const cortos = ['El Bronx', 'Dorothie', 'La locura', 'El Turing', 'La pelea', 'El mapa', 'La paz', 'Hoy', 'El vuelo', 'Más'];
export const LEMA = todas[0].bloques.at(-1)!.replace(/<\/?p>/g, '');
export const SECCIONES = todas.slice(1).map((s, i) => ({ ...s, id: `p${i + 1}`, corto: cortos[i] }));

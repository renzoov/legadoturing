// Marcas de la tanda 2, sobre una rejilla de 64 × 64. p = papel, t = tinta, a = acento.
export type Tono = { p: string; t: string; a: string; l?: string };
export const TONOS: Record<'oscuro' | 'claro' | 'una', Tono> = {
  oscuro: { p: '#ffffff', t: '#1a1f5e', a: '#ff6b4a' },
  claro: { p: '#1f2a9c', t: '#ffffff', a: '#ff6b4a' },
  una: { p: '#111111', t: '#ffffff', a: '#111111' },
};
/** Cuadrado con dientes de sello: n mordiscos de radio r por lado */
const sello = (x: number, w: number, n: number, r: number) => {
  const s = w / n, l = s / 2 - r, lado = (dx: number, dy: number) => `l${l * dx} ${l * dy}a${r} ${r} 0 0 0 ${2 * r * dx} ${2 * r * dy}l${l * dx} ${l * dy}`.repeat(n);
  return `M${x} ${x}${lado(1, 0)}${lado(0, 1)}${lado(-1, 0)}${lado(0, -1)}z`;
};
let ids = 0;
export interface Logo { nombre: string; idea: string; pila?: boolean; fav?: string; marca: (c: Tono) => string }
export const LOGOS: Logo[] = [
  { nombre: 'El sello', idea: 'Un sello con las iniciales. Es la pieza de la portada convertida en marca.', pila: true, marca: (c) => `<path d="${sello(3, 58, 6, 2.7)}" fill="${c.p}"/><path d="M11 11H53V53H11z" fill="${c.a === c.p ? c.t : c.a}"/><path d="M15 18h7v21h10v7H15zM29 18h20v7h-6.5v21h-7V25H29z" fill="${c.a === c.p ? c.p : (c.l ?? '#1a1f5e')}"/>` },
  { nombre: 'El matasellos', idea: 'La marca de tinta que certifica que algo llegó: círculo, T y ondas.', marca: (c) => `<circle cx="32" cy="32" r="27" fill="none" stroke="${c.p}" stroke-width="5"/><path d="M18 17H46V26H37V48H27V26H18z" fill="${c.a}"/><path d="M9 35q4-5 8 0t7 0M9 43q4-5 8 0t7 0M40 35q4-5 8 0t7 0M40 43q4-5 8 0t7 0" fill="none" stroke="${c.p}" stroke-width="3.4"/>` },
  { nombre: 'La cinta', idea: 'La T nace de la máquina de Turing: tres casillas de cinta y el cabezal que lee la del centro.', marca: (c) => `<path d="M3 9H61V31H3z" fill="${c.p}"/><path d="M8 14H20V26H8zM44 14H56V26H44z" fill="${c.t}"/><path d="M23 9H41V57H23z" fill="${c.a}"/>` },
  { nombre: 'La T dentada', idea: 'Una T recortada como un sello, con el borde perforado. Una sola forma y un solo color.', marca: (c) => { const id = `m${++ids}`, P = [[8, 5], [16, 5], [24, 5], [32, 5], [40, 5], [48, 5], [56, 5], [4, 13], [4, 21], [60, 13], [60, 21], [10, 27], [18, 27], [46, 27], [54, 27], [22, 35], [22, 43], [22, 51], [42, 35], [42, 43], [42, 51], [28, 59], [36, 59]]; return `<mask id="${id}"><path d="M4 5H60V27H42V59H22V27H4z" fill="#fff"/>${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.7"/>`).join('')}</mask><path d="M4 5H60V27H42V59H22V27H4z" fill="${c.p}" mask="url(#${id})"/>`; } },
  { nombre: 'El cabezal', idea: 'El marco que señala una casilla: aquí se detiene la mirada, en una persona.', marca: (c) => `<path d="M8 7H56V47H8z" fill="none" stroke="${c.a}" stroke-width="7"/><path d="M22 51H42L32 62z" fill="${c.a}"/><path d="M20 16H44V24H36.500V39H27.500V24H20z" fill="${c.p}"/>` },
  { nombre: 'El monograma', idea: 'La L sostiene a la T: el legado es la base de lo que vino después.', pila: true, marca: (c) => `<path d="M6 6H18V46H60V58H6z" fill="${c.p}"/><path d="M24 6H60V18H48V42H36V18H24z" fill="${c.a}"/>` },
  { nombre: 'La persona', idea: 'La ventana del retrato de cada sello. Pone a la gente por delante de la técnica.', marca: (c) => `<path d="M6 61V30a26 26 0 0 1 52 0V61z" fill="${c.p}"/><circle cx="32" cy="28" r="10.500" fill="${c.a === c.p ? c.t : c.a}"/><path d="M13 61a19 19 0 0 1 38 0z" fill="${c.a === c.p ? c.t : c.a}"/>` },
  { nombre: 'Los agujeros', idea: 'Una T hecha con los puntos de una cinta perforada, como los primeros programas.', marca: (c) => Array.from({ length: 25 }, (_, i) => { const x = i % 5, y = Math.floor(i / 5), on = y === 0 || x === 2; return `<circle cx="${8 + x * 12}" cy="${8 + y * 12}" r="${on ? 5.6 : 2.2}" fill="${on ? c.a : c.p}"/>`; }).join('') },
  { nombre: 'El estado', idea: 'Un círculo con una flecha que vuelve a él: así se dibuja un paso de la máquina de Turing.', marca: (c) => `<circle cx="27" cy="39" r="19" fill="none" stroke="${c.p}" stroke-width="7"/><circle cx="27" cy="39" r="7" fill="${c.a}"/><path d="M31 13C35-1 61 3 58 20C57 27 53 30 50 31" fill="none" stroke="${c.a}" stroke-width="6"/><path d="M53 21L44 34L59 37z" fill="${c.a}"/>` },
  { nombre: 'La L que viaja', idea: 'El pie de la L se vuelve las ondas de un matasellos: ideas que siguen en camino.', marca: (c) => `<path d="M6 5H19V59H6z" fill="${c.p}"/><path d="M23 34q5-6 10 0t10 0t10 0t8-3M23 45q5-6 10 0t10 0t10 0t8-3M23 56q5-6 10 0t10 0t10 0t8-3" fill="none" stroke="${c.a}" stroke-width="5.500"/>` },
];
type Cual = keyof typeof TONOS | Tono;
const de = (t: Cual) => (typeof t === 'string' ? TONOS[t] : t);
export const svg = (l: Logo, tono: Cual) => `<svg viewBox="0 0 64 64" aria-hidden="true">${l.marca(de(tono))}</svg>`;
export const bloque = (l: Logo, tono: Cual) => `<span class="logo${l.pila ? ' pila' : ''}">${svg(l, tono)}<span class="txt">${l.pila ? '<span>Legado</span><span>Turing</span>' : 'Legado Turing'}</span></span>`;
/** Favicon: la marca sobre fondo azul, para que se vea en pestañas claras y oscuras */
export const uri = (l: Logo, tono: Cual = 'oscuro', fondo = '#1f2a9c') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${fondo}"/><g transform="translate(6.4 6.4) scale(.8)">${l.marca(de(tono))}</g></svg>`)}`;

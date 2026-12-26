// La máquina que se copia (C. Langton, 1984, a partir de la de Codd) y una pequeña base de datos
const R = '000000 000012 000020 000030 000050 000063 000071 000112 000122 000132 000212 000220 000230 000262 000272 000320 000525 000622 000722 001022 001120 002020 002030 002050 002125 002220 002322 005222 012321 012421 012525 012621 012721 012751 014221 014321 014421 014721 016251 017221 017255 017521 017621 017721 025271 100011 100061 100077 100111 100121 100211 100244 100277 100511 101011 101111 101244 101277 102026 102121 102211 102244 102263 102277 102327 102424 102626 102644 102677 102710 102727 105427 111121 111221 111244 111251 111261 111277 111522 112121 112221 112244 112251 112277 112321 112424 112621 112727 113221 122244 122277 122434 122547 123244 123277 124255 124267 125275 200012 200022 200042 200071 200122 200152 200212 200222 200232 200242 200250 200262 200272 200326 200423 200517 200522 200575 200722 201022 201122 201222 201422 201722 202022 202032 202052 202073 202122 202152 202212 202222 202272 202321 202422 202452 202520 202552 202622 202722 203122 203216 203226 203422 204222 205122 205212 205222 205521 205725 206222 206722 207122 207222 207422 207722 211222 211261 212222 212242 212262 212272 214222 215222 216222 217222 222272 222442 222462 222762 222772 300013 300022 300041 300076 300123 300421 300622 301021 301220 302511 401120 401220 401250 402120 402221 402326 402520 403221 500022 500215 500225 500232 500272 500520 502022 502122 502152 502220 502244 502722 512122 512220 512422 512722 600011 600021 602120 612125 612131 612225 700077 701120 701220 701250 702120 702221 702251 702321 702525 702720';
const T = new Map<number, number>();
for (const r of R.split(' ')) { const [c, n, e, s, w, o] = [...r].map(Number); for (const [a, b, d, f] of [[n, e, s, w], [e, s, w, n], [s, w, n, e], [w, n, e, s]]) T.set(c * 4096 + a * 512 + b * 64 + d * 8 + f, o); }
const P = ['022222222000000', '217014014200000', '202222220200000', '272000021200000', '212000021200000', '202000021200000', '272000021200000', '212222221222220', '207107107111112', '022222222222220'];
export interface Mundo { w: number; h: number; c: Uint8Array; t: number }
export function mundo(w: number, h: number): Mundo { const c = new Uint8Array(w * h), x0 = Math.floor(w / 2) - 8, y0 = Math.floor(h / 2) - 5; P.forEach((f, y) => [...f].forEach((v, x) => (c[(y + y0) * w + x + x0] = +v))); return { w, h, c, t: 0 }; }
export function tic(m: Mundo) { const { w, h, c } = m, n = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, a = y ? c[i - w] : 0, b = x < w - 1 ? c[i + 1] : 0, d = y < h - 1 ? c[i + w] : 0, f = x ? c[i - 1] : 0; if (c[i] || a || b || d || f) n[i] = T.get(c[i] * 4096 + a * 512 + b * 64 + d * 8 + f) ?? c[i]; } m.c = n; m.t++; }
/** Bucles que hay: cada copia tarda 151 pasos; se cuentan los trozos separados */
export function trozos(m: Mundo) { const v = new Uint8Array(m.c.length); let k = 0; for (let i = 0; i < v.length; i++) if (m.c[i] && !v[i]) { let q = [i], n = 0; v[i] = 1; while (q.length) { const j = q.pop()!; n++; for (const d of [1, -1, m.w, -m.w]) if (m.c[j + d] && !v[j + d]) { v[j + d] = 1; q.push(j + d); } } if (n > 60) k++; } return k; }

export type Fila = Record<string, string | number>;
export const PAS: Fila[] = [{ pasajero: 'Ana', vuelo: 'CD 12' }, { pasajero: 'Luis', vuelo: 'CD 40' }, { pasajero: 'Eva', vuelo: 'CD 12' }, { pasajero: 'Pau', vuelo: 'CD 27' }];
export const VUE: Fila[] = [{ vuelo: 'CD 12', destino: 'Lima' }, { vuelo: 'CD 27', destino: 'Oslo' }, { vuelo: 'CD 40', destino: 'Roma' }];
export const une = (a: Fila[], b: Fila[], x: string, y: string) => a.flatMap((p) => b.filter((q) => q[y] === p[x]).map((q) => ({ ...p, ...q })));

export const EMP = [{ n: 'Rosa', s: 4000, j: '' }, { n: 'Hugo', s: 2600, j: 'Rosa' }, { n: 'Inés', s: 4300, j: 'Rosa' }, { n: 'Omar', s: 2900, j: 'Hugo' }, { n: 'Lola', s: 2100, j: 'Hugo' }, { n: 'Iván', s: 3100, j: 'Inés' }];
type E = (typeof EMP)[0]; const jefe = (e: E) => EMP.find((x) => x.n === e.j);
export const PREG: { p: string; q: string; f: (e: E) => boolean }[] = [
  { p: '¿Quién gana más que su jefe?', q: 'SELECT e.nombre FROM empleados e, empleados j WHERE e.jefe = j.nombre AND e.sueldo > j.sueldo', f: (e) => !!jefe(e) && e.s > jefe(e)!.s },
  { p: '¿Quién no tiene jefe?', q: 'SELECT nombre FROM empleados WHERE jefe IS NULL', f: (e) => !e.j },
  { p: '¿Quién gana menos de 3.000?', q: 'SELECT nombre FROM empleados WHERE sueldo < 3000', f: (e) => e.s < 3000 },
  { p: '¿Quién trabaja para Hugo?', q: "SELECT nombre FROM empleados WHERE jefe = 'Hugo'", f: (e) => e.j === 'Hugo' },
];

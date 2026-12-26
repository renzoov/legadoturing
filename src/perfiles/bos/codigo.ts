// Enredos, exploración, parejas, tambor y frío
export type P = [number, number]; export type Red = { t: string; n: P[]; e: P[]; m: number };
/** Tres enredos: los dos primeros tienen solución y el último no */
export const REDES: Red[] = [
  { t: 'Fácil', m: 0, n: [[180, 420], [500, 70], [820, 420], [500, 330], [390, 240], [620, 240]], e: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 4], [1, 4], [2, 5], [1, 5]] },
  { t: 'Difícil', m: 0, n: [[120, 90], [500, 60], [880, 90], [250, 260], [500, 200], [750, 260], [120, 440], [500, 330], [880, 440]], e: [[0, 1], [1, 2], [0, 6], [2, 8], [6, 8], [0, 3], [3, 6], [3, 4], [4, 1], [4, 5], [5, 2], [5, 8], [7, 3], [7, 5], [7, 6]] },
  { t: 'Imposible', m: 1, n: [[200, 110], [500, 60], [800, 110], [200, 400], [500, 450], [800, 400]], e: [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]] },
];
const lado = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
export function cruces(n: P[], e: P[]): P[] { const r: P[] = []; for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) { const [a, b] = e[i], [c, d] = e[j]; if (a === c || a === d || b === c || b === d) continue; if (lado(n[a], n[b], n[c]) * lado(n[a], n[b], n[d]) < 0 && lado(n[c], n[d], n[a]) * lado(n[c], n[d], n[b]) < 0) r.push([i, j]); } return r; }
/** Los puntos en círculo, en un orden que los deja enredados */
export const revuelto = (r: Red): P[] => r.n.map((_, i) => { const k = (i * (r.n.length % 5 ? 5 : 3) + 1) % r.n.length, a = (k / r.n.length) * 6.2832 - 1.4; return [500 + 370 * Math.cos(a), 262 + 200 * Math.sin(a)]; });

export const CLAROS: P[] = [[70, 260], [220, 140], [210, 390], [370, 70], [390, 230], [360, 450], [530, 150], [560, 330], [530, 470], [700, 70], [720, 230], [710, 430], [880, 140], [900, 350]];
export const SENDAS: P[] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 7], [5, 8], [6, 9], [6, 10], [7, 10], [7, 11], [10, 12], [11, 13], [9, 12]];
/** Pasos de la exploración: avanzar o volver */
export function explora(): { de: number; a: number; vuelve: boolean }[] { const r: { de: number; a: number; vuelve: boolean }[] = [], ya = new Set([0]); const f = (c: number) => { for (const x of SENDAS.filter((s) => s.includes(c)).map(([a, b]) => (a === c ? b : a)).sort((a, b) => a - b)) if (!ya.has(x)) { ya.add(x); r.push({ de: c, a: x, vuelve: false }); f(x); r.push({ de: x, a: c, vuelve: true }); } }; f(0); return r; }

export const SABE = [[0, 1], [0], [1, 2, 3], [2, 4], [2, 3]];
export function maximo(s = SABE): number { const p: Record<number, number> = {}; const f = (i: number, v: Set<number>): boolean => s[i].some((t) => { if (v.has(t)) return false; v.add(t); if (p[t] === undefined || f(p[t], v)) { p[t] = i; return true; } return false; }); return s.filter((_, i) => f(i, new Set())).length; }
/** Casillas que hay que esperar si se tarda 3 en pensar */
export const espera = (c: number, n = 12) => (c - 4 + n) % n;
/** Sensación térmica con viento (km/h) */
export const frio = (t: number, v: number) => (v < 5 ? t : Math.round(13.12 + 0.6215 * t - 11.37 * v ** 0.16 + 0.3965 * t * v ** 0.16));

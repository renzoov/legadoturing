// Las cuentas de Scott: sonidos por capas, notas, el rompecabezas y las funciones que se aprenden poco a poco.
export const onda = (ar: number[], x: number) => ar.reduce((s, a, k) => s + a * Math.sin((k + 1) * x), 0);
export const nota = (k: number) => 220 * 2 ** (k / 12);

// Los 12 pentominós en un tablero de 8×8 con un hueco de 2×2 en el centro. Prueba, se atasca, vuelve atrás.
const FORMAS: Record<string, [number, number][]> = { F: [[0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], I: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], L: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1]], N: [[0, 1], [1, 1], [2, 0], [2, 1], [3, 0]], P: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]], T: [[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]], U: [[0, 0], [0, 2], [1, 0], [1, 1], [1, 2]], V: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], W: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]], X: [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]], Y: [[0, 1], [1, 0], [1, 1], [2, 1], [3, 1]], Z: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]] };
export const NOMBRES = Object.keys(FORMAS);
const giros = NOMBRES.map((n) => { const v = new Map<string, [number, number][]>(); let c = FORMAS[n]; for (let i = 0; i < 8; i++) { c = c.map(([a, b]) => (i === 4 ? [a, -b] : [b, -a]) as [number, number]).sort((p, q) => p[0] - q[0] || p[1] - q[1]); const [a0, b0] = c[0], d = c.map(([a, b]) => [a - a0, b - b0] as [number, number]); v.set(JSON.stringify(d), d); } return [...v.values()]; });
export interface Paso { t: number[]; pone: boolean; lleno: boolean }
export function* busca(orden: number[]): Generator<Paso> { const t = Array(64).fill(-1); for (const i of [27, 28, 35, 36]) t[i] = -2; const us = new Set<number>();
  function* sigue(): Generator<Paso> { const i = t.indexOf(-1); if (i < 0) { yield { t, pone: true, lleno: true }; return; } const y = i >> 3, x = i & 7; for (const p of orden) { if (us.has(p)) continue; for (const g of giros[p]) { const cs: number[] = []; for (const [a, b] of g) { const r = y + a, c = x + b; if (r > 7 || c < 0 || c > 7 || t[r * 8 + c] !== -1) break; cs.push(r * 8 + c); } if (cs.length < 5) continue; for (const c of cs) t[c] = p; us.add(p); yield { t, pone: true, lleno: false }; yield* sigue(); for (const c of cs) t[c] = -1; us.delete(p); yield { t, pone: false, lleno: false }; } } }
  yield* sigue(); }

// Un programa que se llama a sí mismo: en la vuelta n solo sabe la respuesta de los números menores que n
export const sabe = (vuelta: number, n: number): number | null => (vuelta <= 0 ? null : n === 0 ? 1 : ((r) => (r === null ? null : n * r))(sabe(vuelta - 1, n - 1)));

// Las piezas S, K, I. Una expresión es una letra o una lista de expresiones aplicadas de izquierda a derecha.
export type Ex = string | Ex[];
const plano = (e: Ex): Ex => { if (typeof e === 'string') return e; let l = e.map(plano); while (l.length && Array.isArray(l[0])) l = [...(l[0] as Ex[]), ...l.slice(1)]; return l.length === 1 ? l[0] : l; };
export const muerde = (e: Ex): Ex | null => { const x = plano(e); if (typeof x === 'string') return null; const [h, a, b, c, ...r] = x; if (h === 'I' && a !== undefined) return plano(x.slice(1)); if (h === 'K' && b !== undefined) return plano([a, ...x.slice(3)]); if (h === 'S' && c !== undefined) return plano([a, c, [b, c], ...r]); for (let i = 1; i < x.length; i++) { const n = muerde(x[i]); if (n) return plano(x.map((y, j) => (j === i ? n : y))); } return null; };
export const largoDe = (e: Ex): number => (typeof e === 'string' ? 1 : e.reduce<number>((s, x) => s + largoDe(x), 0));

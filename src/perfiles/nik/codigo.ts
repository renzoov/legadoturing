// Los trenes, la pascalina, el ordenador imaginario y la ley de Wirth
export const VIAS = [4, 6, 10, 15];
export const pasan = (m: number) => VIAS.map((p) => m % p === 0);
/** Suma 1 en la rueda i, contando desde la derecha, y arrastra */
export function rueda(d: number[], i: number): number[] { const r = [...d]; let k = r.length - 1 - i; while (k >= 0) { if (++r[k] < 10) break; r[k] = 0; k--; } return r; }
export const PROG: [string, number?][] = [['mete', 2], ['mete', 3], ['suma'], ['mete', 4], ['multiplica']];
export function ejecuta(n: number): number[] { const p: number[] = []; for (const [o, v] of PROG.slice(0, n)) { if (o === 'mete') p.push(v!); else { const b = p.pop()!, a = p.pop()!; p.push(o === 'suma' ? a + b : a * b); } } return p; }
export const espera = (g: number) => 1.5 ** g;

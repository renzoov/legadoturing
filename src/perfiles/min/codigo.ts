// El laberinto de SNARC: # pared, . camino, E entrada, S salida. Todas las ratas comparten la misma memoria.
export const LABERINTO = ['###############', '#E..#.....#...#', '#.#.#.###.#.#.#', '#.#...#.....#.#', '#.#####.###.#.#', '#.....#.#...#.#', '#.###.#.#.###.#', '#...#...#....S#', '###############'];
export const ANCHO = LABERINTO[0].length, ALTO = LABERINTO.length;
const plano = LABERINTO.join('');
export const ENTRADA = plano.indexOf('E'), SALIDA = plano.indexOf('S');
export const libre = (i: number) => plano[i] !== '#';
export const vecinos = (i: number) => [i - ANCHO, i + 1, i + ANCHO, i - 1].filter(libre);

export type Memoria = Map<string, number>;
/** Elige el paso siguiente: al azar, pero con más peso en lo que ya funcionó. Solo da la vuelta si no hay otra. */
export function paso(m: Memoria, de: number, antes: number, azar = Math.random) {
  const v = vecinos(de), ops = v.length > 1 ? v.filter((x) => x !== antes) : v, w = ops.map((x) => m.get(`${de}>${x}`) ?? 1);
  let r = azar() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < ops.length; i++) { r -= w[i]; if (r <= 0) return ops[i]; } return ops[ops.length - 1];
}
/** Quita las vueltas del recorrido y premia el camino que queda */
export function premia(m: Memoria, ruta: number[]) {
  const util: number[] = []; for (const x of ruta) { const i = util.indexOf(x); if (i >= 0) util.length = i; util.push(x); }
  for (let i = 1; i < util.length; i++) { const k = `${util[i - 1]}>${util[i]}`; m.set(k, (m.get(k) ?? 1) + 1.6); } return util;
}
/** Espiral cuadrada de n × n: de dentro hacia fuera, empezando en el centro */
export function espiral(n: number) { const c = (n - 1) / 2, p = [[c, c]]; let x = c, y = c, d = 0; for (let l = 1; p.length < n * n; l++) for (let k = 0; k < 2; k++) { for (let i = 0; i < l && p.length < n * n; i++) { x += [1, 0, -1, 0][d]; y += [0, 1, 0, -1][d]; p.push([x, y]); } d = (d + 1) % 4; } return p; }

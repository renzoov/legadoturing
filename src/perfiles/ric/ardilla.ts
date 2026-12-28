// La ardilla que aprende con premios (Q-learning de una casilla a la siguiente) y el juego de las nueces.
export const AN = 9, AL = 6, CASA = 4 * AN + 0, NUEZ = 1 * AN + 8, SETOS = [2 + AN, 2 + 2 * AN, 2 + 3 * AN, 2 + 4 * AN, 5 + 0 * AN, 5 + 1 * AN, 5 + 2 * AN, 5 + 3 * AN, 7 + 3 * AN, 7 + 4 * AN];
export const vecina = (k: number, a: number, S: Set<number>) => { const x = k % AN, y = Math.floor(k / AN), X = x + [0, 1, 0, -1][a], Y = y + [-1, 0, 1, 0][a], n = Y * AN + X; return X < 0 || Y < 0 || X >= AN || Y >= AL || S.has(n) ? k : n; };
export class Ardilla {
  Q = new Float64Array(AN * AL * 4); k = CASA; n = 0;
  constructor(public S: Set<number>) {}
  valor(k: number) { return Math.max(...this.Q.subarray(k * 4, k * 4 + 4)); }
  elige(e = .08) { if (Math.random() < e) return Math.floor(Math.random() * 4); const q = this.Q.subarray(this.k * 4, this.k * 4 + 4), m = Math.max(...q), L = [0, 1, 2, 3].filter((a) => q[a] >= m - 1e-9); return L[Math.floor(Math.random() * L.length)]; }
  // Un paso: anda, y corrige lo que esperaba con lo que se encuentra
  anda() { const a = this.elige(), s = vecina(this.k, a, this.S), i = this.k * 4 + a, fin = s === NUEZ; this.Q[i] += .5 * ((fin ? 1 : .93 * this.valor(s)) - this.Q[i]); this.k = s; this.n++; return fin; }
  paseo(tope = 4000) { this.k = CASA; this.n = 0; while (this.n < tope) if (this.anda()) return this.n; return -1; }
}
// El camino más corto, para saber si se puede llegar y cuánto cuesta
export const corto = (S: Set<number>) => { const d = new Map([[CASA, 0]]), c = [CASA]; while (c.length) { const k = c.shift()!; if (k === NUEZ) return d.get(k)!; for (let a = 0; a < 4; a++) { const n = vecina(k, a, S); if (!d.has(n)) { d.set(n, d.get(k)! + 1); c.push(n); } } } return -1; };
// Las 21 nueces: quitas 1, 2 o 3; gana quien coge la última. Aprende jugando contra sí misma
export class Nueces {
  Q = Array.from({ length: 22 }, () => [0, 0, 0]); partidas = 0;
  mejor(n: number) { const q = this.Q[n].slice(0, Math.min(3, n)), m = Math.max(...q), L = q.map((_, i) => i).filter((i) => q[i] >= m - 1e-9); return L[Math.floor(Math.random() * L.length)] + 1; }
  juega(v: number) { for (let j = 0; j < v; j++) { let n = 21; while (n > 0) { const a = Math.random() < .3 ? 1 + Math.floor(Math.random() * Math.min(3, n)) : this.mejor(n), s = n - a, o = s ? -Math.max(...this.Q[s].slice(0, Math.min(3, s))) : 1; this.Q[n][a - 1] += .2 * (o - this.Q[n][a - 1]); n = s; } } this.partidas += v; }
}
// El viaje a casa del libro de Sutton y Barto: hora, minutos que creías que faltaban, y qué pasa
export const VIAJE = [{ m: 0, falta: 30, q: 'Sales de la oficina' }, { m: 5, falta: 35, q: 'Llegas al coche y llueve' }, { m: 20, falta: 15, q: 'Dejas la autopista' }, { m: 30, falta: 10, q: 'Un camión lento delante' }, { m: 40, falta: 3, q: 'Entras en tu calle' }, { m: 43, falta: 0, q: 'En casa' }];

// El carro y la escoba de Barto, Sutton y Anderson (1983): 162 casillas, un actor que empuja y un crítico que adivina lo que falta para caerse.
export interface Est { x: number; v: number; a: number; w: number }
const G = Math.PI / 180, azar = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const corte = (n: number, c: number[]) => { let i = 0; while (i < c.length && n >= c[i]) i++; return i; };
export const casilla = (s: Est) => corte(s.x, [-.8, .8]) + 3 * corte(s.v, [-.5, .5]) + 9 * corte(s.a, [-6 * G, -G, 0, G, 6 * G]) + 54 * corte(s.w, [-50 * G, 50 * G]);
export const paso = (s: Est, f: number): Est => { const c = Math.cos(s.a), q = Math.sin(s.a), t = (f + .05 * s.w * s.w * q) / 1.1, aa = (9.8 * q - c * t) / (.5 * (4 / 3 - .1 * c * c / 1.1)), xa = t - .05 * aa * c / 1.1; return { x: s.x + .02 * s.v, v: s.v + .02 * xa, a: s.a + .02 * s.w, w: s.w + .02 * aa }; };
export const caido = (s: Est) => Math.abs(s.x) > 2.4 || Math.abs(s.a) > 12 * G;
export const quieta = (): Est => ({ x: 0, v: 0, a: 0, w: 0 });
export class Cerebro {
  w = new Float64Array(162); e = new Float64Array(162); v = new Float64Array(162); m = new Float64Array(162); antes = 0;
  constructor(public critico = true) {}
  empieza() { this.e.fill(0); this.m.fill(0); this.antes = 0; }
  // Decide el empujón: +10 o -10 newtons
  elige(s: Est) { const k = casilla(s), y = this.w[k] + .01 * azar() >= 0 ? 1 : -1; for (let i = 0; i < 162; i++) { this.e[i] *= .9; this.m[i] *= .8; } this.e[k] += .1 * y; this.m[k] += .2; this.antes = this.v[k]; return y * 10; }
  // Aprende de lo que ha pasado: solo hay castigo al caerse; el crítico lo adelanta
  aprende(s: Est, cae: boolean) { const r = cae ? -1 : 0, p = cae ? 0 : this.v[casilla(s)], h = this.critico ? r + .95 * p - this.antes : r; if (!h) return; for (let i = 0; i < 162; i++) { this.w[i] += 1000 * h * this.e[i]; if (this.critico) this.v[i] += .5 * h * this.m[i]; } }
}
// Un intento entero sin dibujar; devuelve cuántos pasos aguanta (50 pasos son un segundo)
export const intento = (c: Cerebro, tope = 10000) => { let s = quieta(), n = 0; c.empieza(); while (n < tope) { const f = c.elige(s); s = paso(s, f); n++; const cae = caido(s); c.aprende(s, cae); if (cae) break; } return n; };
// La campana y el zumo: la sorpresa pasa del premio al aviso
export const CAMPANA = 5, ZUMO = 15, T = 20;
export const ensaya = (V: number[], zumo = true, aprende = true) => { const d = Array(T).fill(0); for (let t = 0; t < T; t++) { const r = zumo && t === ZUMO ? 1 : 0, sig = t + 1 < T ? V[t + 1] : 0; d[t] = r + (t + 1 > CAMPANA ? sig : 0) - V[t]; } d[CAMPANA] += 0; const s = d.slice(); s[CAMPANA] = V[CAMPANA + 1]; if (aprende) for (let t = CAMPANA + 1; t <= ZUMO; t++) V[t] += .3 * ((zumo && t === ZUMO ? 1 : 0) + (t < ZUMO ? V[t + 1] : 0) - V[t]); s[CAMPANA + 0] = V[CAMPANA + 1]; for (let t = 0; t < CAMPANA; t++) s[t] = 0; return s; };

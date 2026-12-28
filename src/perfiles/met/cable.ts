// Un cable para todos: escuchar, hablar, callarse si hay choque y esperar un rato al azar. La señal viaja de verdad por el cable.
const LARGO = 1.1, TURNO = 2 * LARGO * .5, RATO = 2.6; // segundos en cruzar el cable (la mitad si está en el centro), turno de espera y lo que dura un mensaje
export interface Senal { de: number; t0: number; t1: number; mal?: boolean }
export interface Puesto { x: number; cola: number; choques: number; hasta: number; que: 'nada' | 'escucha' | 'habla' | 'espera' | 'choque'; sen?: Senal; dichos: number }
export class Cable {
  t = 0; S: Senal[] = []; P: Puesto[]; choques = 0; llegados = 0;
  constructor(X: number[], private azar = Math.random) { this.P = X.map((x) => ({ x, cola: 0, choques: 0, hasta: 0, que: 'nada', dichos: 0 })); }
  // ¿Qué señales pasan ahora por el punto x?
  oye(x: number) { return this.S.filter((s) => { const d = Math.abs(x - this.P[s.de].x) * LARGO; return this.t >= s.t0 + d && this.t < s.t1 + d; }); }
  pide(i: number) { const p = this.P[i]; if (p.cola < 3) p.cola++; if (p.que === 'nada') p.que = 'escucha'; }
  paso(dt: number) {
    this.t += dt; this.S = this.S.filter((s) => this.t < s.t1 + LARGO + .1);
    this.P.forEach((p, i) => {
      const otros = this.oye(p.x).some((s) => s.de !== i);
      if (p.que === 'habla') {
        if (otros) { p.sen!.t1 = this.t; p.sen!.mal = true; p.choques++; this.choques++; p.que = 'choque'; p.hasta = this.t + .7; }
        else if (this.t >= p.sen!.t1) { p.cola--; p.dichos++; this.llegados++; p.choques = 0; p.que = p.cola ? 'espera' : 'nada'; p.hasta = this.t + .4; }
      } else if (p.que === 'choque' && this.t >= p.hasta) { p.que = 'espera'; p.hasta = this.t + TURNO * Math.floor(this.azar() * 2 ** Math.min(p.choques, 5)); }
      else if (p.que === 'espera' && this.t >= p.hasta) p.que = 'escucha';
      if (p.que === 'escucha' && !otros) { p.sen = { de: i, t0: this.t, t1: this.t + RATO }; this.S.push(p.sen); p.que = 'habla'; }
    });
  }
  get quieto() { return !this.S.length && this.P.every((p) => p.que === 'nada'); }
}

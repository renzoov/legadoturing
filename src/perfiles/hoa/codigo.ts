// Repartir en dos montones, la condición justa y la cena de los filósofos
export const vecinos = (n: number) => (n * (n - 1)) / 2;
export function montones(l: number[]) { let c = 0; const q = (a: number[]): number[] => { if (a.length < 2) return a; const p = a[Math.floor(a.length / 2)], r = a.filter((_, i) => i !== Math.floor(a.length / 2)); c += r.length; return [...q(r.filter((x) => x < p)), p, ...q(r.filter((x) => x >= p))]; }; const o = q(l); return { o, c }; }
/** Reparte el grupo que contiene el puesto i alrededor de esa pieza. fijas: puestos ya definitivos */
export function reparte(l: number[], fijas: boolean[], i: number) { let a = i, b = i; while (a > 0 && !fijas[a - 1]) a--; while (b < l.length - 1 && !fijas[b + 1]) b++; const p = l[i], g = l.slice(a, b + 1).filter((_, k) => k + a !== i), me = g.filter((x) => x < p), ma = g.filter((x) => x >= p), n = [...l.slice(0, a), ...me, p, ...ma, ...l.slice(b + 1)], f = [...fijas], q = a + me.length; f[q] = true; if (q - a === 1) f[a] = true; if (b - q === 1) f[b] = true; return { l: n, f, c: g.length, pivote: q }; }

export interface Prog { haz: string; f: (x: number) => number; fin: string; ok: (y: number) => boolean; si: string; pasa: (x: number, k: number) => boolean; min: number; max: number; bien: number }
export const PROGS: Prog[] = [
  { haz: 'Suma 3', f: (x) => x + 3, fin: 'sale 10 o más', ok: (y) => y >= 10, si: 'empiezas con {k} o más', pasa: (x, k) => x >= k, min: 0, max: 20, bien: 7 },
  { haz: 'Multiplica por 2', f: (x) => x * 2, fin: 'sale menos de 21', ok: (y) => y < 21, si: 'empiezas con {k} o menos', pasa: (x, k) => x <= k, min: 0, max: 20, bien: 10 },
  { haz: 'Resta a 20', f: (x) => 20 - x, fin: 'sale 5 o más', ok: (y) => y >= 5, si: 'empiezas con {k} o menos', pasa: (x, k) => x <= k, min: 0, max: 20, bien: 15 },
];
export const mira = (p: Prog, k: number) => Array.from({ length: 21 }, (_, x) => ({ x, y: p.f(x), entra: p.pasa(x, k), ok: p.ok(p.f(x)) }));

export interface Mesa { ten: (number | null)[]; est: { e: 'piensa' | 'espera' | 'come'; t: number; c: number }[]; zurdo: boolean }
export const mesa = (zurdo: boolean): Mesa => ({ ten: Array(5).fill(null), est: Array.from({ length: 5 }, () => ({ e: 'piensa', t: 1, c: 0 })), zurdo });
/** Un paso: el filósofo i usa los tenedores i (izquierda) e i+1 (derecha); el último cambia el orden si zurdo */
export function paso(m: Mesa) { const or = (i: number) => (m.zurdo && i === 4 ? [(i + 1) % 5, i] : [i, (i + 1) % 5]);
  m.est.forEach((s, i) => { if (s.e === 'come' && --s.t <= 0) { m.ten = m.ten.map((d) => (d === i ? null : d)); s.e = 'piensa'; s.t = 1 + (i % 2); s.c++; } });
  const quiere = m.est.map((s, i) => { if (s.e === 'piensa') { if (s.t-- <= 0) s.e = 'espera'; else return null; } if (s.e !== 'espera') return null; const [a, b] = or(i); return m.ten[a] !== i ? a : m.ten[b] !== i ? b : null; });
  quiere.forEach((t, i) => { if (t !== null && m.ten[t] === null) m.ten[t] = i; }); m.est.forEach((s, i) => { if (s.e === 'espera' && or(i).every((t) => m.ten[t] === i)) { s.e = 'come'; s.t = 2; } });
  return m.ten.every((d) => d !== null) && m.est.every((s) => s.e === 'espera'); }

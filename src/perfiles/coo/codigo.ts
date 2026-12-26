// Banderas de señales, primos, carga del barco, interruptores y vela de tres colores
const [r, a, y, k, w] = ['#e2231a', '#1547b8', '#ffc91f', '#17181c', '#ffffff'];
const R = (x: number, z: number, u: number, v: number, c: string) => `<rect x="${x}" y="${z}" width="${u}" height="${v}" fill="${c}"/>`, P = (d: string, c: string) => `<path d="${d}" fill="${c}"/>`, L = (d: string, c: string, n: number) => `<path d="${d}" stroke="${c}" stroke-width="${n}"/>`, F = (c: string) => R(0, 0, 60, 60, c);
export const BAND: Record<string, string> = {
  A: P('M0 0H30V60H0z', w) + P('M30 0H60L46 30 60 60H30z', a), B: P('M0 0H60L46 30 60 60H0z', r), C: F(w) + R(0, 0, 60, 12, a) + R(0, 48, 60, 12, a) + R(0, 24, 60, 12, r), D: F(y) + R(0, 15, 60, 30, a), E: F(r) + R(0, 0, 60, 30, a), F: F(w) + P('M30 0L60 30 30 60 0 30z', r), G: F(y) + R(10, 0, 10, 60, a) + R(30, 0, 10, 60, a) + R(50, 0, 10, 60, a), H: F(r) + R(0, 0, 30, 60, w), I: F(y) + `<circle cx="30" cy="30" r="15" fill="${k}"/>`, J: F(a) + R(0, 20, 60, 20, w), K: F(a) + R(0, 0, 30, 60, y), L: F(k) + R(0, 0, 30, 30, y) + R(30, 30, 30, 30, y), M: F(a) + L('M0 0L60 60M60 0L0 60', w, 12), N: F(w) + Array.from({ length: 16 }, (_, i) => ((i + (i >> 2)) % 2 ? '' : R((i % 4) * 15, (i >> 2) * 15, 15, 15, a))).join(''), O: F(y) + P('M0 0H60V60z', r), P: F(a) + R(20, 20, 20, 20, w), Q: F(y), R: F(r) + R(24, 0, 12, 60, y) + R(0, 24, 60, 12, y), S: F(w) + R(20, 20, 20, 20, a), T: F(w) + R(0, 0, 20, 60, r) + R(40, 0, 20, 60, a), U: F(w) + R(0, 0, 30, 30, r) + R(30, 30, 30, 30, r), V: F(w) + L('M0 0L60 60M60 0L0 60', r, 12), W: F(a) + R(11, 11, 38, 38, w) + R(22, 22, 16, 16, r), X: F(w) + R(24, 0, 12, 60, a) + R(0, 24, 60, 12, a), Y: F(y) + [0, 1, 2, 3, 4].map((i) => P(`M${i * 24} 0H${i * 24 + 12}L${i * 24 - 48} 60H${i * 24 - 60}z`, r)).join(''), Z: P('M0 0H60L30 30z', y) + P('M0 0V60L30 30z', k) + P('M60 0V60L30 30z', a) + P('M0 60H60L30 30z', r),
};
export const bandera = (c: string) => BAND[c] ?? '';

const primo = (n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
export const parejas = (n: number) => { const l: [number, number][] = []; for (let i = 2; i * 2 <= n; i++) if (primo(i) && primo(n - i)) l.push([i, n - i]); return l; };

export const BULTOS = [31, 27, 23, 19, 37, 14, 42, 11, 29, 17], META = 100;
export const cargas = () => { const l: number[] = []; for (let m = 0; m < 1 << BULTOS.length; m++) if (BULTOS.reduce((s, b, i) => s + ((m >> i) & 1 ? b : 0), 0) === META) l.push(m); return l; };

/** Regla: lista de [lámpara, encendida]; vale con que se cumpla una */
export type Regla = [number, boolean][]; export const LAMP = ['roja', 'verde', 'azul', 'amarilla'];
const c = (s: string): Regla => s.split(' ').map((x) => ['RVAY'.indexOf(x[0]), x[1] === '1']);
export const NIV: { t: string; r: Regla[] }[] = [
  { t: 'Fácil', r: ['R1 V1', 'R0', 'A1 Y1'].map(c) },
  { t: 'Difícil', r: ['R1 V1', 'V0 A1', 'R0 Y1', 'A0 R1', 'Y0 V0', 'A1 Y1'].map(c) },
  { t: 'El raro', r: ['R1 V1', 'R0 A1', 'V0 A1', 'A0 Y1', 'Y0 R1', 'R0 Y0'].map(c) },
];
export const cumple = (r: Regla, e: boolean[]) => r.some(([i, v]) => e[i] === v);
export const dice = (r: Regla) => { const t = r.map(([i, v]) => `la ${LAMP[i]} ${v ? 'encendida' : 'apagada'}`).join(', o '); return t[0].toUpperCase() + t.slice(1); };

export const VEC: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1]];
export const choques = (v: number[]) => VEC.filter(([i, j]) => v[i] >= 0 && v[i] === v[j]);

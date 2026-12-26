// El círculo, el viajante, los disfraces, las huellas y el laberinto
type P = [number, number];
/** Nota de 0 a 100 de un círculo dibujado a mano */
export function redondo(p: P[]): number { if (p.length < 12) return 0; const cx = p.reduce((s, a) => s + a[0], 0) / p.length, cy = p.reduce((s, a) => s + a[1], 0) / p.length, r = p.map((a) => Math.hypot(a[0] - cx, a[1] - cy)), m = r.reduce((a, b) => a + b) / r.length, d = Math.sqrt(r.reduce((s, a) => s + (a - m) ** 2, 0) / r.length) / m; let g = 0; for (let i = 1; i < p.length; i++) { let a = Math.atan2(p[i][1] - cy, p[i][0] - cx) - Math.atan2(p[i - 1][1] - cy, p[i - 1][0] - cx); if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; g += a; } const v = Math.min(1, Math.abs(g) / (2 * Math.PI)); return Math.max(0, Math.round(100 * (1 - d * 3.2) * (v > 0.93 ? 1 : v))); }
export const CIU: P[] = [[120, 380], [230, 130], [420, 250], [520, 70], [700, 190], [860, 90], [820, 390], [540, 430]];
export const largo = (o: number[]) => o.reduce((s, a, i) => { const b = o[(i + 1) % o.length]; return s + Math.hypot(CIU[a][0] - CIU[b][0], CIU[a][1] - CIU[b][1]); }, 0);
export function mejor(): number[] { let m: number[] = [], l = Infinity; const p = (r: number[], q: number[]) => { if (!q.length) { const d = largo(r); if (d < l) { l = d; m = r; } return; } q.forEach((x, i) => p([...r, x], [...q.slice(0, i), ...q.slice(i + 1)])); }; p([0], [1, 2, 3, 4, 5, 6, 7]); return m; }
/** Quién no puede ir con quién. Vale para países, asignaturas e invitados */
export const LAZOS: P[] = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [2, 3], [3, 5], [4, 6], [5, 6], [5, 7], [6, 7], [4, 5]];
export const choques = (c: number[]) => LAZOS.filter(([a, b]) => c[a] === c[b]);
const V = (l: string) => l.normalize('NFD').charCodeAt(0) - 96;
export const huella = (t: string) => [...t.toLowerCase()].reduce((h, l) => (h * 31 + (l === ' ' ? 0 : V(l))) % 997, 0);
/** Laberinto de n x n: pasillos abiertos de cada celda, con algunas vueltas extra */
export function laberinto(n: number, s = 7): number[][] { const az = () => (s = (s * 16807) % 2147483647) / 2147483647, v = Array.from({ length: n * n }, () => [] as number[]), ya = new Set([0]), pila = [0]; const vec = (c: number) => [c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1, c - n, c + n].filter((x) => x >= 0 && x < n * n); while (pila.length) { const c = pila.at(-1)!, l = vec(c).filter((x) => !ya.has(x)); if (!l.length) { pila.pop(); continue; } const x = l[Math.floor(az() * l.length)]; v[c].push(x); v[x].push(c); ya.add(x); pila.push(x); } for (let i = 0; i < n * 2; i++) { const c = Math.floor(az() * n * n), l = vec(c).filter((x) => !v[c].includes(x)); if (l.length) { v[c].push(l[0]); v[l[0]].push(c); } } return v; }

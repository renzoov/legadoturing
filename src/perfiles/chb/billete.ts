// El billete cuántico de Wiesner, la cuenta que se puede deshacer y el teletransporte.
export const N = 10; export interface Foton { b: 0 | 1; v: 0 | 1 } // b: filtro recto (0) o en diagonal (1); v: cuál de los dos
const m = () => (Math.random() < .5 ? 0 : 1) as 0 | 1;
export const fabrica = (): Foton[] => Array.from({ length: N }, () => ({ b: m(), v: m() }));
// Mirar con el filtro bueno da el dato; con el malo, sale al azar y el fotón queda cambiado
export const mira = (f: Foton, b: 0 | 1): Foton => ({ b, v: f.b === b ? f.v : m() });
export const copia = (B: Foton[], F: (0 | 1)[]) => B.map((f, i) => mira(f, F[i]));
export const banco = (B: Foton[], C: Foton[]) => B.map((f, i) => mira(C[i], f.b).v === f.v);
// Un autómata de segundo orden: cada paso guarda lo justo para volver atrás
export const AN = 60, AL = 34; const vec = (g: Uint8Array, x: number, y: number) => g[((y + AL) % AL) * AN + (x + AN) % AN];
const cuatro = (g: Uint8Array, x: number, y: number) => vec(g, x - 1, y) + vec(g, x + 1, y) + vec(g, x, y - 1) + vec(g, x, y + 1);
export const sigue = (a: Uint8Array, b: Uint8Array) => { const n = new Uint8Array(AN * AL); for (let y = 0; y < AL; y++) for (let x = 0; x < AN; x++) n[y * AN + x] = (cuatro(b, x, y) % 2) ^ a[y * AN + x]; return n; };
// Uno que olvida: solo queda encendido lo que está bien rodeado, y muchos dibujos distintos acaban en nada
export const olvida = (b: Uint8Array) => { const n = new Uint8Array(AN * AL); for (let y = 0; y < AL; y++) for (let x = 0; x < AN; x++) { let s = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) s += vec(b, x + i, y + j); n[y * AN + x] = s >= 7 ? 1 : 0; } return n; };
// Teletransporte de una flecha: estado cos|0> + sen|1>, par entrelazado y dos bits por teléfono
export const teletransporta = (g: number) => { const a = Math.cos(g), b = Math.sin(g), p = Math.floor(Math.random() * 4), cruza = p >> 1, signo = p & 1; let q = [a, b]; if (cruza) q = [b, a]; if (signo) q = [cruza ? -q[0] : q[0], cruza ? q[1] : -q[1]]; const llega = q.slice(); if (signo) q = cruza ? [-q[0], q[1]] : [q[0], -q[1]]; if (cruza) q = [q[1], q[0]]; return { bits: [cruza, signo], llega: Math.atan2(llega[1], llega[0]), sale: Math.atan2(q[1], q[0]) }; };

// El protocolo de tres colores: el dibujo, una solución secreta y qué se ve en cada ronda.
export const PUNTOS: [number, number][] = [[100, 150], [300, 84], [505, 104], [668, 196], [204, 292], [402, 256], [584, 330], [112, 440], [352, 440]];
export const CUERDAS: [number, number][] = [[0, 1], [0, 4], [1, 4], [1, 5], [4, 5], [1, 2], [2, 5], [2, 6], [5, 6], [2, 3], [3, 6], [4, 8], [5, 8], [4, 7], [7, 8]];
export const SECRETO = [0, 1, 2, 0, 2, 0, 1, 0, 1];
export function ronda(trampa: boolean, azar = Math.random) { const p = [0, 1, 2].sort(() => azar() - .5), c = SECRETO.map((x) => p[x]); if (trampa) { const [a, b] = CUERDAS[Math.floor(azar() * CUERDAS.length)]; c[a] = c[b]; } return c; }
// Probabilidad de haber pillado ya a un tramposo que solo falla en una cuerda por ronda
export const pillado = (n: number) => 1 - (1 - 1 / CUERDAS.length) ** n;

// El laberinto: siempre el mismo, sin vueltas cerradas. Cada casilla guarda por dónde se puede salir: arriba, derecha, abajo, izquierda.
export const AN = 9, AL = 6; const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const cuenta = (s: number) => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
export const LAB = (() => { const r = cuenta(77), g = Array.from({ length: AN * AL }, () => [false, false, false, false]), v = new Set([0]), pila = [0]; while (pila.length) { const k = pila[pila.length - 1], x = k % AN, y = Math.floor(k / AN), o = [0, 1, 2, 3].filter((d) => { const a = x + D[d][0], b = y + D[d][1]; return a >= 0 && b >= 0 && a < AN && b < AL && !v.has(b * AN + a); }); if (!o.length) { pila.pop(); continue; } const d = o[Math.floor(r() * o.length)], q = (y + D[d][1]) * AN + x + D[d][0]; g[k][d] = true; g[q][(d + 2) % 4] = true; v.add(q); pila.push(q); } return g; })();
export const mueve = (k: number, d: number) => (LAB[k][d] ? k + D[d][0] + D[d][1] * AN : k);
// La receta: una lista de giros que sale de una cuenta. Siempre es la misma.
export const receta = () => { const r = cuenta(2023); return () => Math.floor(r() * 4); };

// Las cuentas de Floyd: puntos que reparten el error, red de cruces, caminos cortos, la división con su verdad y los dados.

// Reparte el error de cada punto entre los vecinos: 7/16 a la derecha y 3, 5 y 1/16 en la fila de abajo. Devuelve 1 = tinta.
export const puntos = (g: Float32Array, w: number, h: number, reparte = true) => { const v = Float32Array.from(g), o = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, b = v[i] >= 128 ? 255 : 0, e = v[i] - b; o[i] = b ? 0 : 1; if (!reparte) continue; if (x + 1 < w) v[i + 1] += e * 7 / 16; if (y + 1 < h) { if (x) v[i + w - 1] += e * 3 / 16; v[i + w] += e * 5 / 16; if (x + 1 < w) v[i + w + 1] += e / 16; } } return o; };

// Una red de 25 cruces que ordena 9 números, por columnas
export const RED: [number, number][][] = [[[0, 3], [1, 7], [2, 5], [4, 8]], [[0, 7], [2, 4], [3, 8], [5, 6]], [[0, 2], [1, 3], [4, 5], [7, 8]], [[1, 4], [3, 6], [5, 7]], [[0, 1], [2, 4], [3, 5], [6, 8]], [[2, 3], [4, 5], [6, 7]], [[1, 2], [3, 4], [5, 6]]];
export const pasa = (n: number[], red: [number, number][]) => { const v = [...n]; for (const [a, b] of red) if (v[a] > v[b]) [v[a], v[b]] = [v[b], v[a]]; return v; };
export const bien = (v: number[]) => v.every((x, i) => !i || v[i - 1] <= x);
// Si ordena las 512 listas de ceros y unos, ordena cualquier lista. Devuelve la primera que falla, o null
export const falla = (red: [number, number][]) => { for (let m = 0; m < 512; m++) { const n = Array.from({ length: 9 }, (_, i) => (m >> i) & 1); if (!bien(pasa(n, red))) return n; } return null; };

// Todos los caminos más cortos: d[i][j] con permiso para parar solo en las k primeras ciudades
export interface Atajo { d: number[][]; p: number[][] }
export const atajos = (n: number, vias: [number, number, number][], k: number): Atajo => { const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))), p = Array.from({ length: n }, () => Array(n).fill(-1)); for (const [a, b, c] of vias) d[a][b] = d[b][a] = c; for (let m = 0; m < k; m++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (d[i][m] + d[m][j] < d[i][j]) { d[i][j] = d[i][m] + d[m][j]; p[i][j] = m; } return { d, p }; };
export const ruta = ({ d, p }: Atajo, a: number, b: number): number[] => { if (d[a][b] === Infinity) return []; const m = p[a][b]; return m < 0 ? [a, b] : [...ruta({ d, p }, a, m), ...ruta({ d, p }, m, b).slice(1)]; };

// Dividir a base de restar. En cada paso, X = R + Q × Y
export interface Paso { q: number; r: number; ok: boolean }
export const divide = (x: number, y: number, mal: boolean): Paso[] => { const s: Paso[] = [{ q: 0, r: x, ok: true }]; let q = 0, r = x; while (r >= y) { r -= y; q++; if (mal && q === 3) r -= 1; s.push({ q, r, ok: x === r + q * y && r >= 0 }); } return s; };

// Backgammon: tiradas (de 36) que comen una ficha a esa distancia, sin nada en medio
export const come = (n: number) => { let c = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) if (a === b ? [1, 2, 3, 4].some((k) => k * a === n) : [a, b, a + b].includes(n)) c++; return c; };

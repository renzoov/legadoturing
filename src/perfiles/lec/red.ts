// Red convolucional pequeña, al estilo de las de LeCun: 28×28 → 8 ventanitas de 5×5 → 16 de 5×5 → 10 números. Entrenada para esta web con los 60.000 números de MNIST; acierta el 99 % de los 10.000 de prueba.
import datos from './red.json';
const saca = ([s, t]: (string | number)[]) => Float32Array.from(atob(t as string), (c) => ((c.charCodeAt(0) << 24) >> 24) * (s as number));
const a = saca(datos.a), ab = saca(datos.ab), b = saca(datos.b), bb = saca(datos.bb), c = saca(datos.c), cb = saca(datos.cb);
export const LADO = 14, FILTROS = 8;

// x: 784 valores de 0 (papel) a 1 (tinta). Devuelve lo segura que está de cada número y lo que ve cada una de las 8 primeras ventanitas
export function lee(x: ArrayLike<number>) {
  const m = new Float32Array(FILTROS * 196), h = new Float32Array(400), z = new Float32Array(10);
  for (let k = 0; k < 8; k++) for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) { let s = ab[k]; for (let u = 0; u < 5; u++) for (let v = 0; v < 5; v++) { const f = i * 2 + u - 2, g = j * 2 + v - 2; if (f >= 0 && g >= 0 && f < 28 && g < 28) s += a[k * 25 + u * 5 + v] * x[f * 28 + g]; } m[k * 196 + i * 14 + j] = Math.max(0, s); }
  for (let k = 0; k < 16; k++) for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { let s = bb[k]; for (let q = 0; q < 8; q++) for (let u = 0; u < 5; u++) for (let v = 0; v < 5; v++) s += b[k * 200 + q * 25 + u * 5 + v] * m[q * 196 + (i * 2 + u) * 14 + j * 2 + v]; h[(i * 5 + j) * 16 + k] = Math.max(0, s); }
  for (let k = 0; k < 10; k++) { let s = cb[k]; for (let i = 0; i < 400; i++) s += c[k * 400 + i] * h[i]; z[k] = s; }
  const t = Math.max(...z), e = [...z].map((v) => Math.exp(v - t)), n = e.reduce((p, q) => p + q, 0); return { z, seguro: e.map((v) => v / n), ve: m };
}

// Coloca el dibujo como los números de MNIST: 20×20 y con el peso en el centro de un cuadro de 28×28
export function prepara(d: Uint8ClampedArray, n: number) {
  let x0 = n, y0 = n, x1 = -1, y1 = -1; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[(y * n + x) * 4 + 3] > 60) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) return null;
  const L = Math.max(x1 - x0, y1 - y0, n * .12) + 1, e = L / 20, cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2;
  const muestra = (dx: number, dy: number) => { const r = new Float32Array(784), q = 4; for (let i = 0; i < 28; i++) for (let j = 0; j < 28; j++) { let s = 0; for (let u = 0; u < q; u++) for (let v = 0; v < q; v++) { const px = Math.floor(cx + (j + (v + .5) / q - 14 + dx) * e), py = Math.floor(cy + (i + (u + .5) / q - 14 + dy) * e); if (px >= 0 && py >= 0 && px < n && py < n) s += d[(py * n + px) * 4 + 3]; } r[i * 28 + j] = s / (q * q * 255); } return r; };
  const r = muestra(0, 0); let s = 0, mx = 0, my = 0; r.forEach((v, i) => { s += v; mx += v * (i % 28 + .5); my += v * (Math.floor(i / 28) + .5); }); return s ? muestra(mx / s - 14, my / s - 14) : r;
}

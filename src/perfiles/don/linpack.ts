// La prueba de LINPACK de 1979: 100 ecuaciones con 100 incógnitas por eliminación, columna a columna, y el error que queda.
export function sistema(n: number) { const a = new Float64Array(n * n), b = new Float64Array(n); let s = 1325; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { s = (3125 * s) % 65536; const v = (s - 32768) / 16384; a[j * n + i] = v; b[i] += v; } return { a, b }; }
export function resuelve(a: Float64Array, b: Float64Array, n: number) {
  const p = new Int32Array(n);
  for (let k = 0; k < n - 1; k++) {
    const K = k * n; let l = k; for (let i = k + 1; i < n; i++) if (Math.abs(a[K + i]) > Math.abs(a[K + l])) l = i; p[k] = l;
    if (l !== k) { const t = a[K + l]; a[K + l] = a[K + k]; a[K + k] = t; } const m = -1 / a[K + k]; for (let i = k + 1; i < n; i++) a[K + i] *= m;
    for (let j = k + 1; j < n; j++) { const J = j * n, t = a[J + l]; if (l !== k) { a[J + l] = a[J + k]; a[J + k] = t; } for (let i = k + 1; i < n; i++) a[J + i] += t * a[K + i]; }
  }
  for (let k = 0; k < n - 1; k++) { const l = p[k], t = b[l]; if (l !== k) { b[l] = b[k]; b[k] = t; } for (let i = k + 1; i < n; i++) b[i] += t * a[k * n + i]; }
  for (let k = n - 1; k >= 0; k--) { b[k] /= a[k * n + k]; const t = -b[k]; for (let i = 0; i < k; i++) b[i] += t * a[k * n + i]; }
  return b;
}
// Todas las incógnitas valen 1. Devuelve los millones de cuentas por segundo y la peor diferencia con 1.
export function mide(ms: number) { const n = 100, S = sistema(n), cuentas = 2 * n ** 3 / 3 + 2 * n * n, a = new Float64Array(n * n), b = new Float64Array(n); let v = 0, copia = 0; const t0 = performance.now(); let t = t0; while (t - t0 < ms) { for (let k = 0; k < 20; k++) { a.set(S.a); b.set(S.b); resuelve(a, b, n); } v += 20; t = performance.now(); } const error = Math.max(...b.map((x) => Math.abs(x - 1))), c0 = performance.now(); for (let k = 0; k < 200; k++) { a.set(S.a); b.set(S.b); } copia = (performance.now() - c0) / 200 * v; return { mega: v * cuentas / 1e3 / (t - t0 - Math.min(copia, (t - t0) / 2)), error, v }; }
// La misma multiplicación de tablas: saltando de fila en fila (de una en una) o por bandejas de números vecinos
export function multiplica(n: number, bandejas: boolean) { const A = new Float64Array(n * n).map((_, i) => (i * 7) % 11), B = new Float64Array(n * n).map((_, i) => (i * 5) % 13), C = new Float64Array(n * n), t = performance.now(), q = 100;
  if (bandejas) for (let kk = 0; kk < n; kk += q) for (let i = 0; i < n; i++) { const I = i * n; for (let k = kk; k < Math.min(n, kk + q); k++) { const x = A[I + k], K = k * n; for (let j = 0; j < n; j++) C[I + j] += x * B[K + j]; } }
  else for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const x = B[k * n + j]; for (let i = 0; i < n; i++) C[i * n + j] += A[i * n + k] * x; }
  return { ms: performance.now() - t, suma: C.reduce((a, b) => a + b, 0) }; }

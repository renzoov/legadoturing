type C = [number, number];
const por = ([a, b]: C, [c, d]: C): C => [a * c - b * d, a * d + b * c], entre = ([a, b]: C, [c, d]: C): C => { const m = c * c + d * d; return [(a * c + b * d) / m, (b * c - a * d) / m]; }, menos = (p: C, q: C): C => [p[0] - q[0], p[1] - q[1]];

/** Las veinte soluciones de (x−1)(x−2)…(x−20) = d·x¹⁹, con el método de Aberth */
function raices(d: number): C[] {
  const z: C[] = Array.from({ length: 20 }, (_, i) => [i + 1.01, i % 2 ? 0.02 : -0.02]);
  for (let vez = 0; vez < 400; vez++) {
    let mayor = 0;
    for (let k = 0; k < 20; k++) {
      const x = z[k]; let p: C = [1, 0], dp: C = [0, 0], x18: C = [1, 0], s: C = [0, 0];
      for (let i = 1; i <= 20; i++) { const t: C = [x[0] - i, x[1]], a = por(dp, t); dp = [a[0] + p[0], a[1] + p[1]]; p = por(p, t); }
      for (let i = 0; i < 18; i++) x18 = por(x18, x);
      const x19 = por(x18, x), f: C = [p[0] - d * x19[0], p[1] - d * x19[1]]; if (!f[0] && !f[1]) continue;
      const n = entre(f, [dp[0] - 19 * d * x18[0], dp[1] - 19 * d * x18[1]]);
      for (let j = 0; j < 20; j++) if (j !== k) { const q = entre([1, 0], menos(x, z[j])); s = [s[0] + q[0], s[1] + q[1]]; }
      const e = por(n, s), w = entre(n, [1 - e[0], -e[1]]); if (!Number.isFinite(w[0])) continue;
      z[k] = menos(x, w); mayor = Math.max(mayor, Math.hypot(...w));
    }
    if (mayor < 1e-11) break;
  }
  return z;
}
export const PASOS = 24;
export const cambio = (k: number) => (k ? 10 ** (-12 + ((k - 1) / (PASOS - 1)) * (12 + Math.log10(2 ** -23))) : 0);
/** Un cuadro por cada paso del mando; cada solución conserva su sitio en la lista */
export function cuadros(): C[][] {
  const r: C[][] = [Array.from({ length: 20 }, (_, i) => [i + 1, 0])];
  for (let k = 1; k <= PASOS; k++) { const z = raices(cambio(k)); r.push(r[k - 1].map((a) => z.splice(z.reduce((m, q, i) => (Math.hypot(...menos(q, a)) < Math.hypot(...menos(z[m], a)) ? i : m), 0), 1)[0])); }
  return r.map((f) => f.map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)]));
}

/** Doce ecuaciones inventadas, resueltas con diez cifras y redondeando en cada paso */
export function doce() {
  const r = (v: number) => (v ? Number(v.toPrecision(10)) : 0), n = 12; let s = 206 * 7919; const az = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const A = Array.from({ length: n }, () => Array.from({ length: n }, () => +(az() * 2 - 1).toFixed(4))), X = Array.from({ length: n }, () => +(az() * 1.6 - 0.8).toFixed(3) || 0.5);
  A[11] = A[0].map((_, j) => +((A[2][j] + A[5][j] - A[8][j]) / 2 + (az() - 0.5) * 2e-4).toFixed(6));
  const suma = (f: number[], x: number[]) => f.reduce((t, a, j) => t + a * x[j], 0), b = A.map((f) => r(suma(f, X))), M = A.map((f, i) => [...f, b[i]]), x = Array<number>(n).fill(0);
  for (let c = 0; c < n; c++) { let p = c; for (let i = c; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i; [M[c], M[p]] = [M[p], M[c]]; for (let i = c + 1; i < n; i++) { const m = r(M[i][c] / M[c][c]); for (let j = c; j <= n; j++) M[i][j] = j === c ? 0 : r(M[i][j] - r(m * M[c][j])); } }
  for (let i = n - 1; i >= 0; i--) { let t = M[i][n]; for (let j = i + 1; j < n; j++) t = r(t - r(M[i][j] * x[j])); x[i] = r(t / M[i][i]); }
  return { filas: A.map((f, i) => [suma(f, x).toFixed(10), b[i].toFixed(10)]), peor: Math.max(...x.map((v, i) => Math.abs(v - X[i]))) };
}

export const factor = (n: number) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return i; return n; };
/** La raíz de 2 con n decimales y su cuadrado exacto, en texto */
export function raiz2(n: number) {
  const t = Math.SQRT2.toFixed(n), q = String(BigInt(t.replace('.', '')) ** 2n), corte = q.length - 2 * n;
  return { raiz: t.replace('.', ','), cuadrado: `${q.slice(0, corte)},${q.slice(corte)}`, falta: Math.abs(2 - Number(t) ** 2) };
}

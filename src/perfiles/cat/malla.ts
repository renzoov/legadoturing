// Un dibujante 3D diminuto con las cuatro ideas de Catmull hechas de verdad: superficies suaves (Catmull–Clark), texturas, z-buffer y bordes suaves.
export type V = [number, number, number]; export interface Malla { v: V[]; f: number[][] }
export interface Cosa { m: Malla; suave: boolean; color: (p: V) => V; lineas?: boolean }
const mas = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], por = (a: V, k: number): V => [a[0] * k, a[1] * k, a[2] * k], cruz = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], uni = (a: V): V => por(a, 1 / (Math.hypot(...a) || 1));

// De bloques a malla: solo quedan las caras que dan al aire
export function bloques(xs: number[], ys: number[], zs: number[], lleno: (i: number, j: number, k: number) => boolean): Malla {
  const v: V[] = [], id = new Map<string, number>(), f: number[][] = [], p = (i: number, j: number, k: number) => { const c = `${i},${j},${k}`; if (!id.has(c)) { id.set(c, v.length); v.push([xs[i], ys[j], zs[k]]); } return id.get(c)!; }, L = (i: number, j: number, k: number) => i >= 0 && j >= 0 && k >= 0 && i < xs.length - 1 && j < ys.length - 1 && k < zs.length - 1 && lleno(i, j, k);
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) for (let k = 0; k < zs.length - 1; k++) if (L(i, j, k)) {
    if (!L(i, j, k + 1)) f.push([p(i, j, k + 1), p(i + 1, j, k + 1), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)]); if (!L(i, j, k - 1)) f.push([p(i, j, k), p(i, j + 1, k), p(i + 1, j + 1, k), p(i + 1, j, k)]);
    if (!L(i + 1, j, k)) f.push([p(i + 1, j, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i + 1, j, k + 1)]); if (!L(i - 1, j, k)) f.push([p(i, j, k), p(i, j, k + 1), p(i, j + 1, k + 1), p(i, j + 1, k)]);
    if (!L(i, j + 1, k)) f.push([p(i, j + 1, k), p(i, j + 1, k + 1), p(i + 1, j + 1, k + 1), p(i + 1, j + 1, k)]); if (!L(i, j - 1, k)) f.push([p(i, j, k), p(i + 1, j, k), p(i + 1, j, k + 1), p(i, j, k + 1)]); }
  return { v, f };
}

// Una pasada de Catmull–Clark (1978): cada cara se parte en cuatro y cada punto se acerca a la media de sus vecinos
export function suaviza({ v, f }: Malla): Malla {
  const c = f.map((q) => por(q.reduce<V>((a, i) => mas(a, v[i]), [0, 0, 0]), 1 / q.length)), n = v.length, ar = new Map<number, { a: number; b: number; f: number[]; i: number }>(), cl = (a: number, b: number) => Math.min(a, b) * n + Math.max(a, b);
  f.forEach((q, k) => q.forEach((a, i) => { const b = q[(i + 1) % q.length], h = cl(a, b), e = ar.get(h); if (e) e.f.push(k); else ar.set(h, { a, b, f: [k], i: 0 }); }));
  const F: V[] = v.map(() => [0, 0, 0]), R: V[] = v.map(() => [0, 0, 0]), nf = new Uint8Array(n), ne = new Uint8Array(n); f.forEach((q, k) => q.forEach((i) => { F[i] = mas(F[i], c[k]); nf[i]++; }));
  const E: V[] = []; ar.forEach((e) => { const m = por(mas(v[e.a], v[e.b]), .5); for (const i of [e.a, e.b]) { R[i] = mas(R[i], m); ne[i]++; } e.i = n + E.length; E.push(por(e.f.reduce<V>((s, k) => mas(s, c[k]), mas(v[e.a], v[e.b])), 1 / (2 + e.f.length))); });
  const w = v.map((p, i) => { const k = nf[i]; return por(mas(mas(por(F[i], 1 / k), R[i], 2 / ne[i]), p, k - 3), 1 / k); }), base = n + E.length, g: number[][] = [];
  f.forEach((q, k) => q.forEach((a, i) => g.push([a, ar.get(cl(a, q[(i + 1) % q.length]))!.i, base + k, ar.get(cl(q[(i + q.length - 1) % q.length], a))!.i])));
  return { v: [...w, ...E, ...c], f: g };
}

// Una mano de bloques. cierra: 0 abierta, 1 puño
const XS = [-1.5, -.55, 0, .9, 1.1, 2, 2.2, 3.1, 3.3, 4.15], YS = [0, .8, 1.8, 2.7, 3.6, 4.5, 5.4, 6.3], LARGO = [1, 1.13, 1.04, .8];
const MANO = bloques(XS, YS, [-.5, .5], (i, j) => i === 0 ? j >= 1 && j <= 3 : i === 1 ? j === 1 : j < 4 || i % 2 === 0);
export function mano(nivel: number, cierra: number, dedo = -1): Malla {
  const v = MANO.v.map(([x, y, z]): V => {
    if (y > 3.61 && x > -.1) { const d = Math.min(3, Math.floor((x + .05) / 1.1)), l = (y - 3.6) * LARGO[d], T = 2.7 * LARGO[d], c = (d === dedo ? .04 : cierra) * 3.3 + .16, t = c * l / T, r = T / c; return [x + (d - 1.5) * l * .06 * (1 - cierra), 3.6 + r * Math.sin(t) - z * Math.sin(t), r * (1 - Math.cos(t)) + z * Math.cos(t)]; }
    if (x < -.1) { const s = (y - .8) / 2.8, a = cierra * 1.05, X = x - s * (1.25 - cierra * .6) + .25, g = X; return [g * Math.cos(a) + z * Math.sin(a) * .3, y, z - g * Math.sin(a)]; }
    return [x * (y < 1 ? .82 : 1) + (y < 1 ? .36 : 0), y, z * (y < 1 ? 1 : 1.12)]; });
  let m: Malla = { v: v.map(([x, y, z]): V => [x - 1.7, y - 3, z - .3]), f: MANO.f }; for (let i = 0; i < nivel; i++) m = suaviza(m); return m;
}
export const gira = (m: Malla, a: number, b: number, e = 1, d: V = [0, 0, 0]): Malla => ({ f: m.f, v: m.v.map(([x, y, z]) => { const X = x * Math.cos(a) + z * Math.sin(a), Z = -x * Math.sin(a) + z * Math.cos(a); return [X * e + d[0], (y * Math.cos(b) - Z * Math.sin(b)) * e + d[1], (y * Math.sin(b) + Z * Math.cos(b)) * e + d[2]]; }) });
export const cubo = (nivel: number, bola = true): Malla => { let m = bloques([-1, 1], [-1, 1], [-1, 1], () => true); for (let i = 0; i < nivel; i++) m = suaviza(m); return bola ? { f: m.f, v: m.v.map(uni) } : m; };

// Dibuja triángulo a triángulo. tapa: usar la distancia de cada punto para saber quién está delante. finos: cuántas muestras por lado en cada punto
export function pinta(cv: HTMLCanvasElement, cosas: Cosa[], { tapa = true, finos = 1, lejos = 16, zoom = 2.1, luz = [-.45, .65, .62] as V, fondo = null as V | null } = {}) {
  const W = cv.width * finos, H = cv.height * finos, o = new Float32Array(W * H * 4), Z = new Float32Array(W * H).fill(-1e9), E = Math.min(W, H) * zoom, l = uni(luz);
  if (fondo) for (let i = 0; i < W * H; i++) { o[i * 4] = fondo[0]; o[i * 4 + 1] = fondo[1]; o[i * 4 + 2] = fondo[2]; o[i * 4 + 3] = 1; }
  for (const { m: { v, f }, suave, color, lineas } of cosas) {
    const s = v.map(([x, y, z]) => { const q = E / (lejos - z); return [W / 2 + x * q, H / 2 - y * q, q]; }), nf = f.map((q) => uni(cruz(mas(v[q[2]], v[q[0]], -1), mas(v[q[3]], v[q[1]], -1)))), nv: V[] = suave ? v.map(() => [0, 0, 0]) : []; if (suave) { f.forEach((q, k) => q.forEach((i) => (nv[i] = mas(nv[i], nf[k])))); nv.forEach((n, i) => (nv[i] = uni(n))); }
    f.forEach((q, k) => { for (const [ia, ib, ic, e0, e2] of [[q[0], q[1], q[2], 1, 0], [q[0], q[2], q[3], 0, 1]]) {
      const a = s[ia], b = s[ib], c = s[ic], ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (ar >= 0) continue;
      const x0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]) - .5)), x1 = Math.min(W - 1, Math.floor(Math.max(a[0], b[0], c[0]) - .5)), y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]) - .5)), y1 = Math.min(H - 1, Math.floor(Math.max(a[1], b[1], c[1]) - .5));
      const g = lineas ? 1.5 * W / cv.clientWidth || 1.5 : 0, A = Math.abs(ar), ga = g * Math.hypot(c[0] - b[0], c[1] - b[1]) / A, gc = g * Math.hypot(b[0] - a[0], b[1] - a[1]) / A, gb = g * Math.hypot(c[0] - a[0], c[1] - a[1]) / A;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const X = x + .5, Y = y + .5, wa = ((b[0] - X) * (c[1] - Y) - (b[1] - Y) * (c[0] - X)) / ar, wb = ((c[0] - X) * (a[1] - Y) - (c[1] - Y) * (a[0] - X)) / ar, wc = 1 - wa - wb; if (wa < 0 || wb < 0 || wc < 0) continue;
        const z = wa * a[2] + wb * b[2] + wc * c[2], i = y * W + x; if (tapa && z <= Z[i]) continue; Z[i] = z;
        const n = suave ? uni([wa * nv[ia][0] + wb * nv[ib][0] + wc * nv[ic][0], wa * nv[ia][1] + wb * nv[ib][1] + wc * nv[ic][1], wa * nv[ia][2] + wb * nv[ib][2] + wc * nv[ic][2]]) : nf[k], d = n[0] * l[0] + n[1] * l[1] + n[2] * l[2], h = .5 + .5 * d, br = suave ? Math.max(0, d * n[2] * 2 - l[2]) ** 24 * .22 : 0; let r = .2 + h * h * .86; if (g && (wa < ga || (e0 && wc < gc) || (e2 && wb < gb))) r *= .62;
        const p = color([wa * v[ia][0] + wb * v[ib][0] + wc * v[ic][0], wa * v[ia][1] + wb * v[ib][1] + wc * v[ic][1], wa * v[ia][2] + wb * v[ib][2] + wc * v[ic][2]]); o[i * 4] = p[0] * r + br; o[i * 4 + 1] = p[1] * r * (.97 + .03 * r) + br; o[i * 4 + 2] = p[2] * r * (.9 + .1 * r) + br; o[i * 4 + 3] = 1;
      } } });
  }
  const t = cv.getContext('2d')!, D = t.createImageData(cv.width, cv.height), q = finos * finos; for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) { let r = 0, g = 0, b = 0, a = 0; for (let j = 0; j < finos; j++) for (let k = 0; k < finos; k++) { const i = ((y * finos + j) * W + x * finos + k) * 4; r += o[i]; g += o[i + 1]; b += o[i + 2]; a += o[i + 3]; } const i = (y * cv.width + x) * 4, u = 255 / (a || 1); D.data[i] = r * u; D.data[i + 1] = g * u; D.data[i + 2] = b * u; D.data[i + 3] = a / q * 255; } t.putImageData(D, 0, 0);
}

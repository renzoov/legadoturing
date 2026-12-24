// Una S descrita con números, como en METAFONT: un recorrido y el ancho de la pluma en cada punto.
export interface Medidas { grosor: number; fino: number; ancho: number; curva: number; inclina: number; remate: number }
type V = [number, number];
const n = (x: number) => x.toFixed(1);
export function letraS(m: Medidas) {
  const cx = 500, yT = 130 + m.fino / 2, yB = 870 - m.fino / 2, yM = 488, yU = (yT + yM) / 2, yL = (yM + yB) / 2, a = m.ancho * 0.43, b = m.ancho * 0.5, k = m.curva, s = 0.42;
  const P: V[] = [[cx + a * 0.9, yU - (yU - yT) * 0.3], [cx, yT], [cx - a, yU], [cx, yM], [cx + b, yL], [cx, yB], [cx - b * 0.94, yL + (yB - yL) * 0.25]];
  const T: [V, V][] = [
    [[P[0][0] - a * 0.06, P[0][1] - (P[0][1] - yT) * 0.75], [cx + a * k * 0.8, yT]], [[cx - a * k, yT], [cx - a, yU - (yU - yT) * k]], [[cx - a, yU + (yM - yU) * k], [cx - a * 0.55, yM - a * 0.55 * s]],
    [[cx + b * 0.55, yM + b * 0.55 * s], [cx + b, yL - (yL - yM) * k]], [[cx + b, yL + (yB - yL) * k], [cx + b * k, yB]], [[cx - b * k * 0.8, yB], [P[6][0] + b * 0.06, P[6][1] + (yB - P[6][1]) * 0.75]]];
  const inc = Math.tan((m.inclina * Math.PI) / 180), i = ([x, y]: V): V => [x + (870 - y) * inc - 370 * inc, y];
  const eje: V[] = [];
  T.forEach(([c1, c2], j) => { for (let q = j ? 1 : 0; q <= 24; q++) { const t = q / 24, u = 1 - t; eje.push([0, 1].map((d) => u ** 3 * P[j][d] + 3 * u * u * t * c1[d] + 3 * u * t * t * c2[d] + t ** 3 * P[j + 1][d]) as V); } });
  const largo = [0]; for (let q = 1; q < eje.length; q++) largo.push(largo[q - 1] + Math.hypot(eje[q][0] - eje[q - 1][0], eje[q][1] - eje[q - 1][1]));
  const A: V[] = [], B: V[] = [];
  eje.forEach((p, q) => { const o = eje[Math.max(0, q - 1)], r = eje[Math.min(eje.length - 1, q + 1)], h = Math.hypot(r[0] - o[0], r[1] - o[1]) || 1, t = largo[q] / largo.at(-1)!, w = (m.fino + (m.grosor - m.fino) * Math.exp(-(((t - 0.5) / 0.2) ** 2))) / 2, nx = (-(r[1] - o[1]) / h) * w, ny = ((r[0] - o[0]) / h) * w; A.push(i([p[0] + nx, p[1] + ny])); B.push(i([p[0] - nx, p[1] - ny])); });
  const poli = (v: V[]) => `M${v.map((p) => p.map(n).join(' ')).join('L')}Z`, r = m.remate, x0 = P[0][0] + m.fino / 2, x6 = P[6][0] - m.fino / 2;
  const remates = r < 0.03 ? '' : poli([[x0, 122], [x0, P[0][1] + 95 * r], [x0 - m.fino * 0.7, P[0][1] + 95 * r], [x0 - 60 * r - m.fino, P[0][1] - 20], [x0 - m.fino * 1.2, 122 + 40]].map((p) => i(p as V))) + poli([[x6, 878], [x6, P[6][1] - 105 * r], [x6 + m.fino * 0.7, P[6][1] - 105 * r], [x6 + 66 * r + m.fino, P[6][1] + 22], [x6 + m.fino * 1.2, 878 - 40]].map((p) => i(p as V)));
  return { d: poli([...A, ...B.reverse()]), remates, eje: `M${eje.map((p) => i(p).map(n).join(' ')).join('L')}`, puntos: P.map(i), tiradores: T.flatMap(([c1, c2], j) => [[i(P[j]), i(c1)], [i(P[j + 1]), i(c2)]] as [V, V][]) };
}
export const MODELOS: Record<string, Medidas> = {
  Libro: { grosor: 118, fino: 30, ancho: 470, curva: 0.6, inclina: 0, remate: 1 }, Titular: { grosor: 235, fino: 74, ancho: 600, curva: 0.7, inclina: 0, remate: 0.7 },
  Moderna: { grosor: 96, fino: 92, ancho: 480, curva: 0.62, inclina: 0, remate: 0 }, Cursiva: { grosor: 104, fino: 24, ancho: 430, curva: 0.58, inclina: 14, remate: 0.55 }, Pantalla: { grosor: 120, fino: 118, ancho: 520, curva: 0.98, inclina: 0, remate: 0 },
};

// El lápiz de luz, el cubo de la espada, la máquina de seis patas y los chips
type P = [number, number];
export const LUZ = '#7fe3ff', AMA = '#ffe45c';
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Quita los puntos que sobran de un trazo hecho a mano (Ramer, Douglas y Peucker) */
export function simplifica(t: P[], e: number): P[] {
  if (t.length < 3) return t; const a = t[0], b = t[t.length - 1], L = dist(a, b); let m = 0, k = 0;
  for (let i = 1; i < t.length - 1; i++) { const d = L < 1 ? dist(a, t[i]) : Math.abs((b[0] - a[0]) * (a[1] - t[i][1]) - (a[0] - t[i][0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } }
  return m > e ? [...simplifica(t.slice(0, k + 1), e).slice(0, -1), ...simplifica(t.slice(k), e)] : [a, b];
}
/** Endereza: junta las puntas cercanas y pone rectas las líneas casi rectas, poco a poco, como hacía Sketchpad con sus reglas */
export function endereza(T: P[][]): P[][] {
  const N: P[] = [], idx = T.map((t) => simplifica(t, 13).map((p) => { let i = N.findIndex((q) => dist(p, q) < 32); if (i < 0) i = N.push([...p] as P) - 1; return i; }));
  for (let v = 0; v < 160; v++) for (const t of idx) for (let i = 1; i < t.length; i++) { const a = N[t[i - 1]], b = N[t[i]]; if (a === b) continue; const g = Math.atan2(b[1] - a[1], b[0] - a[0]), r = Math.round(g / (Math.PI / 4)) * (Math.PI / 4), L = dist(a, b) / 2, cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, w = 0.4; if (Math.abs(g - r) > 0.36) continue; const c = Math.cos(r) * L, s = Math.sin(r) * L; a[0] += (cx - c - a[0]) * w; a[1] += (cy - s - a[1]) * w; b[0] += (cx + c - b[0]) * w; b[1] += (cy + s - b[1]) * w; }
  return idx.map((t) => t.filter((n, i) => !i || n !== t[i - 1]).map((i) => [...N[i]] as P)).filter((t) => t.length > 1);
}
/** Una casa dibujada con prisa */
export const CASA: P[][] = [[[250, 190], [262, 300], [246, 412], [370, 398], [512, 416], [498, 300], [514, 182], [380, 196], [250, 190]], [[238, 200], [318, 122], [384, 60], [452, 118], [522, 192]], [[350, 402], [358, 340], [346, 290], [410, 282], [402, 340], [414, 404]]];
export function lapiz(c: HTMLCanvasElement) {
  const x = c.getContext('2d')!, W = c.width, H = c.height; let T: P[][] = [], act: P[] | null = null;
  const pinta = () => { x.clearRect(0, 0, W, H); x.lineJoin = x.lineCap = 'round'; for (const [g, col] of [[13, '#7fe3ff2e'], [6, '#7fe3ff66'], [2.4, '#ffffff']] as [number, string][]) { x.lineWidth = g; x.strokeStyle = col; for (const t of T) { x.beginPath(); t.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke(); } } };
  const en = (e: PointerEvent): P => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  c.addEventListener('pointerdown', (e) => { act = [en(e)]; T.push(act); c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', (e) => { if (act) { act.push(en(e)); pinta(); } }); const fin = () => { if (act && act.length < 2) T.pop(); act = null; }; c.addEventListener('pointerup', fin); c.addEventListener('pointercancel', fin);
  return { pinta, leer: () => T, pon: (t: P[][]) => { T = t.map((q) => q.map((p) => [...p] as P)); pinta(); } };
}
/** El cubo que flota: se ve según dónde esté la cabeza */
export function cubo(c: HTMLCanvasElement, gx: number, gy: number) {
  const x = c.getContext('2d')!, W = c.width, H = c.height, V: P[] = []; x.clearRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) { const a = i & 1 ? 1 : -1, b = i & 2 ? 1 : -1, d = i & 4 ? 1 : -1, X = a * Math.cos(gx) + d * Math.sin(gx), Z = d * Math.cos(gx) - a * Math.sin(gx), Y = b * Math.cos(gy) - Z * Math.sin(gy), Z2 = Z * Math.cos(gy) + b * Math.sin(gy), k = 640 / (4.4 + Z2); V.push([W / 2 + X * k, H / 2 + Y * k]); }
  for (const [g, col] of [[14, '#7fe3ff26'], [3, '#e9fbff']] as [number, string][]) { x.lineWidth = g; x.strokeStyle = col; x.lineCap = 'round'; for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) { x.beginPath(); x.moveTo(...V[i]); x.lineTo(...V[i | b]); x.stroke(); } }
}
/** La máquina de seis patas, de lado: tres patas pisan mientras las otras tres avanzan */
export function patas(c: HTMLCanvasElement, f: number, av: number) {
  const x = c.getContext('2d')!, W = c.width, H = c.height, S = H - 60; x.clearRect(0, 0, W, H); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#0b3fa8'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, S + 12); x.lineTo(W, S + 12); x.stroke(); x.lineWidth = 3;
  for (let i = -1; i < W / 90 + 1; i++) { const q = i * 90 - (av % 90); x.beginPath(); x.moveTo(q, S + 14); x.lineTo(q - 26, S + 40); x.stroke(); }
  const pata = (i: number, cerca: boolean) => { const t = ((f + ((i + (cerca ? 0 : 1)) % 2) * 0.5) % 1 + 1) % 1, ox = W / 2 - 230 + i * 230 + (cerca ? 0 : 36), oy = S - 150, ap = t < 0.5, d = ap ? 80 - t * 320 : -80 + (t - 0.5) * 320, px = ox + d, py = ap ? S : S - Math.sin((t - 0.5) * 2 * Math.PI) * 58; x.strokeStyle = cerca ? '#0b3fa8' : '#0b3fa866'; x.lineWidth = 17; x.beginPath(); x.moveTo(ox, oy); x.lineTo((ox + px) / 2 + 46, oy - 24); x.lineTo(px, py); x.stroke(); x.fillStyle = '#ff5a3c'; x.beginPath(); x.arc(px, py, 11, 0, 7); x.fill(); };
  [0, 1, 2].forEach((i) => pata(i, false)); const y = S - 190 + Math.sin(f * 4 * Math.PI) * 4; x.fillStyle = '#f4f8ff'; x.strokeStyle = '#0b3fa8'; x.lineWidth = 8; x.beginPath(); x.rect(W / 2 - 300, y, 600, 66); x.fill(); x.stroke(); x.beginPath(); x.moveTo(W / 2 + 60, y); x.lineTo(W / 2 + 80, y - 66); x.lineTo(W / 2 + 40, y - 120); x.stroke(); x.fillStyle = '#ff5a3c'; x.beginPath(); x.arc(W / 2 + 34, y - 150, 27, 0, 7); x.fill(); x.beginPath(); x.moveTo(W / 2 + 62, y - 74); x.lineTo(W / 2 + 124, y - 58); x.lineTo(W / 2 + 132, y - 8); x.stroke();
  [0, 1, 2].forEach((i) => pata(i, true));
}

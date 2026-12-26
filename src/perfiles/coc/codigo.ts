// Nieve, cristal sucio y las reglas del pasillo
/** Copos que caen en un lienzo; devuelve quien lo para y lo arranca */
export function nieva(c: HTMLCanvasElement, quieto: boolean) {
  const x = c.getContext('2d')!, W = c.width, H = c.height, C = Array.from({ length: 150 }, () => [Math.random() * W, Math.random() * H, 1.5 + Math.random() * 4.5, 0.6 + Math.random() * 1.8]);
  let id = 0; const pinta = () => { x.clearRect(0, 0, W, H); x.fillStyle = '#ffffffd9'; for (const q of C) { if (!quieto) { q[1] += q[3]; q[0] += Math.sin(q[1] / 45) * 0.7; if (q[1] > H + 8) { q[1] = -8; q[0] = Math.random() * W; } } x.beginPath(); x.arc(q[0], q[1], q[2], 0, 7); x.fill(); } if (!quieto) id = requestAnimationFrame(pinta); };
  new IntersectionObserver((e) => { cancelAnimationFrame(id); if (e[0].isIntersecting) pinta(); }).observe(c);
}
/** Ensucia un lienzo y lo limpia por donde pasa el trapo. Llama a ver con lo limpio, de 0 a 1 */
export function cristal(c: HTMLCanvasElement, ver: (limpio: number) => void) {
  const x = c.getContext('2d', { willReadFrequently: true })!, W = c.width, H = c.height;
  const sucia = () => { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.fillStyle = '#7b6a4ee6'; x.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { x.fillStyle = i % 2 ? '#5d4f3866' : '#a5927166'; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, 8 + Math.random() * 46, 0, 7); x.fill(); } };
  const pasa = (X: number, Y: number) => { x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(X * W, Y * H, 78, 0, 7); x.fill(); const d = x.getImageData(0, 0, W, H).data; let n = 0, t = 0; for (let i = 3; i < d.length; i += 4 * 97) { t++; if (d[i] < 40) n++; } ver(n / t); };
  sucia(); return { sucia, pasa };
}
/** Colillas de cada despacho: la más reciente es la que echa más humo */
export const reparte = (n: number) => { const o = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
/** Los pasos de un programa y lo que se le quita */
export const PASOS: { l: string[]; t: string }[] = [
  { l: ['a = largo × ancho', 'b = largo × ancho', 'c = 2 + 3', 'd = a + b', 'e = c × 9', 'escribe d + c'], t: 'Seis pasos. ¿Sobra alguno?' },
  { l: ['a = largo × ancho', 'b = a', 'c = 2 + 3', 'd = a + b', 'e = c × 9', 'escribe d + c'], t: '«Largo × ancho» ya estaba hecho. Se copia y listo.' },
  { l: ['a = largo × ancho', 'c = 5', 'd = a + a', 'e = c × 9', 'escribe d + c'], t: '2 + 3 siempre es 5. Lo calcula él y se olvida.' },
  { l: ['a = largo × ancho', 'd = a + a', 'escribe d + 5'], t: 'Nadie usa la «e». Fuera. Tres pasos y el mismo resultado.' },
];

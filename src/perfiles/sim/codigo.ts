// Las cuentas de Simon: la hormiga, los pisos, el tablero y los planetas.
export interface Piedra { x: number; y: number; r: number }
export const PIEDRAS: Piedra[] = [[522, 209, 70], [215, 382, 56], [164, 126, 33], [410, 405, 45], [836, 269, 37], [732, 182, 56], [356, 254, 65], [710, 347, 31], [278, 119, 32]].map(([x, y, r]) => ({ x, y, r }));
export const INI = { x: 60, y: 250 }, CASA = { x: 940, y: 250 };
// La regla: ir hacia casa; si una piedra estorba, rodearla pegada al borde
export const camino = (ps: Piedra[]) => { const p = { ...INI }, c = [{ ...p }]; let lado = 0, cual = -1;
  for (let k = 0; k < 1600; k++) { const dx = CASA.x - p.x, dy = CASA.y - p.y, d = Math.hypot(dx, dy); if (d < 8) { c.push({ ...CASA }); break; } let ux = dx / d, uy = dy / d; const i = ps.findIndex((s) => { const sx = s.x - p.x, sy = s.y - p.y; return Math.hypot(sx, sy) < s.r + 16 && sx * ux + sy * uy > 0; });
    if (i >= 0) { const s = ps[i], sx = s.x - p.x, sy = s.y - p.y, sd = Math.hypot(sx, sy), tx = -sy / sd, ty = sx / sd; if (cual !== i) { lado = tx * ux + ty * uy >= 0 ? 1 : -1; cual = i; } const f = Math.max(0, (s.r + 14 - sd) / 8); ux = tx * lado - (sx / sd) * f; uy = ty * lado - (sy / sd) * f; const n = Math.hypot(ux, uy); ux /= n; uy /= n; } else cual = -1;
    p.x += ux * 4; p.y += uy * 4; c.push({ ...p }); } return c; };
export const largo = (c: { x: number; y: number }[]) => c.reduce((s, p, i) => (i ? s + Math.hypot(p.x - c[i - 1].x, p.y - c[i - 1].y) : 0), 0);

// Sesenta pisos con su nota, siempre los mismos
export const PISOS = (() => { let s = 95765; return Array.from({ length: 60 }, () => { s = (s * 48271) % 2147483647; return Math.round((2 + 7.8 * (s / 2147483647) ** 0.75) * 10) / 10; }); })();
export const elige = (liston: number) => { const i = PISOS.findIndex((n) => n >= liston); return i < 0 ? { i: 59, n: Math.max(...PISOS), nada: true } : { i, n: PISOS[i], nada: false }; };

// Una apertura italiana y las mismas piezas revueltas
const FEN = 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1';
const PZ: Record<string, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
export const tablero = FEN.split('/').flatMap((f) => [...f].flatMap((c) => (/\d/.test(c) ? Array(+c).fill('') : [c])));
export const revuelto = (() => { const t = [...tablero]; let s = 11; for (let i = 63; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = Math.floor((s / 2147483648) * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; })();
export const pieza = (c: string) => (c ? PZ[c.toLowerCase()] : '');

export const PLANETAS: [string, number, number][] = [['Mercurio', 0.387, 0.241], ['Venus', 0.723, 0.615], ['Tierra', 1, 1], ['Marte', 1.524, 1.881], ['Júpiter', 5.203, 11.862], ['Saturno', 9.537, 29.457]];
export const PRUEBAS: { n: string; f: (d: number, p: number) => number; d: string }[] = [
  { n: 'Distancia', f: (d) => d, d: 'La distancia sube. El tiempo también sube, y más deprisa. Prueba a dividir.' },
  { n: 'Distancia ÷ tiempo', f: (d, p) => d / p, d: 'Ahora baja cuando la distancia sube. Prueba a multiplicarlas.' },
  { n: 'Lo anterior × distancia', f: (d, p) => (d * d) / p, d: 'Vuelve a subir, pero más despacio. Multiplica las dos últimas.' },
  { n: 'Las dos últimas, multiplicadas', f: (d, p) => d ** 3 / p ** 2, d: 'Siempre sale 1. Es la ley de Kepler: el cubo de la distancia entre el cuadrado del tiempo no cambia.' },
];

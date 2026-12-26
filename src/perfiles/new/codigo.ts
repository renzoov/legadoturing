// Las cuentas de Newell: el radar de letras, la suma de letras y la escalera de problemas.
export interface Avion { l: string; x: number; y: number; vx: number; vy: number }
export const AVIONES: Avion[] = [{ l: 'A', x: 3, y: 3, vx: 4.6, vy: 1.1 }, { l: 'B', x: 52, y: 1, vx: -3.4, vy: 1.5 }, { l: 'C', x: 9, y: 17, vx: 3, vy: -1 }, { l: 'D', x: 57, y: 15, vx: -2.6, vy: -0.4 }, { l: 'E', x: 25, y: 0, vx: 0.7, vy: 2 }];
export const AN = 64, AL = 21, CX = 40, CY = 11, BARRIDOS = 9;
const costa = (y: number) => Math.round(47 + 5 * Math.sin(y / 3.1) + 3 * Math.sin(y / 1.3));
// Un barrido: cada 30 segundos, dónde está cada avión, escrito con letras
export const barrido = (t: number) => { const f = Array.from({ length: AL }, (_, y) => Array.from({ length: AN }, (_, x) => { const c = costa(y); return x === c || x === c + 1 ? '/' : x > c + 1 && (x + y * 2) % 5 === 0 ? '.' : ' '; })); f[CY][CX] = '+';
  for (const a of AVIONES) for (let k = Math.max(0, t - 2); k <= t; k++) { const x = Math.round(a.x + a.vx * k), y = Math.round(a.y + a.vy * k); if (f[y]?.[x] !== undefined) f[y][x] = k === t ? a.l : '-'; } return f.map((l) => l.join('')); };
export const cercano = (t: number) => AVIONES.map((a) => ({ l: a.l, d: Math.hypot(a.x + a.vx * t - CX, (a.y + a.vy * t - CY) * 2) })).sort((p, q) => p.d - q.d)[0].l;

// DONALD + GERALD = ROBERT: qué columnas ya se pueden mirar, de derecha a izquierda
export const SUMA = ['DONALD', 'GERALD', 'ROBERT'], SOL: Record<string, number> = { D: 5, O: 2, N: 6, A: 4, L: 8, G: 1, E: 9, R: 7, B: 3, T: 0 };
export const columnas = (v: Record<string, number>) => { let lleva: number | undefined = 0; return [5, 4, 3, 2, 1, 0].map((i) => { const [a, b, c] = SUMA.map((p) => v[p[i]]); if (lleva === undefined || [a, b, c].some((n) => n === undefined)) { lleva = undefined; return 0; } const s: number = a + b + lleva; lleva = Math.floor(s / 10); return s % 10 === c && !(i === 0 && s > 9) ? 1 : -1; }).reverse(); };
export const PISTAS: [string, string][] = [['T', '«La D es un 5. Cinco y cinco son diez. La T es un cero y me llevo una».'], ['E', '«O más E vuelve a dar O. Eso solo pasa si E es cero o nueve. El cero ya está. Es un 9».'], ['A', '«A más A da 9, que es impar. Entonces me llevaba una: 4 y 4 y una. La A es un 4».'], ['R', '«L más L, y una que llevo, es siempre impar. Y R es mayor que 5. El 9 ya está. La R es un 7».'], ['L', '«L más L y una acaba en 7, y tengo que llevarme una. La L es un 8».'], ['G', '«5 más G, y una que llevo, son 7. La G es un 1».'], ['N', '«N más 7 tiene que pasar de diez. Quedan 2, 3 y 6. Solo sale con el 6».'], ['B', '«6 y 7 son 13. La B es un 3».'], ['O', '«Solo queda el 2. Es la O».']];

// La guardería: cada respuesta abre un problema más pequeño
export const ESCALERA = [
  { p: 'Quieres a tu hijo en la guardería. Está en casa. ¿Qué diferencia hay?', ok: 'De distancia', no: ['De ganas', 'De edad'], cosa: 'Guardería', mal: 'Eso no te acerca. ¿Qué separa la casa de la guardería?' },
  { p: '¿Qué tienes que cambie la distancia?', ok: 'El coche', no: ['El sofá', 'El teléfono'], cosa: 'Coche', mal: 'Con eso el niño no se mueve de casa.' },
  { p: 'El coche no arranca. ¿Qué le falta?', ok: 'Una batería', no: ['Pintura', 'Otro volante'], cosa: 'Batería', mal: 'Seguiría sin arrancar.' },
  { p: '¿Quién tiene baterías nuevas?', ok: 'El taller', no: ['La panadería', 'La guardería'], cosa: 'Taller', mal: 'Ahí no hay baterías.' },
  { p: 'El taller no sabe que la necesitas. ¿Qué lo arregla?', ok: 'Una llamada', no: ['Esperar', 'Enfadarse'], cosa: 'Teléfono', mal: 'El taller sigue sin saberlo.' },
];

// Los menús del portaaviones, de ejemplo
export type Menu = { [k: string]: Menu | string };
export const BARCO: Menu = { Cubierta: { Aviones: { 'Listos para salir': 'Doce. Es un ejemplo.', 'En reparación': 'Tres. Es un ejemplo.' }, Tiempo: 'Viento del oeste. Es un ejemplo.' }, Personas: { 'Quién está de guardia': 'La oficial de puente y dos marineros.', 'Quién manda en cada sección': { Cocina: 'El jefe de cocina.', Máquinas: 'La jefa de máquinas.' } }, Averías: { 'Bomba de agua': 'Cierra la válvula 2 y avisa a máquinas.', 'Luz en un pasillo': 'Cambia el fusible. Está en el armario gris.' } };

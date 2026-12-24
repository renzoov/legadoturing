// Segunda ronda de fondos: el azul de la web no cambia, solo se le añade un dibujo en azules cercanos.
import type { Fondo } from './fondos';
const AZUL = '#1f2a9c', L = '#4653cf', S = '#3340b8';
let semilla = 7; const az = (a = 0, b = 1) => { semilla = (semilla * 16807) % 2147483647; return a + (semilla / 2147483647) * (b - a); };
const n = (x: number) => +x.toFixed(1);
/** Dibujo que se repite. En el móvil se reduce con --e */
const pieza = (w: number, h: number, dentro: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' width='${w}' height='${h}'><g fill='none' stroke='${L}' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'>${dentro}</g></svg>`)}")`;
const E = '--e: 1; @media (max-width: 860px) { --e: .8; }';
const tam = (w: number, h: number) => `calc(${w}px * var(--e)) calc(${h}px * var(--e))`;
const mosaico = (w: number, h: number, dentro: string) => `${E} body { background: ${pieza(w, h, dentro)} center top / ${tam(w, h)} ${AZUL}; }`;
/** Reparte dibujos de 100×100 en una cuadrícula algo desordenada, sin que toquen los bordes */
const repartir = (ds: string[], cols: number, filas: number, celda: number, e0: number, e1: number, giro: number) => Array.from({ length: cols * filas }, (_, i) => {
  const e = az(e0, e1), hueco = Math.max(0, celda - e * 142) / 2, x = (i % cols + .5) * celda + az(-hueco, hueco), y = (Math.floor(i / cols) + .5) * celda + az(-hueco, hueco), f = Math.floor(i / cols);
  return `<g transform='translate(${n(x)} ${n(y)}) rotate(${n(az(-giro, giro))}) scale(${e.toFixed(2)}) translate(-50 -50)'>${ds[(i + f * 2) % ds.length]}</g>`;
}).join('');
/** Los dibujos pequeños necesitan un trazo más grueso para no perderse */
const fino = (d: string) => `<g stroke-width='4.5'>${d}</g>`;
const p = (d: string) => `<path d='${d}'/>`, c = (x: number, y: number, r: number) => `<circle cx='${x}' cy='${y}' r='${r}'/>`;

const correo = [
  p('M6 20H94V80H6zM6 20L50 56L94 20'), p('M5 48L95 8L64 92L46 60zM95 8L46 60V86L55 76'), p('M22 92V38a28 28 0 0 1 56 0V92zM36 44H64M12 92H88'),
  p('M4 20H96V80H4zM52 28V72M62 50H88M62 62H88M74 28H88V40H74z'), c(32, 50, 28) + c(32, 50, 17) + p('M62 34q6 -7 12 0t12 0t12 0M64 46q6 -7 12 0t12 0M64 58q6 -7 12 0t12 0M62 70q6 -7 12 0t12 0t12 0'),
  c(50, 50, 42) + p('M8 50H92M50 8V92M16 28H84M16 72H84') + `<ellipse cx='50' cy='50' rx='20' ry='42'/>`, p('M18 8H82V92H18zM28 18H72V70H28zM28 81H56'),
];
const ideas = [
  p('M36 8Q20 8 20 26V38Q20 50 8 50Q20 50 20 62V74Q20 92 36 92M64 8Q80 8 80 26V38Q80 50 92 50Q80 50 80 62V74Q80 92 64 92'),
  c(50, 16, 10) + c(24, 50, 10) + c(76, 50, 10) + c(10, 86, 9) + c(38, 86, 9) + p('M43 24L31 42M57 24L69 42M20 60L14 77M28 60L34 77'),
  c(26, 50, 19) + p('M45 50H94M94 50V66M78 50V62'), p('M6 14H94V86H6zM6 32H94M16 23H17M28 23H29M44 46L70 60L58 64L53 76z'),
  `<ellipse cx='50' cy='20' rx='34' ry='12'/>` + p('M16 20V80Q16 92 50 92T84 80V20M16 40Q16 52 50 52T84 40M16 60Q16 72 50 72T84 60'),
  p('M26 26H74V74H26zM38 26V10M50 26V10M62 26V10M38 90V74M50 90V74M62 90V74M26 38H10M26 50H10M26 62H10M90 38H74M90 50H74M90 62H74'),
  [20, 50, 80].map((y) => c(14, y, 8)).join('') + [34, 66].map((y) => c(50, y, 8) + p(`M22 20L42 ${y}M22 50L42 ${y}M22 80L42 ${y}M58 ${y}L78 50`)).join('') + c(86, 50, 8),
  p('M22 46H78V90H22zM34 46V30a16 16 0 0 1 32 0V46M50 62V74'), p('M26 10H38L78 90M50 36L24 90'),
];
const sello = `<path d='M12 4H88V96H12z' stroke-width='6' stroke-dasharray='0 9.3'/>`;
const sellos = [sello + p('M22 14H78V72H22zM22 84H54'), sello + p('M22 14H78V86H22z') + c(50, 46, 17) + p('M28 86Q30 66 50 66T72 86'), sello + p('M22 14H78V86H22zM22 70L42 44L56 60L64 50L78 68') + c(64, 30, 6)];

const G = [15, 30, 45, 60, 75].map((g) => (g * Math.PI) / 180);
const globo = pieza(1000, 2400, `<g transform='rotate(18 500 500)' stroke='${L}' stroke-width='2'>${c(500, 500, 490)}${p('M500 10V990M10 500H990')}${G.map((g) => { const x = n(490 * Math.sin(g)), k = n(490 * Math.cos(g)); return `<ellipse cx='500' cy='500' rx='${x}' ry='490'/>${p(`M${500 - k} ${500 - x}H${500 + k}M${500 - k} ${500 + x}H${500 + k}`)}`; }).join('')}</g><g stroke='#ff6b4a' stroke-width='4' stroke-dasharray='14 13'>${p('M150 660Q340 190 760 300M760 300Q930 560 590 880')}</g><g fill='#ff6b4a' stroke='none'>${c(150, 660, 10)}${c(760, 300, 10)}${c(590, 880, 10)}</g>`);

const onda = (y: number) => p(`M-60 ${y}q60 -52 120 0t120 0t120 0t120 0t120 0`);
const ondas = [0, 1, 2, 3, 4].map((i) => onda(70 + i * 30)).join('') + `<g transform='translate(60 0)' stroke='${S}'>${[0, 1, 2, 3, 4].map((i) => onda(330 + i * 30) + p(`M-180 ${330 + i * 30}q60 52 120 0`)).join('')}</g>`;

const roseta = (R: number, petalos: number, hondo: number, vueltas: number) => Array.from({ length: vueltas }, (_, k) => { const f = (k / vueltas) * Math.PI * 2; return `<path d='M${Array.from({ length: 200 }, (_, i) => { const t = (i / 200) * Math.PI * 2, r = R * (1 - hondo + hondo * Math.cos(petalos * t + f)); return `${n(r * Math.cos(t))} ${n(r * Math.sin(t))}`; }).join('L')}z'/>`; }).join('');
const grabado = `<g stroke-width='1.6'><g transform='translate(450 450)'>${roseta(400, 12, .2, 9)}${roseta(205, 8, .3, 7)}</g><defs><g id='r' stroke='${S}'>${roseta(210, 10, .26, 7)}</g></defs>${[[0, 0], [900, 0], [0, 900], [900, 900]].map(([x, y]) => `<use href='#r' x='${x}' y='${y}'/>`).join('')}</g>`;

const cinta = [0, 1, 2].map((f) => { const y = 60 + f * 230, dx = f * 40; return `<g stroke='${f % 2 ? S : L}'>${p(`M0 ${y}H1200M0 ${y + 120}H1200`)}${Array.from({ length: 10 }, (_, i) => { const x = i * 120 + dx; return p(`M${x} ${y}V${y + 120}`) + (az() > .5 ? `<ellipse cx='${(x + 60) % 1200}' cy='${y + 60}' rx='19' ry='30'/>` : p(`M${(x + 60) % 1200 - 13} ${y + 42}l13 -12v60`)); }).join('')}</g>`; }).join('');

const ficha = Array.from({ length: 36 * 12 }, (_, i) => { const x = (i % 36) * 28 + 8, y = Math.floor(i / 36) * 56 + 12, hueco = az() < .27; return `<rect x='${x}' y='${y}' width='12' height='32' ${hueco ? `fill='${L}' stroke='none'` : `stroke='${S}' stroke-width='1.5'`}/>`; }).join('');

const avioncito = (x: number, y: number, g: number) => `<g transform='translate(${x} ${y}) rotate(${g}) scale(.48) translate(-50 -50)' stroke-width='5' fill='${AZUL}'>${correo[1]}</g>`;
const vuelos = `<g stroke-dasharray='4 16' stroke-width='4'>${p('M0 200C200 80 330 90 420 210S560 420 660 300S900 90 1050 180S1280 270 1400 200M0 640C160 560 300 520 480 620S700 800 860 660S1060 480 1160 560S1300 690 1400 640')}</g>${avioncito(251, 115, 45)}${avioncito(592, 688, 74)}${avioncito(1032, 527, 21)}`;

export const FONDOS_AZULES: Fondo[] = [
  { nombre: 'Matasellos repartidos', idea: 'Como el 8 de antes, pero con más matasellos, más pequeños y en distintos ángulos.', css: mosaico(1200, 900, repartir([c(30, 50, 28) + c(30, 50, 18) + p('M60 30q7 -8 14 0t14 0t14 0t14 0M62 42q7 -8 14 0t14 0t14 0M62 54q7 -8 14 0t14 0t14 0M60 66q7 -8 14 0t14 0t14 0t14 0')], 4, 3, 300, 1.5, 1.9, 28)) },
  { nombre: 'Ondas', idea: 'Solo las ondas del matasellos, de lado a lado de la pantalla.', css: mosaico(480, 520, ondas) },
  { nombre: 'Globo y rutas', idea: 'Globos terráqueos a los lados, con las rutas de las cartas en naranja. Sale del título.', css: `${E} body { background: ${globo} right calc(-260px * var(--e)) top 0 / ${tam(1000, 2400)} repeat-y, ${globo} left calc(-420px * var(--e)) top calc(1200px * var(--e)) / ${tam(1000, 2400)} repeat-y ${AZUL}; }` },
  { nombre: 'Aviones de papel', idea: 'Aviones que cruzan la página dejando su recorrido punteado.', css: mosaico(1400, 880, vuelos) },
  { nombre: 'Cosas de correos', idea: 'Cartas, buzones, postales y sellos dibujados con una línea.', css: mosaico(735, 630, fino(repartir(correo, 7, 6, 105, .36, .44, 20))) },
  { nombre: 'Las ideas premiadas', idea: 'Lo que inventaron: llaves de código, árboles, bases de datos, claves, chips y redes neuronales.', css: mosaico(945, 630, fino(repartir(ideas, 9, 6, 105, .36, .44, 14))) },
  { nombre: 'Sellos vacíos', idea: 'Siluetas de sellos por pegar, como un álbum que aún se está llenando.', css: mosaico(720, 480, repartir(sellos, 6, 4, 120, .52, .62, 16)) },
  { nombre: 'Grabado', idea: 'Las filigranas finas que llevan los sellos y billetes para que no se falsifiquen.', css: mosaico(900, 900, grabado) },
  { nombre: 'La cinta de Turing', idea: 'La máquina que imaginó Turing: cintas con casillas de ceros y unos.', css: mosaico(1200, 690, cinta) },
  { nombre: 'Tarjeta perforada', idea: 'Los agujeros de las tarjetas con las que se programaba en los años 60.', css: mosaico(1008, 672, ficha) },
];

/** Los cuatro que siguen en la elección; el resto queda archivado aquí y en fondos.ts */
export const FINALISTAS = ['Aviones de papel', 'Cosas de correos', 'Las ideas premiadas', 'Sellos vacíos'].map((x) => FONDOS_AZULES.find((f) => f.nombre === x)!);

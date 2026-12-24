// Fondos para la portada. El css va anidado dentro de html[data-f="n"], sobre la portada real.
export interface Fondo { nombre: string; idea: string; css: string }
const svg = (vb: string, dentro: string, extra = '') => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${vb}' ${extra}>${dentro}</svg>`)}")`;
/** Textos y logo oscuros, y sombra en los sellos para que el papel blanco se separe de un fondo claro */
const claro = (fondo: string) => `--fondo: ${fondo}; --claro: #1a1f5e; --logo-papel: #1a1f5e; .hoja { border-top-color: rgb(26 31 94 / .4); } .sobre, .tarjeta { filter: drop-shadow(0 2px 3px rgb(26 31 94 / .28)); } .lupa:hover { color: #b8301a; }`;
const porHoja = (cs: string[]) => cs.map((c, i) => `.hoja:nth-of-type(${i + 1}) { background-color: ${c}; }`).join(' ');

const R = 490, grados = [15, 30, 45, 60, 75], rad = (g: number) => (g * Math.PI) / 180;
const globo = svg('0 0 1000 1000', `<g fill='none' stroke='#0b6f77' stroke-width='2' transform='rotate(18 500 500)'><circle cx='500' cy='500' r='${R}' fill='#d8f0ea'/><path d='M500 10V990M10 500H990'/>${grados.map((g) => { const x = R * Math.sin(rad(g)), c = R * Math.cos(rad(g)); return `<ellipse cx='500' cy='500' rx='${x}' ry='${R}'/><path d='M${500 - c} ${500 - x}H${500 + c}M${500 - c} ${500 + x}H${500 + c}'/>`; }).join('')}</g><g fill='none' stroke='#c4321c' stroke-width='5' stroke-dasharray='16 12'><path d='M120 640Q360 180 760 330'/><path d='M760 330Q900 560 600 860'/></g><g fill='#c4321c'><circle cx='120' cy='640' r='11'/><circle cx='760' cy='330' r='11'/><circle cx='600' cy='860' r='11'/></g>`);
const ondas = [0, 1, 2, 3, 4].map((i) => `<path d='M250 ${120 + i * 26}q35 -26 70 0t70 0t70 0t70 0t70 0'/>`).join('');
const matasellos = svg('0 0 1000 620', `<g fill='none' stroke='#5563e0' stroke-width='6' opacity='.75'><g transform='rotate(-9 300 170)'><circle cx='150' cy='172' r='96'/><circle cx='150' cy='172' r='62'/>${ondas}</g><g transform='translate(430 330) rotate(12 300 170)'><circle cx='150' cy='172' r='96'/><circle cx='150' cy='172' r='62'/>${ondas}</g></g>`, "width='1000' height='620'");
const solapa = svg('0 0 100 100', `<path d='M0 0H100L50 100z' fill='#1a1f5e' fill-opacity='.1'/><path d='M0 0L50 100L100 0' fill='none' stroke='#1a1f5e' stroke-opacity='.45' stroke-width='2' vector-effect='non-scaling-stroke'/>`, "preserveAspectRatio='none'");
const avion = 'repeating-linear-gradient(-45deg, #d2362b 0 20px, transparent 20px 40px, #1f2a9c 40px 60px, transparent 60px 80px)';

export const FONDOS: Fondo[] = [
  { nombre: 'Azul solo arriba', idea: 'El azul se queda en la entrada y en el pie. Los ganadores van sobre un gris claro. Es el cambio más pequeño.',
    css: `#ganadores { background: #e3e7ef; color: #1a1f5e; } .hoja { border-top-color: rgb(26 31 94 / .4); } .tarjeta { filter: drop-shadow(0 2px 3px rgb(26 31 94 / .28)); }` },
  { nombre: 'Correo aéreo', idea: 'Un sobre por avión: papel claro y la franja roja y azul separando cada década.',
    css: `${claro('#e4eaf0')} .hoja { border-top: 0; padding-top: 52px; background: ${avion} top / 100% 14px no-repeat; } body { background: ${avion} top / 100% 10px no-repeat #e4eaf0; } .menu { margin-top: 10px; } .pie { background: ${avion} top / 100% 14px no-repeat; }` },
  { nombre: 'Papel continuo', idea: 'El papel de las impresoras de los primeros ordenadores, con franjas verdes y agujeros a los lados.',
    css: `${claro('#f3f7f1')} --hueco: radial-gradient(circle, #8fa595 0 clamp(4px, .5vw, 8px), transparent calc(clamp(4px, .5vw, 8px) + 1px)); body { background: var(--hueco) left top / var(--borde) 40px repeat-y, var(--hueco) right top / var(--borde) 40px repeat-y, repeating-linear-gradient(#f3f7f1 0 40px, #cfe6d3 40px 80px); }` },
  { nombre: 'Un color por década', idea: 'La entrada sigue azul y, al bajar, cada década tiene su propio color intenso.',
    css: `${porHoja(['#0e5a45', '#8f1d2c', '#0b5563', '#5a2a86', '#a0380f', '#365a1c', '#1f2a9c'])} .hoja { border-top: 0; } .pie { background: #0b0f3a; }` },
  { nombre: 'Montón de sobres', idea: 'Cada década es un sobre abierto, de un papel distinto: kraft, manila, rosa, gris…',
    css: `${claro('#dfe5ec')} ${porHoja(['#d3aa76', '#f1d485', '#f0b9a9', '#b7d3c3', '#adc5ea', '#d9c6e6', '#f4f4f1'])} .hoja { border-top: 0; padding-top: 130px; background-image: ${solapa}; background-size: 100% 110px; background-repeat: no-repeat; }` },
  { nombre: 'Mesa de corte', idea: 'Los sellos sobre la plancha verde cuadriculada de quien los recorta y ordena.',
    css: `--fondo: #17614f; body { background: linear-gradient(rgb(255 255 255 / .3) 2px, transparent 2px) 0 0 / 150px 150px, linear-gradient(90deg, rgb(255 255 255 / .3) 2px, transparent 2px) 0 0 / 150px 150px, linear-gradient(rgb(255 255 255 / .11) 1px, transparent 1px) 0 0 / 30px 30px, linear-gradient(90deg, rgb(255 255 255 / .11) 1px, transparent 1px) 0 0 / 30px 30px, #17614f; }` },
  { nombre: 'La vuelta al mundo', idea: 'Sale del título: un globo terráqueo con las rutas de las cartas, sobre un verde agua.',
    css: `${claro('#b5ddd6')} .intro { background: ${globo} calc(50vw + 10px) center / auto 118vh no-repeat; margin-top: calc(var(--menu) * -1); padding-top: var(--menu); min-height: 100vh; } .hoja:nth-of-type(even) { background: ${globo} left -34vh bottom -30vh / auto 100vh no-repeat #a5d3cb; } @media (max-width: 860px) { .intro { background-size: 150vw auto; background-position: center top 330px; } }` },
  { nombre: 'Azul con matasellos', idea: 'Conserva el azul, pero lo rompe con matasellos grandes y sus ondas por toda la página.',
    css: `body { background: ${matasellos} center top / 1000px 620px #1f2a9c; }` },
];

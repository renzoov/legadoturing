// Tanda 4. f = fondo, x = texto sobre el fondo, p = papel del sello, t = tinta, m = matasellos, a = acento del logo, s = 13 colores, uno por tema
export interface Paleta { nombre: string; idea: string; f: string; x: string; p: string; t: string; m: string; a: string; s: string[] }
/** 13 tonos repartidos por el círculo de color, alternando dos luminosidades para que los vecinos se distingan */
const rueda = (l1: number, l2: number, c: number, h0 = 30) => Array.from({ length: 13 }, (_, i) => `oklch(${i % 2 ? l2 : l1} ${c} ${Math.round(h0 + (i * 5 % 13) * 27.7) % 360})`);
const duo = (h1: number, h2: number, c: number) => Array.from({ length: 13 }, (_, i) => `oklch(${(0.7 + (i % 5) * 0.055).toFixed(3)} ${(c - (i % 5) * 0.022).toFixed(3)} ${i % 2 ? h2 : h1})`);
export const PALETAS: Paleta[] = [
  { nombre: 'Azul postal', idea: 'La provisional: azul intenso con sellos de colores vivos.', f: '#1f2a9c', x: '#ffffff', p: '#ffffff', t: '#1a1f5e', m: '#0b0f3a', a: '#ff6b4a', s: ['#ff6b4a', '#ffc53d', '#3ecf8e', '#58b6ff', '#ff8fc0', '#b69cff', '#f2f0e6', '#8fd6d0', '#ff9d5c', '#d6e264', '#f08a8a', '#8fb0ff', '#ffe3b0'] },
  { nombre: 'Rojo buzón', idea: 'El rojo de los buzones, con sellos claros que resaltan encima.', f: '#bf2319', x: '#ffffff', p: '#ffffff', t: '#3a0d0a', m: '#3a0d0a', a: '#ffc53d', s: rueda(0.86, 0.79, 0.1, 85) },
  { nombre: 'Verde correos', idea: 'Verde profundo y sereno, con sellos cálidos.', f: '#0e5a45', x: '#ffffff', p: '#fffdf5', t: '#0b2f26', m: '#062019', a: '#ffb545', s: rueda(0.84, 0.75, 0.12, 60) },
  { nombre: 'Noche', idea: 'Casi negro: los sellos brillan como pantallas encendidas.', f: '#13151d', x: '#f4f5fa', p: '#ffffff', t: '#13151d', m: '#ff5a4f', a: '#ff6b4a', s: rueda(0.83, 0.74, 0.16, 30) },
  { nombre: 'Correo aéreo', idea: 'Solo rojo, azul y blanco, como los sobres por avión.', f: '#dde5ee', x: '#12284c', p: '#ffffff', t: '#12284c', m: '#c4222f', a: '#ff6a60', s: duo(24, 252, 0.15) },
  { nombre: 'Amarillo', idea: 'Muy luminosa y directa. Imposible no verla.', f: '#ffcb1f', x: '#1c1a14', p: '#ffffff', t: '#1c1a14', m: '#1c1a14', a: '#ff6b4a', s: rueda(0.8, 0.72, 0.14, 0) },
  { nombre: 'Rosa', idea: 'Alegre y poco vista en webs de tecnología.', f: '#ffb3cd', x: '#40102f', p: '#ffffff', t: '#40102f', m: '#8c1550', a: '#ff5f7e', s: rueda(0.87, 0.77, 0.12, 45) },
  { nombre: 'Álbum antiguo', idea: 'Cartón y tintas apagadas, como una colección heredada.', f: '#cdb88e', x: '#2f2314', p: '#f8f0dc', t: '#2f2314', m: '#6b2418', a: '#d98a5b', s: rueda(0.76, 0.69, 0.075, 40) },
  { nombre: 'Turquesa', idea: 'Fresca y clara, con mucho contraste en los textos.', f: '#86dccb', x: '#0a3437', p: '#ffffff', t: '#0a3437', m: '#0a3437', a: '#ff7d5c', s: rueda(0.86, 0.77, 0.13, 20) },
  { nombre: 'Violeta', idea: 'Violeta profundo con sellos ácidos, de aire digital.', f: '#46248c', x: '#ffffff', p: '#ffffff', t: '#26104f', m: '#160733', a: '#c9f24d', s: rueda(0.89, 0.78, 0.15, 115) },
];

// La tela de 5 × 5 datos más un cuadro de control por fila y por columna: siempre hay un número par de cuadros oscuros.
export const LADO = 6;
const DATOS = ['10110', '01101', '11000', '00111', '10010'].map((f) => [...f].map(Number));
const impar = (xs: number[]) => xs.reduce((a, b) => a ^ b, 0);
const filas = DATOS.map((f) => [...f, impar(f)]);
export const TELA = [...filas, Array.from({ length: LADO }, (_, c) => impar(filas.map((f) => f[c])))];

/** Filas y columnas que no cuadran */
export const revisar = (t: number[][]) => ({ f: t.flatMap((x, i) => (impar(x) ? [i] : [])), c: t[0].flatMap((_, j) => (impar(t.map((x) => x[j])) ? [j] : [])) });

// Los tres grupos que se pisan: 4 datos y 3 vigilantes. Cada pieza dice en qué grupos está.
export const PIEZAS = [
  { g: [0, 1, 2], v: 1, x: 300, y: 262 }, { g: [0, 1], v: 0, x: 300, y: 150 }, { g: [0, 2], v: 1, x: 196, y: 318 }, { g: [1, 2], v: 1, x: 404, y: 318 },
  { g: [0], v: 0, x: 145, y: 165 }, { g: [1], v: 0, x: 455, y: 165 }, { g: [2], v: 1, x: 300, y: 432 },
];
export const GRUPOS = [{ n: 'rojo', x: 218, y: 212 }, { n: 'verde', x: 382, y: 212 }, { n: 'azul', x: 300, y: 354 }];

// Tarjetas perforadas (código Hollerith), los tipos de C y dos máquinas
const F = ['12', '11', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
export const FILAS = F;
/** Filas agujereadas para una letra */
export function agujeros(l: string): string[] { const c = l.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); if (/\d/.test(c)) return [c]; const i = c.charCodeAt(0) - 65; if (i < 0 || i > 25) return []; return i < 9 ? ['12', String(i + 1)] : i < 18 ? ['11', String(i - 8)] : ['0', String(i - 16)]; }
export const lee = (n: number) => ({ letra: n > 32 && n < 127 ? `la letra o el signo «${String.fromCharCode(n)}»` : n === 32 ? 'un espacio' : 'nada que se pueda ver', numero: `el número ${n}` });
export const LINEAS = [['a = a + b;', 'Suma b a lo que hay en a', 'add r3,r2', 'add w0, w0, w1'], ['a = b;', 'Copia b en a', 'mov r3,r2', 'mov w0, w1'], ['a = a - b;', 'Resta b a lo que hay en a', 'sub r3,r2', 'sub w0, w0, w1'], ['a = 0;', 'Pon a en cero', 'clr r2', 'mov w0, wzr']];
export const dia = (h: number): [string, string] => { h %= 24; return h < 4 ? ['En el sótano, programando', '#0c1430'] : h < 12.5 ? ['Durmiendo en el ático', h < 7 ? '#2a3568' : '#8fb7d8'] : h < 13.25 ? ['¡Corre, que cierra la cafetería!', '#f2b73a'] : h < 21 ? ['Trabajando en Bell', h < 18 ? '#a9cfe6' : '#d9775c'] : h < 22 ? ['Cenando lo que dejó su madre', '#46417a'] : ['En el sótano, programando', '#141d44']; };

// La clave de luz de Bennett y Brassard (BB84), con o sin espía, y la libreta de un solo uso.
const m = () => (Math.random() < .5 ? 0 : 1);
export interface Envio { a: number; va: number; b: number; vb: number; e: number; vale: boolean; mal: boolean } // filtros de Alice, Bob y el espía: 0 recto, 1 diagonal
export const envia = (espia: boolean): Envio => { const a = m(), va = m(), e = espia ? m() : -1; let est = a, val = va; if (espia) { val = e === est ? val : m(); est = e; } const b = m(), vb = b === est ? val : m(); return { a, va, b, vb, e, vale: a === b, mal: a === b && va !== vb }; };
export const ABC = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ 0123456789'; export const limpia = (t: string) => t.toUpperCase().replace(/Ñ/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'Ñ').replace(/[^A-ZÑ 0-9]/g, '');
export const llave = (n: number) => Array.from({ length: n }, () => ABC[Math.floor(Math.random() * ABC.length)]).join('');
export const cierra = (t: string, k: string, s = 1) => [...t].map((c, i) => ABC[(ABC.indexOf(c) + s * ABC.indexOf(k[i]) + ABC.length) % ABC.length]).join('');

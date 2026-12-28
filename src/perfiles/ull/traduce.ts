// Un compilador de bolsillo: separa las palabras, dibuja el árbol, quita lo que sobra y escribe las órdenes.
export interface Rama { v: string; a?: Rama; b?: Rama }
export const OPS: Record<string, string> = { '+': 'SUMA', '-': 'RESTA', '*': 'MULTIPLICA', '/': 'DIVIDE' };
export function palabras(s: string) { const p: string[] = [], r = /\s*(?:(\d+(?:[.,]\d+)?)|([\p{L}_][\p{L}\d_]*)|([-+*/()×÷xX]))/uy; let i = 0; while (i < s.length) { if (!s.slice(i).trim()) break; r.lastIndex = i; const m = r.exec(s); if (!m) throw `Se atraganta con «${s.slice(i).trim()[0]}».`; p.push((m[1]?.replace(',', '.') ?? m[2] ?? m[3]).replace('×', '*').replace('÷', '/')); i = r.lastIndex; } return p; }
export function arbol(p: string[]): Rama {
  let i = 0; const hoja = (): Rama => { const t = p[i++]; if (t === undefined) throw 'Se queda con hambre: falta algo al final.'; if (t === '(') { const r = suma(); if (p[i++] !== ')') throw 'Falta cerrar un paréntesis.'; return r; } if (t in OPS || t === ')') throw `No esperaba un «${t}» ahí.`; return { v: t }; };
  const cadena = (ops: string, sub: () => Rama) => () => { let r = sub(); while (p[i] !== undefined && ops.includes(p[i])) { const v = p[i++]; r = { v, a: r, b: sub() }; } return r; }, suma: () => Rama = cadena('+-', cadena('*/', hoja)), r = suma(); if (i < p.length) throw `Después de «${p[i - 1]}» no esperaba «${p[i]}».`; return r;
}
const num = (r: Rama) => !r.a && /^\d/.test(r.v);
// Lo que se puede calcular ya no se deja para luego
export function pliega(r: Rama): { r: Rama; n: number } { if (!r.a || !r.b) return { r, n: 0 }; const a = pliega(r.a), b = pliega(r.b), n = a.n + b.n; if (num(a.r) && num(b.r)) { const x = +a.r.v, y = +b.r.v; if (r.v === '/' && !y) throw 'No se puede dividir entre cero.'; const z = r.v === '+' ? x + y : r.v === '-' ? x - y : r.v === '*' ? x * y : x / y; if (z >= 0) return { r: { v: String(+z.toFixed(4)) }, n: n + 1 }; } return { r: { v: r.v, a: a.r, b: b.r }, n }; }
export function ordenes(r: Rama, caja = 0): string[] { const C = 'ABCDEFGH'; if (!r.a || !r.b) return [`TRAE ${r.v} A LA CAJA ${C[caja]}`]; if (!r.b.a) return [...ordenes(r.a, caja), `${OPS[r.v]} ${r.b.v} EN ${C[caja]}`]; return [...ordenes(r.a, caja), ...ordenes(r.b, caja + 1), `${OPS[r.v]} ${C[caja + 1]} EN ${C[caja]}`]; }

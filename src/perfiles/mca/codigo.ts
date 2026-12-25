export type Nodo = number | string | Nodo[];
const OPS: Record<string, (a: number, b: number) => number> = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b };
export const cifra = (n: number) => String(+n.toFixed(6)).replace('.', ',').replace('-', '−');

/** Lee una expresión de Lisp. Si algo no encaja, devuelve un aviso en vez del árbol */
export function lee(texto: string): { arbol?: Nodo[]; error?: string } {
  const abre = (texto.match(/\(/g) || []).length, cierra = (texto.match(/\)/g) || []).length;
  if (!abre) return { error: 'En Lisp todo empieza con un paréntesis.' };
  if (abre !== cierra) { const d = Math.abs(abre - cierra); return { error: `${abre > cierra ? 'Falta' : 'Sobra'}${d > 1 ? 'n' : ''} ${d} paréntesis.` }; }
  const t = texto.replace(/−/g, '-').replace(/×/g, '*').replace(/([()])/g, ' $1 ').trim().split(/\s+/); let i = 0, mal = '';
  const uno = (): Nodo => {
    const x = t[i++];
    if (x === '(') { const l: Nodo[] = []; while (i < t.length && t[i] !== ')') l.push(uno()); i++; if (typeof l[0] !== 'string') mal ||= 'Después de cada paréntesis va el signo: +, −, * o /.'; else if (l.length < 3) mal ||= 'Cada paréntesis necesita al menos dos números.'; return l; }
    if (x in OPS) return x;
    const n = Number(x.replace(',', '.')); if (Number.isNaN(n)) mal ||= `No entiendo «${x.slice(0, 12)}».`; return n;
  };
  const r = uno(); if (!mal && i < t.length) mal = 'Todo tiene que ir dentro del primer paréntesis.';
  if (!mal && JSON.stringify(r).match(/,"[-+*/]"/)) mal = 'El signo va siempre el primero.';
  return mal ? { error: mal } : { arbol: r as Nodo[] };
}
/** El camino hasta el paréntesis más profundo que ya solo tiene números */
export function hondo(n: Nodo, c: number[] = []): number[] | null {
  if (!Array.isArray(n)) return null;
  let mejor: number[] | null = null; n.forEach((h, i) => { const r = hondo(h, [...c, i]); if (r && (!mejor || r.length > mejor.length)) mejor = r; });
  return mejor ?? c;
}
export const vale = (l: Nodo[]) => (l.slice(1) as number[]).reduce((a, b) => OPS[l[0] as string](a, b));
export const cambia = (n: Nodo, c: number[], v: number): Nodo => (c.length ? (n as Nodo[]).map((h, i) => (i === c[0] ? cambia(h, c.slice(1), v) : h)) : v);

/** La tercera partida del encuentro de 1966-67: blancas, Moscú; negras, Stanford */
const PARTIDA = 'e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5 Nxe5 d4 Bd6 dxe5 Bxe5 f4 Bxc3+ bxc3 Nf6 e5 Ne4 Qd3 Nc5 Qd5 Ne6 f5 Ng5 h4 f6 hxg5 fxg5 Rxh7 Rf8 Rxg7 c6 Qd6 Rxf5 Rg8+ Rf8 Qxf8#'.split(' ');
const NOMBRE: Record<string, string> = { P: 'el peón', N: 'el caballo', B: 'el alfil', R: 'la torre', Q: 'la dama', K: 'el rey' };
export interface Cuadro { t: string; de: number; a: number; dice: string }
export function partida(): Cuadro[] {
  const b = [...'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR'], r: Cuadro[] = [{ t: b.join(''), de: -1, a: -1, dice: 'Blancas, Moscú. Negras, Stanford.' }];
  const libre = (d: number, a: number) => { const p = [Math.sign((a >> 3) - (d >> 3)), Math.sign((a & 7) - (d & 7))]; for (let f = (d >> 3) + p[0], c = (d & 7) + p[1]; f * 8 + c !== a; f += p[0], c += p[1]) if (b[f * 8 + c] !== '.') return false; return true; };
  const llega = (p: string, d: number, a: number, come: boolean, blanca: boolean) => {
    const df = (a >> 3) - (d >> 3), dc = (a & 7) - (d & 7), F = Math.abs(df), C = Math.abs(dc), s = blanca ? -1 : 1;
    if (p === 'P') return come ? df === s && C === 1 : dc === 0 && (df === s || (df === 2 * s && (d >> 3) === (blanca ? 6 : 1) && b[d + 8 * s] === '.'));
    if (p === 'N') return F * C === 2; if (p === 'K') return F <= 1 && C <= 1;
    return ((p !== 'R' && F === C) || (p !== 'B' && (!F || !C))) && libre(d, a);
  };
  PARTIDA.forEach((m, k) => {
    const blanca = k % 2 === 0, x = m.match(/^([NBRQK])?([a-h])?(x)?([a-h])([1-8])/)!, p = x[1] || 'P', a = (8 - Number(x[5])) * 8 + 'abcdefgh'.indexOf(x[4]), mia = blanca ? p : p.toLowerCase();
    const d = b.flatMap((q, i) => (q === mia && (!x[2] || 'abcdefgh'[i & 7] === x[2]) && llega(p, i, a, !!x[3], blanca) ? [i] : []));
    if (d.length !== 1) throw new Error(`Jugada ${k + 1} (${m}): ${d.length} piezas posibles`);
    b[a] = b[d[0]]; b[d[0]] = '.';
    r.push({ t: b.join(''), de: d[0], a, dice: `${blanca ? 'Moscú' : 'Stanford'}: ${NOMBRE[p]} ${x[3] ? 'come en' : 'va a'} ${x[4]}${x[5]}${m.endsWith('#') ? '. Jaque mate.' : m.endsWith('+') ? '. Jaque.' : '.'}` });
  });
  return r;
}

// El juego de las piedras, los grupos, la estantería y el árbol que se ordena solo
/** Piedras que quita Bob: deja siempre 4k+1. Pierde quien quita la última */
export const bob = (n: number) => { const r = (n - 1) % 4; return r === 0 ? 1 : r; };
export class Grupos { p: number[]; constructor(n: number) { this.p = Array.from({ length: n }, (_, i) => i); } jefe(x: number): number { return this.p[x] === x ? x : (this.p[x] = this.jefe(this.p[x])); } une(a: number, b: number) { a = this.jefe(a); b = this.jefe(b); if (a === b) return false; const t = (j: number) => this.p.filter((_, i) => this.jefe(i) === j).length; if (t(a) < t(b)) [a, b] = [b, a]; this.p[b] = a; return true; } get n() { return new Set(this.p.map((_, i) => this.jefe(i))).size; } }

export type Nodo = { k: number; i: Nodo | null; d: Nodo | null; p: Nodo | null };
export type Foto = Record<number, { y: number; p: number }>;
/** Una cadena: el peor árbol posible */
export function cadena(n: number): Nodo { let r: Nodo | null = null; for (let k = 1; k <= n; k++) { const x: Nodo = { k, i: r, d: null, p: null }; if (r) r.p = x; r = x; } return r!; }
export function foto(r: Nodo): Foto { const f: Foto = {}; const v = (x: Nodo | null, y: number) => { if (!x) return; f[x.k] = { y, p: x.p ? x.p.k : 0 }; v(x.i, y + 1); v(x.d, y + 1); }; v(r, 0); return f; }
export function busca(r: Nodo, k: number): Nodo { let x = r; while (x.k !== k) x = (k < x.k ? x.i : x.d)!; return x; }
function gira(x: Nodo) { const p = x.p!, g = p.p; if (p.i === x) { p.i = x.d; if (x.d) x.d.p = p; x.d = p; } else { p.d = x.i; if (x.i) x.i.p = p; x.i = p; } p.p = x; x.p = g; if (g) { if (g.i === p) g.i = x; else g.d = x; } }
/** Sube x hasta la raíz de dos en dos giros; llama a ver tras cada paso */
export function sube(x: Nodo, ver: (r: Nodo) => void): Nodo { const raiz = () => { let r = x; while (r.p) r = r.p; return r; }; while (x.p) { const p = x.p, g = p.p; if (!g) gira(x); else if ((g.i === p) === (p.i === x)) { gira(p); gira(x); } else { gira(x); gira(x); } ver(raiz()); } return x; }

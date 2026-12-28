// El método de Aho y Corasick (1975): todas las palabras en un solo mapa de letras y el texto leído una sola vez.
export interface Nodo { letra: string; ir: Map<string, number>; salto: number; fin: string[]; hondo: number }
export const llano = (s: string) => [...s].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');
export function mapa(palabras: string[]) {
  const N: Nodo[] = [{ letra: '', ir: new Map(), salto: 0, fin: [], hondo: 0 }];
  for (const p of palabras) { let k = 0; for (const c of llano(p)) { let s = N[k].ir.get(c); if (s === undefined) { s = N.length; N.push({ letra: c, ir: new Map(), salto: 0, fin: [], hondo: N[k].hondo + 1 }); N[k].ir.set(c, s); } k = s; } if (k) N[k].fin.push(p); }
  // Los saltos: a dónde seguir cuando la letra que llega no encaja
  const cola = [...N[0].ir.values()]; for (const k of cola) for (const [c, s] of N[k].ir) { cola.push(s); let f = N[k].salto; while (f && !N[f].ir.has(c)) f = N[f].salto; N[s].salto = N[f].ir.get(c) ?? 0; N[s].fin.push(...N[N[s].salto].fin); }
  return N;
}
export function paso(N: Nodo[], k: number, c: string) { const saltos: number[] = []; while (k && !N[k].ir.has(c)) { k = N[k].salto; saltos.push(k); } return { k: N[k].ir.get(c) ?? 0, saltos }; }

import M from './mapa.json';
export const mapa = M as unknown as { W: number; H: number; tierra: string; otros: string; agua: string; rios: string; ciudades: [string, number, number][]; vias: [number, number, number, string][] };

export interface Paso { ciudad: number; km: number; via: number }
/** El algoritmo de Dijkstra: fija siempre la ciudad más cercana de las que faltan, y para al tocar el destino */
export function camino(de: number, a: number): { pasos: Paso[]; ruta: number[]; vias: number[]; km: number } {
  const n = mapa.ciudades.length, km = Array<number>(n).fill(Infinity), via = Array<number>(n).fill(-1), fija = Array<boolean>(n).fill(false), pasos: Paso[] = []; km[de] = 0;
  while (!fija[a]) {
    let u = -1; for (let i = 0; i < n; i++) if (!fija[i] && km[i] < Infinity && (u < 0 || km[i] < km[u])) u = i;
    if (u < 0) break;
    fija[u] = true; pasos.push({ ciudad: u, km: km[u], via: via[u] });
    mapa.vias.forEach(([x, y, d], i) => { const v = x === u ? y : y === u ? x : -1; if (v >= 0 && !fija[v] && km[u] + d < km[v]) { km[v] = km[u] + d; via[v] = i; } });
  }
  const ruta = [a], vias: number[] = []; while (ruta[0] !== de) { const i = via[ruta[0]], [x, y] = mapa.vias[i]; vias.unshift(i); ruta.unshift(x === ruta[0] ? y : x); }
  return { pasos, ruta, vias, km: km[a] };
}

/** El mismo programa, con saltos y sin ellos. Cada paso es la línea que toca y lo que lleva escrito */
export const SALTOS = ['N = 0', 'GO TO 5', 'ESCRIBE N', 'SI N = 5, GO TO 8', 'N = N + 1', 'SI N = 3, GO TO 5', 'GO TO 3', 'FIN'];
export const ORDEN = ['PARA N, DE 1 A 5:', '   SI N NO ES 3:', '      ESCRIBE N', 'FIN'];
export const FLECHAS: [number, number][] = [[2, 5], [4, 8], [6, 5], [7, 3]];
export interface Cursor { l: number; sale: string; salta: boolean }
export function sigueSaltos(): Cursor[] {
  const r: Cursor[] = []; let l = 1, n = 0, sale = '', salta = false;
  while (r.length < 99) {
    if (l === 3) sale += ` ${n}`; r.push({ l, sale, salta }); if (l === 8) break;
    if (l === 5) n++; const va = l === 2 ? 5 : l === 4 && n === 5 ? 8 : l === 6 && n === 3 ? 5 : l === 7 ? 3 : 0; salta = !!va; l = va || l + 1;
  }
  return r;
}
export function sigueOrden(): Cursor[] {
  const r: Cursor[] = []; let sale = ''; for (let n = 1; n <= 5; n++) { r.push({ l: 1, sale, salta: false }, { l: 2, sale, salta: false }); if (n !== 3) { sale += ` ${n}`; r.push({ l: 3, sale, salta: false }); } }
  r.push({ l: 4, sale, salta: false }); return r;
}

/** El programa de los bisiestos, con su error, y la regla de verdad */
export const dice = (a: number) => a % 4 === 0;
export const es = (a: number) => (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0;

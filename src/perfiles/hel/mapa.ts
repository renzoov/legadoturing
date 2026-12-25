// Los diez trozos del mapa: bordes rotos que encajan entre sí. La semilla fija hace que salgan siempre iguales.
let z = 11; const az = () => ((z = (z * 16807) % 2147483647) / 2147483647 - 0.5);
const N = 5, M = 2, W = 180, H = 236, v = Array.from({ length: M + 1 }, (_, y) => Array.from({ length: N + 1 }, (_, x) => [x * W + (x % N ? az() * 60 : 0), y * H + (y % M ? az() * 60 : 0)]));
const bor = (a: number[], b: number[], liso: boolean) => liso ? [a] : [a, ...[1, 2, 3, 4, 5, 6, 7].map((k) => [a[0] + (b[0] - a[0]) * k / 8 + az() * 17, a[1] + (b[1] - a[1]) * k / 8 + az() * 17])];
const ho = v.map((f, y) => f.slice(0, -1).map((a, x) => bor(a, f[x + 1], y % M === 0))), ve = v.slice(0, -1).map((f, y) => f.map((a, x) => bor(a, v[y + 1][x], x % N === 0)));
export const TROZOS = Array.from({ length: 10 }, (_, i) => { const x = i % N, y = Math.floor(i / N), p = [...ho[y][x], ...ve[y][x + 1], v[y + 1][x + 1], ...ho[y + 1][x].slice(1).reverse(), v[y + 1][x], ...ve[y][x].slice(1).reverse()]; return { d: 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z', cx: x * W + 90, cy: y * H + 118 }; });

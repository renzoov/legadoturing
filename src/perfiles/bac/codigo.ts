// Las cuentas de Backus: tarjetas, la Luna por ondas, un traductor de fórmulas, reglas y mapas.
export const FILAS = ['12', '11', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
// Código de la perforadora IBM 026, juego de Fortran
export const COD: Record<string, string[]> = { '+': ['12'], '-': ['11'], '/': ['0', '1'], '=': ['3', '8'], '*': ['11', '4', '8'], '(': ['0', '4', '8'], ')': ['12', '4', '8'], ',': ['0', '3', '8'], '.': ['12', '3', '8'], ' ': [] };
[...'ABCDEFGHI'].forEach((l, k) => { COD[l] = ['12', String(k + 1)]; }); [...'JKLMNOPQR'].forEach((l, k) => { COD[l] = ['11', String(k + 1)]; }); [...'STUVWXYZ'].forEach((l, k) => { COD[l] = ['0', String(k + 2)]; }); [...'0123456789'].forEach((l) => { COD[l] = [l]; });
export const limpia = (t: string) => [...t.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')].map((l) => (l in COD ? l : ' ')).join('');

// Longitud de la Luna: grados que se aparta de su paso medio. Las 14 ondas más grandes (D, M, M', F).
const ONDAS = [[6.288774, 0, 0, 1, 0], [1.274027, 2, 0, -1, 0], [0.658314, 2, 0, 0, 0], [0.213618, 0, 0, 2, 0], [-0.185116, 0, 1, 0, 0], [-0.114332, 0, 0, 0, 2], [0.058793, 2, 0, -2, 0], [0.057066, 2, -1, -1, 0], [0.053322, 2, 0, 1, 0], [0.045758, 2, -1, 0, 0], [-0.040923, 0, 1, -1, 0], [-0.03472, 1, 0, 0, 0], [-0.030383, 0, 1, 1, 0], [0.015327, 2, 0, 0, -2]];
export const luna = (dia: number, n: number) => { const a = [297.85 + 12.19074912 * dia, 357.53 + 0.98560028 * dia, 134.96 + 13.06499295 * dia, 93.27 + 13.22935024 * dia].map((g) => g * Math.PI / 180); return ONDAS.slice(0, n).reduce((s, [c, ...k]) => s + c * Math.sin(k.reduce((t, x, i) => t + x * a[i], 0)), 0); };
// Peor error en un año, en anchos de luna llena (0,52 grados)
export const falla = (n: number) => { let m = 0; for (let d = 0; d < 365; d += 0.25) m = Math.max(m, Math.abs(luna(d, n) - luna(d, 14))); return m / 0.52; };

// Un traductor de fórmulas pequeño: de X = A + B * C a órdenes de una en una
export interface Orden { op: 'trae' | 'suma' | 'resta' | 'por' | 'entre' | 'guarda'; que: string }
type N = string | [string, N, N];
export const traduce = (f: string): Orden[] => { const t = f.toUpperCase().match(/[A-Z]+|\d+(?:\.\d+)?|[=+\-*/()]|\S/g) ?? []; let i = 0; const falta = (m: string): never => { throw new Error(m); };
  const dst = t[i++]; if (!dst || !/^[A-Z]+$/.test(dst)) falta('Empieza con un nombre, como X.'); if (t[i++] !== '=') falta('Después del nombre va un =.');
  const val = (): N => { const x = t[i++]; if (x === undefined) return falta('La fórmula se queda a medias.'); if (x === '(') { const e = sum(); if (t[i++] !== ')') falta('Falta cerrar un paréntesis.'); return e; } if (/^[A-Z\d]/.test(x)) return x; return falta(`Aquí no puede ir «${x}».`); }, mul = (): N => { let e = val(); while (t[i] === '*' || t[i] === '/') e = [t[i++], e, val()]; return e; }, sum = (): N => { let e = mul(); while (t[i] === '+' || t[i] === '-') e = [t[i++], e, mul()]; return e; };
  const e = sum(); if (i < t.length) falta(`No entiendo «${t[i]}».`); const o: Orden[] = []; let k = 0; const OP = { '+': 'suma', '-': 'resta', '*': 'por', '/': 'entre' } as const;
  // Deja el resultado de e en la mano. Si lo de la derecha también hay que calcularlo, se hace antes y se guarda aparte.
  const haz = (x: N): void => { if (typeof x === 'string') { o.push({ op: 'trae', que: x }); return; } let [s, a, b] = x; if (typeof a === 'string' && typeof b !== 'string' && (s === '+' || s === '*')) [a, b] = [b, a]; if (typeof b === 'string') { haz(a); o.push({ op: OP[s as '+'], que: b }); } else { haz(b); const c = `caja ${++k}`; o.push({ op: 'guarda', que: c }); haz(a); o.push({ op: OP[s as '+'], que: c }); } };
  haz(e); o.push({ op: 'guarda', que: dst! }); return o; };
export const ejecuta = (o: Orden[], v: Record<string, number>) => { const m: Record<string, number> = { ...v }; let h = 0; const p: number[] = []; for (const { op, que } of o) { const x = /^\d/.test(que) ? +que : m[que] ?? 0; if (op === 'trae') h = x; else if (op === 'suma') h += x; else if (op === 'resta') h -= x; else if (op === 'por') h *= x; else if (op === 'entre') h /= x; else m[que] = h; p.push(h); } return p; };

// Reglas: cada nombre se cambia por una de sus opciones hasta que solo quedan palabras
export const REGLAS: Record<string, string[]> = { frase: ['quién hace qué', 'quién hace qué porque frase'], quién: ['el gato', 'mi abuela', 'un robot'], hace: ['esconde', 'pinta', 'persigue'], qué: ['un paraguas', 'la Luna', 'tres sillas'] };
export const nombres = Object.keys(REGLAS);

// Mapa: qué regiones se tocan
export const choques = (c: number[], v: [number, number][]) => v.filter(([a, b]) => c[a] >= 0 && c[a] === c[b]);
export const pinta = (n: number, v: [number, number][], k: number): number[] | null => { const c = Array(n).fill(-1), va = (i: number): boolean => { if (i === n) return true; for (let x = 0; x < k; x++) if (!v.some(([a, b]) => (a === i && c[b] === x) || (b === i && c[a] === x))) { c[i] = x; if (va(i + 1)) return true; } c[i] = -1; return false; }; return va(0) ? c : null; };
// Un mapa de casillas: 13 regiones que crecen al azar, elegido para que con tres colores no baste
export const MW = 16, MH = 10;
export const mapa = (sem: number) => { let s = sem; const az = () => (s = (s * 48271) % 2147483647) / 2147483647; for (;;) { const t = Array(MW * MH).fill(-1), n = 13; for (let i = 0; i < n;) { const p = Math.floor(az() * t.length); if (t[p] < 0) t[p] = i++; } const lados = (p: number) => [p % MW ? p - 1 : -1, p % MW < MW - 1 ? p + 1 : -1, p - MW, p + MW].filter((q) => q >= 0 && q < t.length); while (t.includes(-1)) { const p = Math.floor(az() * t.length); if (t[p] < 0) continue; const l = lados(p).filter((q) => t[q] < 0); if (l.length) t[l[Math.floor(az() * l.length)]] = t[p]; }
  const par = new Set<string>(); t.forEach((a, p) => lados(p).forEach((q) => { if (a < t[q]) par.add(`${a},${t[q]}`); })); const v = [...par].map((x) => x.split(',').map(Number) as [number, number]); if (Array.from({ length: n }, (_, i) => t.filter((x) => x === i).length).every((x) => x > 5) && !pinta(n, v, 3)) return { t, v, n }; } };

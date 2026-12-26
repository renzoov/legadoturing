// Las cuentas de Rabin: Euclides, la máquina de varios caminos, la contraseña y los primos con dado.
export const factores = (n: number) => { const f: number[] = []; for (let d = 2; d * d <= n; d++) while (n % d === 0) { f.push(d); n /= d; } if (n > 1) f.push(n); return f; };

// ¿Era una A la tercera letra por el final? Casillas 0..3; la 0 espera y adivina
export const paso = (s: number[], c: string) => { const r = new Set<number>(); for (const q of s) { if (q === 0) { r.add(0); if (c === 'A') r.add(1); } else if (q < 3) r.add(q + 1); } return [...r].sort(); };
export const recorre = (t: string) => [...t].reduce(paso, [0]);

// Cuadrado del medio, con cuatro cifras
export const medio = (n: number) => String(n * n).padStart(8, '0').slice(2, 6);

// Miller-Rabin
const pot = (b: bigint, e: bigint, m: bigint) => { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; } return r; };
export const azar = (max: bigint) => { const n = Math.ceil(max.toString(16).length / 2) + 4, b = crypto.getRandomValues(new Uint8Array(n)); let r = 0n; for (const x of b) r = (r << 8n) | BigInt(x); return r % max; };
// true: puede ser primo; false: seguro que no
export const pregunta = (n: bigint, a: bigint) => { if (n < 4n) return n > 1n; if (n % 2n === 0n) return false; let d = n - 1n, s = 0; while (!(d & 1n)) { d >>= 1n; s++; } let x = pot(a, d, n); if (x === 1n || x === n - 1n) return true; for (let i = 1; i < s; i++) { x = (x * x) % n; if (x === n - 1n) return true; } return false; };
export const testigo = (n: bigint) => 2n + azar(n - 3n);
export const primoDe = (cifras: number) => { const b = 10n ** BigInt(cifras - 1); for (;;) { const n = (b + azar(9n * b)) | 1n; if ([3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n].some((p) => n % p === 0n)) continue; let ok = true; for (let i = 0; i < 20 && ok; i++) ok = pregunta(n, testigo(n)); if (ok) return n; } };

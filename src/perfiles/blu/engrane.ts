// Dibuja una rueda dentada de n dientes y módulo m, centrada en 0,0
export const engrane = (n: number, m: number) => { const r = (n * m) / 2, p = (R: number, a: number) => `${(R * Math.cos(a)).toFixed(1)} ${(R * Math.sin(a)).toFixed(1)}`, u = (2 * Math.PI) / n; return 'M' + Array.from({ length: n }, (_, k) => { const a = k * u; return [p(r - m * 0.62, a - u * 0.3), p(r + m * 0.5, a - u * 0.15), p(r + m * 0.5, a + u * 0.15), p(r - m * 0.62, a + u * 0.3)].join('L'); }).join('L') + 'Z'; };
// Giro inicial de una rueda b para que sus dientes entren en los huecos de a, que está a t grados
export const fase = (na: number, nb: number, t: number) => { const pa = 360 / na, pb = 360 / nb; return t + 180 - pb * (0.5 - (t % pa) / pa); };

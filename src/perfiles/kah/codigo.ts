// La pantalla de siete palitos y las cuentas de verdad: redondeo, teléfono y calderilla
const S: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', E: 'afged', r: 'eg', o: 'cdeg', n: 'ceg', A: 'abcefg', N: 'abcef', I: 'ef', F: 'aefg', '=': 'gd', ' ': '' };
const D: Record<string, string> = { a: '10,4 50,4 42,12 18,12', b: '52,6 52,48 44,43 44,14', c: '52,52 52,94 44,86 44,57', d: '10,96 50,96 42,88 18,88', e: '8,52 8,94 16,86 16,57', f: '8,6 8,48 16,43 16,14', g: '12,50 18,46 42,46 48,50 42,54 18,54' };
/** Escribe un número con palitos de pantalla antigua. Los puntos y las comas van pegados a su cifra */
export function palitos(t: string) {
  let h = ''; for (let i = 0; i < t.length; i++) { const c = t[i]; if (c === ',' || c === '.') { h += `<svg viewBox="0 0 16 110" class="pu"><path d="${c === ',' ? 'M4 88H13V96L7 108H3L6 97H4Z' : 'M4 88H13V97H4Z'}"/></svg>`; continue; } const s = S[c] ?? ''; h += `<svg viewBox="0 0 60 110">${Object.entries(D).map(([k, p]) => `<polygon class="${s.includes(k) ? 'on' : ''}" points="${p}"/>`).join('')}</svg>`; } return h;
}
/** Redondea a n cifras; con corta, tira las que sobran */
export const cifras = (x: number, n: number, corta = false) => { if (!x) return 0; const k = 10 ** (n - 1 - Math.floor(Math.log10(Math.abs(x)))); return (corta ? Math.floor(x * k + 1e-4) : Math.round(x * k)) / k; };
/** Pulsa logaritmo y exponencial, que deberían anularse */
export const idaVuelta = (x: number, n: number, corta: boolean) => cifras(Math.exp(cifras(Math.log(x), n, corta)), n, corta);
/** Echa céntimos a un millón con números de 32 bits: a lo bruto y con la suma de Kahan */
export function calderilla() {
  const f = Math.fround, c = f(0.01); let b = f(1e6), s = f(1e6), r = f(0);
  return { echa: (n: number) => { for (let i = 0; i < n; i++) { b = f(b + c); const y = f(c - r), t = f(s + y); r = f(f(t - s) - y); s = t; } return [b, s]; }, cero: () => { b = s = f(1e6); r = 0; } };
}

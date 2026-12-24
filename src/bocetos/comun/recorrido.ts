import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Fija `el` y convierte el desplazamiento en una posición de 0 a n-1. Devuelve ir(i) para botones y teclado. */
export function recorrido(el: Element, n: number, paso: number, alMover: (p: number) => void) {
  const o = { p: 0 };
  const t = gsap.to(o, {
    p: n - 1, ease: 'none', onUpdate: () => alMover(o.p),
    scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${(n - 1) * paso}`, pin: true, scrub: quieto ? true : 0.4 },
  });
  alMover(0);
  const st = t.scrollTrigger!;
  const ir = (i: number) => scrollTo({ top: st.start + (Math.max(0, Math.min(n - 1, i)) / (n - 1)) * (st.end - st.start), behavior: quieto ? 'auto' : 'smooth' });
  let meta = 0;
  const mover = (d: number) => { meta = Math.max(0, Math.min(n - 1, Math.round(o.p) + d)); ir(meta); };
  document.querySelectorAll<HTMLElement>('[data-mover]').forEach((b) => b.addEventListener('click', () => mover(+b.dataset.mover!)));
  document.querySelectorAll<HTMLElement>('[data-ir]').forEach((b) => b.addEventListener('click', () => ir(+b.dataset.ir!)));
  addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1); });
  return ir;
}
export { gsap, ScrollTrigger };

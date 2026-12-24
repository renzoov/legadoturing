import { gsap, quieto } from './movimiento';

/** Al elegir una tarjeta, las demás se caen y se abre el perfil. El navegador une la tarjeta con el retrato (view-transition-name: persona). */
export function pasoAlPerfil() {
  let saliendo: gsap.core.Tween | null = null, cosas: HTMLElement[] = [], elegida: HTMLElement | null = null;
  const poner = () => { saliendo?.kill(); saliendo = null; gsap.set(cosas, { clearProps: 'transform' }); if (elegida) elegida.style.viewTransitionName = ''; cosas = []; elegida = null; };
  addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('.tarjeta, .sello');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (quieto) return;
    e.preventDefault(); if (saliendo) return;
    elegida = a; a.style.viewTransitionName = 'persona';
    cosas = [...document.querySelectorAll<HTMLElement>('.hoja li, .hoja h2, .sobre > *, .intro > div:first-child, .casillero > *, .menu, .pie')].filter((x) => { const r = x.getBoundingClientRect(); return !x.contains(a) && r.bottom > 0 && r.top < innerHeight; });
    saliendo = gsap.to(cosas, { y: `+=${innerHeight * 1.25}`, rotation: () => gsap.utils.random(-70, 70), duration: 0.6, stagger: { amount: 0.18, from: 'random' }, ease: 'power2.in', onComplete: () => { location.href = a.href; } });
  });
  // Al volver con el botón del navegador, la portada sigue en memoria con todo caído
  addEventListener('pageshow', (e) => { if (e.persisted) poner(); });
}

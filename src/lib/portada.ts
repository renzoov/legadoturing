import { gsap, ScrollTrigger, quieto } from './movimiento';
import { filtros } from './filtros';
import { pasoAlPerfil } from './paso';

const lis = [...document.querySelectorAll<HTMLElement>('.hoja li')];
/** Deja todas las tarjetas puestas: la llegada al bajar solo ocurre antes del primer filtro */
let asentar = () => {};
if (!quieto) {
  gsap.timeline().from('.sobre .sello', { y: -260, rotation: () => gsap.utils.random(-50, 50), opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power3.out' }).from('.mata', { scale: 2.4, opacity: 0, duration: 0.25, ease: 'power4.in' });
  const pendientes = lis.filter((l) => l.getBoundingClientRect().top > innerHeight);
  gsap.set(pendientes, { opacity: 0, y: -40, rotation: () => gsap.utils.random(-14, 14) });
  const tandas = ScrollTrigger.batch(pendientes, { start: 'top 94%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, rotation: () => gsap.utils.random(-1.6, 1.6), duration: 0.45, stagger: 0.05, ease: 'power3.out' }) });
  asentar = () => { asentar = () => {}; tandas.forEach((t) => t.kill()); gsap.killTweensOf(lis); gsap.set(lis, { clearProps: 'all' }); };
  // Con el teclado se puede llegar a una tarjeta que aún no ha aparecido
  document.querySelector('#ganadores')!.addEventListener('focusin', (e) => { const l = (e.target as Element).closest('li'); if (l) gsap.set(l, { opacity: 1, y: 0 }); });
}
filtros(lis, () => asentar());
pasoAlPerfil();

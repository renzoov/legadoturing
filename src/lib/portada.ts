import { gsap, ScrollTrigger, quieto } from './movimiento';
import { pasoAlPerfil } from './paso';

const lis = [...document.querySelectorAll<HTMLElement>('.hoja li')];
// Al volver de un perfil todo está ya en su sitio: sin animación de entrada
if (!quieto && !('vuelve' in document.documentElement.dataset)) {
  gsap.timeline().from('.sobre .sello', { y: -260, rotation: () => gsap.utils.random(-50, 50), opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power3.out' }).from('.mata', { scale: 2.4, opacity: 0, duration: 0.25, ease: 'power4.in' });
  const pendientes = lis.filter((l) => l.getBoundingClientRect().top > innerHeight);
  gsap.set(pendientes, { opacity: 0, y: -40, rotation: () => gsap.utils.random(-14, 14) });
  // Si se salta de golpe al final entran muchas a la vez: el reparto nunca pasa de 0,4 s
  ScrollTrigger.batch(pendientes, { start: 'top 94%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, rotation: () => gsap.utils.random(-1.6, 1.6), duration: 0.45, stagger: Math.min(0.05, 0.4 / b.length), ease: 'power3.out' }) });
  // Con el teclado se puede llegar a una tarjeta que aún no ha aparecido
  document.querySelector('#ganadores')!.addEventListener('focusin', (e) => { const l = (e.target as Element).closest('li'); if (l) gsap.set(l, { opacity: 1, y: 0 }); });
}
pasoAlPerfil();

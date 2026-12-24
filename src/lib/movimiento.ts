import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
/** La persona pidió menos movimiento en su sistema */
export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
export { gsap, ScrollTrigger };

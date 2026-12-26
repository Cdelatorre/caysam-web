// Desplazamiento suave (Lenis) sincronizado con GSAP ScrollTrigger.
// Con «reducir movimiento» no hay desplazamiento suave ni secciones fijas: cada componente pinta su estado final.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
if (!reducido) {
  lenis = new Lenis({ lerp: 0.11, anchors: { offset: -96 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger, lenis };

// Apariciones al entrar en pantalla, y la entrada de la portada.
//   data-aparece="titulo"  las líneas suben desde una máscara, una detrás de otra
//   data-aparece="grupo"   los hijos suben y aparecen uno detrás de otro
//   data-aparece           el elemento sube y aparece
//   data-retraso="0.3"     retraso en segundos (sirve para coreografiar la entrada de la portada)
// Los hijos de .cabeza-seccion aparecen solos: el titular por líneas y el resto detrás.
// La portada marca [data-entrada]: entonces la cabecera también entra.
// Con «reducir movimiento» todo se ve desde el principio (global.css).
import { gsap, ScrollTrigger, reducido } from './movimiento';
import { revelada } from './transicion';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

declare global {
  interface Window {
    __apariciones?: boolean;
  }
}
window.__apariciones = true;

const ver = (el: Element) => el.classList.add('aparecido');

function titulo(el: HTMLElement, retraso: number) {
  const partido = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'aparece-linea' });
  ver(el);
  gsap.from(partido.lines, {
    yPercent: 115,
    duration: 1.15,
    ease: 'expo.out',
    stagger: 0.09,
    delay: retraso,
    // Al terminar se deshace la partición: el texto vuelve a ser uno y se adapta solo al ancho
    onComplete: () => partido.revert(),
  });
}

function sube(objetivos: Element | Element[], retraso: number, escalonado = 0) {
  gsap.fromTo(
    objetivos,
    { y: 28, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: 1,
      ease: 'power3.out',
      delay: retraso,
      stagger: escalonado,
      clearProps: 'transform,opacity,visibility',
    },
  );
}

function aparece(el: HTMLElement, extra = 0) {
  const retraso = Number(el.dataset.retraso ?? 0) + extra;
  const tipo = el.dataset.aparece;
  if (tipo === 'titulo') return titulo(el, retraso);
  if (tipo === 'grupo') {
    ver(el);
    return sube([...el.children], retraso, 0.08);
  }
  ver(el);
  sube(el, retraso);
}

function vigilar(el: HTMLElement, extra = 0) {
  // La entrada de la portada no espera al scroll: va coreografiada con data-retraso
  if (el.closest('[data-entrada]')) return aparece(el, extra);
  const r = el.getBoundingClientRect();
  // Ya pasado (la página se abrió más abajo): se enseña sin animar
  if (r.bottom < 0) return ver(el);
  ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => aparece(el, extra) });
}

function iniciar() {
  const todos = document.querySelectorAll<HTMLElement>('[data-aparece], .cabeza-seccion > *');
  if (reducido) return todos.forEach(ver);

  // En las cabezas de sección, el titular por líneas y lo demás detrás
  document.querySelectorAll<HTMLElement>('.cabeza-seccion').forEach((cabeza) => {
    [...cabeza.children].forEach((hijo, i) => {
      const el = hijo as HTMLElement;
      if (el.dataset.aparece === undefined) el.dataset.aparece = /^H[1-3]$/.test(el.tagName) ? 'titulo' : '';
      if (el.dataset.retraso === undefined && i > 0) el.dataset.retraso = String(0.12 + i * 0.08);
    });
  });
  document.querySelectorAll<HTMLElement>('[data-aparece]').forEach((el) => vigilar(el));

  // La portada puede retrasar la cabecera para que entre después de su propia coreografía (data-retraso-cabecera)
  const entrada = document.querySelector<HTMLElement>('[data-entrada]');
  const cabecera = document.querySelector<HTMLElement>('.cabecera');
  if (cabecera && entrada) {
    ver(cabecera);
    const delay = Number(entrada.dataset.retrasoCabecera ?? 0.55);
    gsap.from(cabecera, { autoAlpha: 0, y: -14, duration: 1, ease: 'power3.out', delay, clearProps: 'all' });
  }

  // Los disparadores de cada componente se crean en el orden en que se cargan sus scripts, no en el de la página:
  // se ordenan por posición y se recalculan, para que los que van debajo de la sección fija cuenten con su hueco
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

// Las líneas se calculan con la tipografía definitiva, pero sin esperar más de un segundo,
// y nada aparece mientras la transición de puntos tapa la página
Promise.all([Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1000))]), revelada]).then(iniciar);

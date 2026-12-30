// Transiciones entre páginas con la trama de puntos de la web.
// - Al pulsar un enlace interno, los puntos (color noche, que contrasta con el azul y con el blanco) crecen en ola
//   desde donde se ha pulsado hasta cubrir la pantalla, y entonces se navega.
// - La página nueva arranca cubierta (Base.astro pinta el noche antes del primer fotograma) y los puntos se encogen
//   desde el centro hasta descubrirla.
// - `revelada` se cumple cuando la página empieza a verse: las entradas (apariciones, anillos) la esperan.
// Con «reducir movimiento» la navegación es la normal. Si este script no arranca, Base.astro quita el noche a los 2,5 s.
import { reducido } from './movimiento';
import { rgb } from './color';

declare global {
  interface Window {
    __transicion?: boolean;
  }
}
window.__transicion = true;

const CLAVE = 'caysam-transicion';
const TAU = Math.PI * 2;
const CUBRE = 0.62;
const DESCUBRE = 0.85;

let resolver: () => void = () => {};
export const revelada = new Promise<void>((r) => (resolver = r));

interface Celda {
  x: number;
  y: number;
  azar: number;
}

/** Lienzo a pantalla completa con la trama al tresbolillo */
function crearLienzo() {
  const lienzo = document.createElement('canvas');
  lienzo.className = 'transicion';
  lienzo.setAttribute('aria-hidden', 'true');
  document.body.append(lienzo);
  const ctx = lienzo.getContext('2d')!;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  lienzo.width = Math.round(W * dpr);
  lienzo.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const celda = Math.max(34, Math.min(W, H) / 16);
  const alto = celda * 0.866;
  const celdas: Celda[] = [];
  let s = 7919;
  const azar = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let f = -1; f <= Math.ceil(H / alto) + 1; f++) {
    for (let c = -1; c <= Math.ceil(W / celda) + 1; c++) {
      celdas.push({ x: (c + (f % 2 ? 0.5 : 0)) * celda, y: f * alto, azar: azar() });
    }
  }
  return { lienzo, ctx, W, H, celdas, maximo: celda * 0.64, tinta: rgb(document.body, 'var(--noche)') };
}
type Lienzo = ReturnType<typeof crearLienzo>;

/** Pinta la trama: cada punto crece según lo lejos que está del origen (lleno = 1 cubre la pantalla) */
function pintar(l: Lienzo, u: number, ox: number, oy: number, creciendo: boolean) {
  const { ctx, W, H, celdas, maximo } = l;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = l.tinta;
  if (creciendo && u >= 1) {
    ctx.fillRect(0, 0, W, H);
    return;
  }
  const lejos = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) || 1;
  for (const c of celdas) {
    const d = (Math.hypot(c.x - ox, c.y - oy) / lejos) * 0.86 + c.azar * 0.14;
    let g = Math.min(1, Math.max(0, (u - d * 0.6) / 0.4));
    if (!creciendo) g = 1 - g;
    if (g <= 0) continue;
    ctx.beginPath();
    ctx.arc(c.x, c.y, maximo * (1 - (1 - g) ** 3), 0, TAU);
    ctx.fill();
  }
}

function animar(duracion: number, cada: (u: number) => void) {
  return new Promise<void>((fin) => {
    const t0 = performance.now();
    const paso = (ahora: number) => {
      const u = Math.min(1, (ahora - t0) / (duracion * 1000));
      cada(u);
      if (u < 1) requestAnimationFrame(paso);
      else fin();
    };
    requestAnimationFrame(paso);
  });
}

/** Descubre la página: la trama se encoge desde el centro y se quita */
async function descubrir(l: Lienzo) {
  l.lienzo.style.pointerEvents = 'none';
  let avisada = false;
  await animar(DESCUBRE, (u) => {
    pintar(l, u, l.W / 2, l.H * 0.45, false);
    if (!avisada && u > 0.3) {
      avisada = true;
      resolver();
    }
  });
  resolver();
  l.lienzo.remove();
}

let enCurso = false;
async function cubrirYNavegar(url: URL, ox: number, oy: number) {
  enCurso = true;
  precargar(url.href);
  const l = crearLienzo();
  await animar(CUBRE, (u) => pintar(l, u, ox, oy, true));
  try {
    sessionStorage.setItem(CLAVE, '1');
  } catch {
    /* sin almacenamiento: la página nueva simplemente no hace la entrada */
  }
  window.location.href = url.href;
}

const precargadas = new Set<string>();
function precargar(href: string) {
  if (precargadas.has(href)) return;
  precargadas.add(href);
  const enlace = document.createElement('link');
  enlace.rel = 'prefetch';
  enlace.href = href;
  document.head.append(enlace);
}

/** Enlace interno que merece transición: misma web, otra página, sin teclas modificadoras ni pestaña nueva */
function destino(e: MouseEvent): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || 'sinTransicion' in a.dataset)
    return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return null;
  if (url.pathname === location.pathname && url.search === location.search) return null;
  if (/\.[a-z0-9]{2,4}$/i.test(url.pathname)) return null;
  return url;
}

const raiz = document.documentElement;
if (reducido) {
  raiz.classList.remove('entrando');
  resolver();
} else {
  // Entrada: si la página viene de una transición, arranca cubierta y se descubre
  let venia = false;
  try {
    venia = sessionStorage.getItem(CLAVE) === '1';
    sessionStorage.removeItem(CLAVE);
  } catch {
    venia = false;
  }
  if (venia || raiz.classList.contains('entrando')) {
    const l = crearLienzo();
    pintar(l, 1, 0, 0, true);
    raiz.classList.remove('entrando');
    descubrir(l);
  } else {
    resolver();
  }

  document.addEventListener('click', (e) => {
    if (enCurso) return;
    const url = destino(e);
    if (!url) return;
    e.preventDefault();
    cubrirYNavegar(url, e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
  });
  // Precarga al pasar por encima, para que la página nueva esté lista cuando la trama termine de cubrir
  document.addEventListener('pointerover', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin && url.pathname !== location.pathname) precargar(url.href);
  });
  // Al volver con «atrás», el navegador puede restaurar la página tal y como se dejó (cubierta): se descubre
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    enCurso = false;
    document.querySelectorAll('canvas.transicion').forEach((c) => c.remove());
    const l = crearLienzo();
    pintar(l, 1, 0, 0, true);
    descubrir(l);
  });
}

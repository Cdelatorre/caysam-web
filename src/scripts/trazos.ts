// Curvas suaves para los dibujos de la web: pasan por los puntos que se les dan, sin esquinas.
export type Punto = [number, number];

const n = (v: number) => Math.round(v * 100) / 100;

/** Camino SVG que pasa por todos los puntos (Catmull-Rom convertido a Bézier). tension 0 = recto, 1 = curvo. */
export function curva(puntos: Punto[], tension = 1, cerrada = false): string {
  if (puntos.length < 2) return '';
  const u = puntos.length - 1;
  const p = cerrada ? [puntos[u], ...puntos, puntos[0], puntos[1]] : [puntos[0], ...puntos, puntos[u]];
  let d = `M${n(p[1][0])},${n(p[1][1])}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const c1: Punto = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2: Punto = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += ` C${n(c1[0])},${n(c1[1])} ${n(c2[0])},${n(c2[1])} ${n(p2[0])},${n(p2[1])}`;
  }
  return cerrada ? `${d} Z` : d;
}

/** Curva en S de un punto a otro: sale y llega en horizontal. */
export function ese(a: Punto, b: Punto, curvatura = 0.5): string {
  const dx = (b[0] - a[0]) * curvatura;
  return `M${n(a[0])},${n(a[1])} C${n(a[0] + dx)},${n(a[1])} ${n(b[0] - dx)},${n(b[1])} ${n(b[0])},${n(b[1])}`;
}

/** Puntos de una función muestreada entre x0 y x1. */
export function muestras(f: (x: number) => number, x0: number, x1: number, pasos = 24): Punto[] {
  return Array.from({ length: pasos + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / pasos;
    return [x, f(x)] as Punto;
  });
}

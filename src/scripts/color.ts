// Lee un color CSS ya resuelto (una variable del tema, por ejemplo) para pintarlo en un lienzo.
// Se lee en un elemento de prueba recién creado y sin transiciones: con «reducir movimiento», global.css da a todas
// las transiciones una duración mínima, y cambiar el color de un elemento existente y leerlo al momento devuelve el
// color anterior (la franja de puntos salía negra en lugar de blanca).

/** Canales [r, g, b, alfa] del color `valor` tal y como se resuelve dentro de `dentro` */
export function canales(dentro: Element, valor: string): [number, number, number, number] {
  const prueba = document.createElement('i');
  prueba.style.setProperty('transition', 'none', 'important');
  prueba.style.position = 'absolute';
  prueba.style.color = valor;
  dentro.append(prueba);
  const m = (getComputedStyle(prueba).color.match(/[\d.]+/g) ?? []).map(Number);
  prueba.remove();
  return [m[0] ?? 0, m[1] ?? 0, m[2] ?? 0, m[3] ?? 1];
}

/** El mismo color como `rgb(r g b / alfa)`, listo para fillStyle o strokeStyle */
export function rgb(dentro: Element, valor: string) {
  const [r, g, b, a] = canales(dentro, valor);
  return `rgb(${r} ${g} ${b} / ${a})`;
}

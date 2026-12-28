# Sistema visual de CAYSAM

Referencia de partida: cantor8.io (azul cobalto saturado de fondo, titulares grandes en peso normal, transiciones entre secciones, tarjetas que pasan en horizontal y botones con caja de flecha). Se toma el lenguaje, no el contenido: el código, los textos, los dibujos y la tipografía son propios. Lo que nos separa de la referencia es el **círculo de puntos** del logotipo de CAYSAM: todo lo que se dibuja es curvo y los marcadores son puntos.

## Colores

| Nombre | Hex | Uso |
|---|---|---|
| Azul | `#0B4CC1` | Fondo de marca, tarjetas de servicio y acción principal sobre claro |
| Azul hondo | `#083A97` | Grupos de la cabecera sobre azul y etiquetas de las tarjetas |
| Azul claro | `#2A63CC` | Teselas y paneles sobre azul (texto en blanco: el azul tinta no llega a 4,5:1) |
| Azul tinta | `#C9DAFB` | Texto secundario sobre azul (5,3:1) y sobre noche |
| Noche | `#0E1726` | La misión de la portada: el fondo pasa de azul a noche y vuelve a azul al bajar |
| Negro | `#131313` | Secciones oscuras y pie |
| Blanco | `#FFFFFF` | Secciones claras y acción principal sobre oscuro |
| Gris | `#F0F0EE` | Tarjetas y secciones intermedias sobre blanco |
| Cian | `#74DCF8` | Solo el punto donde converge todo: la fase en curso, el foco de cada dibujo, las horas que quedan |

Cada sección declara su tema (`tema-azul`, `tema-noche`, `tema-negro`, `tema-blanco`, `tema-gris`) y los componentes leen sus variables (`--texto`, `--texto-2`, `--linea`, `--panel`, `--foco`, `--chispa`, `--accion-*`). `--chispa` es el acento: cian sobre oscuro y azul sobre claro. La cabecera cambia de colores según el tema de la sección que tiene debajo.

En la portada, la entrada, la misión y los partners van dentro de un tramo (`[data-tramo]`) cuyo fondo se anima con el scroll. Las secciones de dentro solo se vuelven transparentes cuando la animación está activa: sin JavaScript o con «reducir movimiento», cada una enseña su propio fondo.

## Tipografía

- **Host Grotesk** (variable, OFL, servida desde la propia web) para todo el texto. Los titulares van grandes y en peso 400, con interletra negativa: el tamaño marca la jerarquía, no el grosor.
- **Fragment Mono** (OFL) solo para datos: duraciones, sectores, rutas de la miga de pan, leyendas (`.t-dato`, en mayúsculas). No se usa como adorno.
- **Archivo** (variable en anchura, OFL) solo para el logotipo (ancho al 125 %) y algunos logotipos de los partners.

## Formas

- Paneles y botones con radios casi rectos (2 a 4 px); etiquetas en pastilla.
- Botón principal: rectángulo con la etiqueta a la izquierda y una caja cuadrada con la flecha a la derecha; al pasar el cursor, la flecha sale por la esquina y vuelve a entrar.
- **Todo lo que se dibuja es curvo** y **los marcadores son puntos**: los motivos de los servicios, la curva del método, la curva de fondo, la trama de las transiciones y de las tarjetas de caso y la etiqueta `.estado`. Nada de pistas en ángulo recto ni de cuadrados.
- **Dibujos sencillos**: una curva es una sola línea, no un haz de hilos.

## Movimiento

1. **Apariciones** (`scripts/apariciones.ts`). Los titulares suben línea a línea desde una máscara; el resto sube y aparece; los grupos, uno detrás de otro. Se marcan en el HTML con `data-aparece` (`titulo`, `grupo` o vacío) y `data-retraso`. La portada (`[data-entrada]`) tiene su propia coreografía al cargar: el anillo se forma, entra el titular, luego el botón, la cabecera y el aviso de «Scroll». Al cargar, la página lleva un marco blanco con esquinas redondeadas que se estrecha con los primeros 260 px de scroll hasta desaparecer.
2. **Un movimiento propio por sección**: el anillo, el cambio de fondo, la curva de fondo, la trama de puntos, el carrusel y la curva del método.
3. **Lo interactivo responde al puntero sin pedirlo**: el anillo se aparta como un líquido y vuelve con un muelle, un clic lanza una onda, y la curva de fondo se aparta un poco al pasar.
4. Con «reducir movimiento» no hay desplazamiento suave, ni secciones fijas, ni carrusel horizontal, ni apariciones: todo se ve en su estado final.
5. Si el script de apariciones no arranca en 2,5 s, `Base.astro` enseña todo (`.sin-apariciones`).
6. Los disparadores de scroll se ordenan y recalculan al final (`ScrollTrigger.sort()`), porque cada componente crea los suyos cuando carga su script y no en el orden de la página. Los que no fijan nada llevan `refreshPriority: -1`.

## Principios

1. **Los puntos son datos.** El anillo de la portada recorre las seis fases del método y las fases del método llevan su duración.
2. **Cada cifra dice de dónde sale.** Los datos ficticios y las estimaciones se marcan como tales.
3. **Los estados nunca se comunican solo con color.** La etiqueta `.estado` lleva forma (punto lleno, vacío o discontinuo) y texto.
4. **Accesible por defecto.** El foco siempre es visible, los dibujos llevan `aria-hidden` y los objetivos táctiles miden 44 px o más.

## Componentes

| Componente | Qué hace |
|---|---|
| `Anillo360` | Lienzo de la portada: el círculo de CAYSAM en grande, con los doce puntos del logotipo marcados y tres anillos interiores. Entra desde el centro, el acento recorre las fases y el centro dice cuál es; el puntero aparta los puntos, un clic lanza una onda y al bajar los anillos giran y se abren |
| `Ondas` | Una sola curva detrás de una sección: se dibuja al bajar con un punto en la punta, ondula despacio y se aparta un poco del puntero |
| `TransicionPuntos` | Franja entre dos secciones hecha de trama: los puntos del color de abajo crecen en ola hasta fundirse. Empieza cuando la franja asoma por abajo y termina justo cuando su borde de arriba llega al tope de la pantalla. La fila de arriba es la última y la más desigual, así que nunca forma una hilera de círculos iguales; en el último tramo los puntos se hinchan y la franja queda lisa. Mientras crecen, ningún punto se corta contra la sección de arriba |
| `CarruselServicios` | Los seis servicios como tarjetas azules alineadas; en escritorio pasan en horizontal con la franja fija |
| `Motivo` | El dibujo curvo de cada servicio (bucle infinito, red de nodos, círculos que se ajustan, dos sistemas unidos, curvas de datos, móvil que emite) |
| `Recorrido360` | El método 360 fijo al bajar: el anillo se completa grado a grado y cada 60° empieza una fase (página del método) |
| `CabezaPagina` | Cabecera de las páginas interiores con miga de pan |
| `Linea180` | Los 180 días de la ficha TRA020, fijos al bajar (solo en el caso CAE) |
| `Flota92` | Los 92 camiones; los 4 excluidos explican su motivo (solo en el caso CAE) |
| `Preguntas` | Preguntas frecuentes con `<details>` |
| `Llamada` | Bloque blanco de cierre con una curva azul al fondo y una sola acción |
| `RetratoPuntos` | Hueco para las fotos del equipo |

Del diseño anterior quedan sin usar `HeroFlujo`, `Semana40`, `SelectorArea` y `FraseRevelada`; siguen en el repositorio por si se recuperan.

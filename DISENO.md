# Sistema visual de CAYSAM

Referencias: sybiosme.com (una sola tipografía con mucho peso, el proceso que se queda fijo mientras bajas, el nombre gigante) y worldquantfoundry.com (tarjetas que se apilan, figuras de puntos, bloque final naranja). Colores de la presentación de EPSA.

## Colores

| Nombre | Hex | Uso |
|---|---|---|
| Noche | `#0E1726` | Fondo oscuro y texto sobre claro |
| Noche 2 | `#18243A` | Paneles sobre fondo oscuro |
| Crema | `#F6F4EF` | Fondo claro y texto sobre oscuro |
| Piedra | `#DEDBD3` | Secciones intermedias |
| Naranja | `#FF8A3D` | Solo el momento del cambio: la activación, el punto donde converge todo y la acción principal |

Texto sobre naranja, siempre en noche. Cada sección declara su tema (`tema-noche`, `tema-crema`, `tema-piedra`, `tema-naranja`) y los componentes leen sus variables (`--texto`, `--texto-2`, `--linea`, `--panel`, `--foco`).

## Tipografía

Una sola familia, **Archivo** (variable, OFL, servida desde la propia web), que cambia de anchura según el papel:

- **125 %**: la marca y las cifras grandes (`.marca-gigante`, `.t-cifra`).
- **112 %, peso 520**: titulares (`.t-h1`, `.t-h2`, `.t-h3`), con interletra negativa.
- **100 %**: texto.
- **74 %, cifras tabulares**: datos, fechas y códigos de ficha (`.t-dato`). Hace el papel de una monoespaciada sin serlo.

## Principios

1. **Los puntos son datos.** Cada trama representa algo: los cuartos de hora de una semana de trabajo, los grados del 360, los 180 días de medición o los 92 camiones del caso CAE.
2. **Una cosa se mueve a la vez.** La portada (el flujo hacia el punto naranja), la semana que se enciende una sola vez y el 360 al bajar. Nada de animar la entrada de cada sección.
3. **Cada cifra dice de dónde sale.** Los datos ficticios y las estimaciones se marcan como tales.
4. **Los estados nunca se comunican solo con color.** La etiqueta `.estado` lleva forma (círculo lleno, vacío o discontinuo) y texto.
5. **Accesible por defecto.** Con «reducir movimiento» no hay desplazamiento suave ni secciones fijas: todo se ve en su estado final. El foco siempre es visible y los objetivos táctiles miden 44 px o más.

## Componentes

| Componente | Qué hace |
|---|---|
| `HeroFlujo` | Lienzo: fuentes dispersas (hojas de cálculo, correos, ERP…) que convergen en el punto naranja y salen ordenadas |
| `Semana40` | Una semana de 40 horas en cuartos de hora; lo repetitivo se enciende en naranja y cada tarea se puede aislar |
| `Recorrido360` | El método 360 fijo al bajar: el anillo se completa grado a grado y cada 60° empieza una fase |
| `SelectorArea` | Pestañas por área de la empresa (accesibles con flechas, Inicio y Fin) |
| `CabezaPagina` | Cabecera de las páginas interiores con miga de pan |
| `FraseRevelada` | Una frase que se enciende palabra a palabra al bajar |
| `Linea180` | Los 180 días de la ficha TRA020, fijos al bajar (solo en el caso CAE) |
| `Flota92` | Los 92 camiones; los 4 excluidos explican su motivo (solo en el caso CAE) |
| `Preguntas` | Preguntas frecuentes con `<details>` |
| `Llamada` | Bloque naranja de cierre con una sola acción |
| `RetratoPuntos` | Hueco para las fotos del equipo |

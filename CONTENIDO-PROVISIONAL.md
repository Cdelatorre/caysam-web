# Contenido provisional

Todo lo que hay en esta lista se inventó para maquetar la web y **hay que confirmarlo o cambiarlo antes de publicarla**. Lo demás sale de la presentación «EPSA · Software de CAE, residencial y desarrollos a medida» (23/12/2026).

## Bloquea la publicación

| Qué | Dónde | Qué falta |
|---|---|---|
| Titular legal (razón social, NIF, domicilio, registro) | `src/pages/legal/*` (marcado como `[PENDIENTE]`) | Decidir a nombre de quién va la web |
| Textos legales | Aviso legal, privacidad y cookies | Revisión de un abogado; plazos de conservación y lista de encargados |
| Nombre de EPSA | Caso CAE (`src/data/casos.ts`), Nosotros, biografía de Javier | Permiso escrito de EPSA. La página de casos dice que los proyectos se cuentan «con su permiso»: tiene que ser verdad antes de publicar |
| Dominio `caysam.es` y correo `hola@caysam.es` | `src/data/sitio.ts`, `astro.config.mjs` | Registrar el dominio y crear el buzón |
| **Partners de la portada** | `src/data/socios.ts` y la sección «Con quién trabajamos» de `index.astro` | Solo EPSA es real. Velaris Flotas, Ostra Logística, Quiren Asesores, Halden Clínicas, Teselia, Nubaria y Marbo Industrial son **nombres inventados** para maquetar: hay que quitarlos o cambiarlos por partners reales, con su permiso, antes de publicar |
| Formulario de contacto y envío del diagnóstico | `contacto.astro`, `diagnostico.astro` | Hoy abren el programa de correo del visitante (`mailto:`). Para envío directo hace falta un servicio de formularios o un endpoint |

## Personas y terceros

- **Fotos del equipo**: hay un retrato de puntos de relleno (`RetratoPuntos.astro`). Faltan las fotos y el visto bueno de Ángel, Carlos y Javier para salir con su nombre y su cifra.
- **Biografías** (`src/data/equipo.ts`): sin nombres de empresas. Telefónica, Movistar Plus+, Valum y Movildata **no se nombran** hasta tener permiso escrito.
- **Casos de «Experiencia del equipo»** (tasación y aplicación de televisión): la cifra sale de la presentación, pero el «punto de partida» y «qué se construyó» son genéricos e inventados. Ángel y Carlos tienen que validarlos y comprobar qué permiten contar sus contratos actuales. Se ha quitado a propósito la fecha de la próxima versión de la app, que salía en la presentación.

## Oferta y compromisos (inventados)

- **Los seis servicios** y todo su contenido (ejemplos, «hoy / con CAYSAM», señales, qué construimos, qué medimos y preguntas) en `src/data/servicios.ts`. Son ilustrativos, no proyectos entregados.
- **Las seis fases del 360** y sus plazos («1 a 2 semanas», «3 a 10 semanas»…) en `src/data/metodo.ts`.
- **Tres formas de trabajar** (proyecto cerrado, equipo por meses, mantenimiento y mejora) y **lo que no hacemos** en `metodo.astro`. Sin precios.
- **Llamada de diagnóstico gratuita** de 30 minutos («es gratis y no te compromete a nada») en varias páginas.
- **Principios** (`servicios/index.astro`) y **compromisos** (`nosotros.astro`).
- **Sectores** y **áreas de empresa** (`src/data/sectores.ts`, `src/data/areas.ts`): situaciones habituales, no clientes.
- **Plazos**: «las automatizaciones sencillas, entre dos y tres semanas», «respondemos en un día laborable».

## Afirmaciones que hay que poder sostener

- «Servidores dentro de la Unión Europea» (preguntas de servicios y compromisos de Nosotros).
- «Trabajamos con proveedores que no usan tus datos para entrenar sus modelos» (preguntas de IA).
- «No subcontratamos el desarrollo» y «quien diseña la solución es quien la programa».
- «El código, los datos y la documentación quedan a tu nombre».

## Cifras

- **Semana de 40 horas** (`Semana40.astro`): las 14 horas repetitivas y su reparto son ilustrativos, y lo dice.
- **Calculadora** (`diagnostico.astro`): los escenarios del 30, 50 y 70 % automatizable y las 1.720 horas al año por persona son supuestos propios. Se presenta como estimación orientativa.
- **Caso CAE**: las 8 h frente a 40 son la estimación de la presentación y se presentan como tal; 119 fichas y 6 pasos salen de la presentación. Los 180 días y los 92 camiones son el expediente de demostración con datos ficticios (los cuatro motivos de exclusión y la serie diaria se inventaron para la web).
- **9.878 gestiones** y **9 años**: salen de la presentación.

## Pendiente técnico

- Imagen para compartir en redes (`og:image`).
- Analítica: no hay ninguna, y por eso no hay aviso de cookies. Si se añade, hace falta el aviso.
- `astro check` no se ha pasado (requiere instalar `@astrojs/check`).

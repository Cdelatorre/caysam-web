# Contenido provisional

Todo lo que hay en esta lista se inventó para maquetar la web y **hay que confirmarlo o cambiarlo antes de publicarla**. Lo demás sale de la presentación «EPSA · Software de CAE, residencial y desarrollos a medida» (23/12/2026) o del catálogo oficial del MITECO.

## Bloquea la publicación

| Qué | Dónde | Qué falta |
|---|---|---|
| Titular legal (razón social, NIF, domicilio, registro) | `src/pages/legal/*` (marcado como `[PENDIENTE]`) | Decidir a nombre de quién va la web |
| Textos legales | Aviso legal, privacidad y cookies | Revisión de un abogado; plazos de conservación y lista de encargados |
| Nombre de EPSA y «En piloto con EPSA» | Inicio, software de CAE, empresas, nosotros | Permiso de EPSA para usar su nombre |
| Dominio `caysam.es` y correo `hola@caysam.es` | `src/data/sitio.ts`, `astro.config.mjs` | Registrar el dominio y crear el buzón |
| Formulario de contacto | `src/pages/contacto.astro` | Hoy abre el programa de correo del visitante (`mailto:`). Si se quiere envío directo, hace falta un servicio de formularios o un endpoint |

## Personas y terceros

- **Fotos del equipo**: hay un retrato de puntos de relleno (`RetratoPuntos.astro`). Faltan las fotos y el visto bueno de Ángel, Carlos y Javier para salir con su cifra.
- **Biografías**: reescritas sin nombres de empresas. Telefónica, Movistar Plus+, Valum y Movildata **no se nombran** hasta tener permiso escrito; donde salían, se describen de forma genérica.
- **Proyectos**: el caso de la sociedad de tasación (9.878 gestiones en septiembre de 2026) y el de la aplicación de televisión son experiencia personal. Confirmar con cada uno qué se puede contar. Se ha quitado a propósito la fecha de la próxima versión de la app, que salía en la presentación.

## Oferta y compromisos (inventados)

- **Tres formas de empezar** (Piloto, Despacho, A medida) en `consultores.astro`. Sin precios.
- **El 360** y sus seis fases (Entender, Diseñar, Construir, Conectar, Acompañar, Mejorar) en `Anillo360.astro`.
- **Diagnóstico** en una sesión, en `soluciones.astro`.
- **Compromisos** («Hablas con quien programa», «Propuestas por escrito, con horas», «Tus datos siguen siendo tuyos») en `nosotros.astro`.
- **Reglas** de `soluciones.astro` (la IA propone y una persona decide, etc.).
- **Plazos**: «prototipo en dos o tres semanas», «respondemos en un día laborable».
- **Ejemplos de las seis áreas** en `src/data/soluciones.ts`: son ilustrativos, no proyectos entregados.

## Afirmaciones que hay que poder sostener

- «Servidores dentro de la Unión Europea» y «conductores seudonimizados» (preguntas frecuentes de varias páginas). La presentación lista el entorno definitivo en la UE como pendiente.
- «Firmamos el contrato de encargo antes de empezar».
- «Usamos sobre todo Claude, de Anthropic».
- «Hoy se conecta por API con una plataforma de telemetría».

## Cifras

- **Expediente de demostración**: 92 camiones, 88 dentro y 1.492,7 MWh/año salen de la presentación (datos ficticios). Inventados para la web: el detalle del vehículo 017, los cuatro motivos de exclusión de `Flota92.astro`, los consumos de 32,4 y 30,5 l/100 km, y la serie diaria del gráfico de 180 días.
- **Horas**: 40 h → 8 h y 768/1.920/3.840 h son la estimación propia de la presentación y se presentan como tal.
- **Estimador**: usa la fórmula de TRA020 V2.0 y los factores de conversión de la app (`engine/reference.py`). Es una estimación, y lo dice.

## Pendiente técnico

- Imagen para compartir en redes (`og:image`).
- Analítica: no hay ninguna, y por eso no hay aviso de cookies. Si se añade, hace falta el aviso.
- Capturas reales de la app: ahora hay fragmentos de interfaz hechos en HTML.

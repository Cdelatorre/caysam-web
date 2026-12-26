# Web de CAYSAM

Web de CAYSAM, una empresa que revisa cómo trabajan otras empresas y construye lo que les falta: automatización, inteligencia artificial, software a medida, integraciones, datos y aplicaciones, para cualquier área (comercial, operaciones, finanzas, personas, atención al cliente y dirección). El método de trabajo es el **360**: seis fases que vuelven a empezar. La plataforma de expedientes CAE hecha con EPSA aparece como uno de los casos.

> **Contenido provisional.** Parte del contenido se inventó para maquetar. Antes de publicar, revisa [CONTENIDO-PROVISIONAL.md](CONTENIDO-PROVISIONAL.md).

## Páginas (21)

| Ruta | Contenido |
|---|---|
| `/` | Portada, la semana de 40 horas, los seis servicios, el 360 al bajar, las áreas de la empresa, los casos, los sectores y el equipo |
| `/servicios/` | Los seis servicios con su «hoy / con CAYSAM», la tabla de áreas y servicios, los principios y preguntas |
| `/servicios/<servicio>/` | Seis páginas, una por servicio: ejemplo, señales, qué construimos, cómo lo hacemos, con qué se conecta, qué medimos, un caso y preguntas. Salen de `src/data/servicios.ts` |
| `/metodo/` | El 360 al bajar, qué pasa en cada fase, tres formas de trabajar y lo que no hacemos |
| `/sectores/` | Doce sectores desplegables con lo que solemos ver y lo que construimos |
| `/casos/` | Los tres casos y qué significa cada etiqueta |
| `/casos/<caso>/` | Tres páginas. La de CAE incluye los 180 días y los 92 camiones. Salen de `src/data/casos.ts` |
| `/nosotros/` | Qué une al equipo, quiénes somos y los compromisos |
| `/diagnostico/` | Calculadora de horas, situaciones que suenan con servicios sugeridos y envío del resultado por correo |
| `/contacto/` | Formulario (abre el correo) y qué pasa después |
| `/legal/…` | Aviso legal, privacidad y cookies (borradores) |

## Arrancar

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/
```

## Estructura

```
src/
  components/   piezas reutilizables (HeroFlujo, Semana40, Recorrido360, SelectorArea…)
  data/         sitio, servicios, metodo, casos, sectores, areas y equipo: el contenido vive aquí
  layouts/      Base.astro: cabecera, pie y metadatos
  pages/        una página por archivo; servicios/[slug] y casos/[slug] generan las fichas
  scripts/      movimiento.ts: Lenis + GSAP ScrollTrigger
  styles/       global.css: colores, tipografía y temas
```

- Astro 6, sin framework de interfaz. GSAP y Lenis para el desplazamiento.
- Archivo variable servida desde la propia web: sin llamadas a terceros ni cookies.
- Para añadir un servicio, un caso o un sector basta con añadirlo en `src/data/`.
- El sistema visual está en [DISENO.md](DISENO.md).

## Publicar

Es una web estática. En Render: *Static Site*, comando `npm ci && npm run build` y carpeta `dist`. Funciona igual en cualquier alojamiento estático.

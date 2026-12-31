# Web de CAYSAM

Web de CAYSAM, una empresa que revisa cómo trabajan otras empresas y construye lo que les falta: automatización, inteligencia artificial, software a medida, integraciones, datos y aplicaciones, para cualquier área (comercial, operaciones, finanzas, personas, atención al cliente y dirección). El método de trabajo es el **360**: seis fases que vuelven a empezar. La plataforma de expedientes CAE hecha con EPSA aparece como uno de los casos.

> **Contenido provisional.** Parte del contenido se inventó para maquetar. Antes de publicar, revisa [CONTENIDO-PROVISIONAL.md](CONTENIDO-PROVISIONAL.md).

## Páginas (21)

| Ruta | Contenido |
|---|---|
| `/` | Portada con el anillo del 360, qué hacemos (con el fondo que pasa a noche), los partners (ocultos por ahora: `mostrarSocios` en `index.astro`), los seis servicios en carrusel, el método sobre una curva, los casos y la llamada |
| `/servicios/` | Los seis servicios con su «hoy / con CAYSAM», la tabla de áreas y servicios, los principios y preguntas |
| `/servicios/<servicio>/` | Seis páginas, una por servicio: ejemplo, señales, qué construimos, cómo lo hacemos, con qué se conecta, qué medimos, un caso y preguntas. Salen de `src/data/servicios.ts` |
| `/metodo/` | El 360 al bajar, qué pasa en cada fase, tres formas de trabajar y lo que no hacemos |
| `/sectores/` | Doce sectores desplegables con lo que solemos ver y lo que construimos |
| `/casos/<caso>/` | Tres páginas, a las que se llega desde los casos de la portada (no hay página que los liste). La de CAE incluye los 180 días y los 92 camiones. Salen de `src/data/casos.ts` |
| `/nosotros/` | Qué une al equipo, quiénes somos y los compromisos |
| `/diagnostico/` | Calculadora de horas, situaciones que suenan con servicios sugeridos y envío del resultado por correo |
| `/contacto/` | Empieza directamente en el formulario (abre el correo), sin cabecera de página, y sigue con qué pasa después |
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
  components/   piezas reutilizables (Anillo360, Ondas, TransicionPuntos, CarruselServicios, Recorrido360…)
  data/         sitio, servicios, metodo, casos, sectores, areas, socios y equipo: el contenido vive aquí
  layouts/      Base.astro: cabecera, pie y metadatos
  pages/        una página por archivo; servicios/[slug] y casos/[slug] generan las fichas
  scripts/      movimiento.ts: Lenis + GSAP ScrollTrigger; apariciones.ts: entradas al bajar; transicion.ts: paso de
                una página a otra con la trama de puntos; trazos.ts: curvas suaves; color.ts: colores para los lienzos
  styles/       global.css: colores, tipografía y temas
```

- Astro 6, sin framework de interfaz. GSAP y Lenis para el desplazamiento.
- Host Grotesk, Fragment Mono y Archivo (solo el logotipo) servidas desde la propia web: sin llamadas a terceros ni cookies.
- Para añadir un servicio, un caso o un sector basta con añadirlo en `src/data/`.
- El sistema visual está en [DISENO.md](DISENO.md).

## Vista previa en GitHub Pages

La vista previa se sirve en https://cdelatorre.github.io/caysam-web/ desde la rama `gh-pages`, que solo contiene la web ya compilada.

```bash
npm run build:pages   # compila con la base /caysam-web y noindex, y añade dist/.nojekyll
```

Después se sube el contenido de `dist/` a la rama `gh-pages`. El archivo `.nojekyll` es imprescindible: sin él, GitHub Pages no sirve la carpeta `_astro`. Los enlaces del contenido van escritos desde la raíz (`/servicios/`); al compilar con `BASE_PATH`, `astro.config.mjs` les antepone la base. Esta vista previa pide a los buscadores que no la indexen (`noindex`), porque el contenido aún es provisional. Cualquiera con el enlace puede verla, aunque el repositorio sea privado.

## Publicar

Es una web estática y funciona igual en cualquier alojamiento estático. Para Render está `render.yaml`: sitio estático desde `main`, comando `npm ci && npm run build`, carpeta `dist` y caché larga para `/_astro/`. Se crea una vez en el panel de Render (*New → Blueprint*, con este repositorio) y después se publica solo con cada push a `main`. Lleva `NOINDEX=true` mientras el contenido sea provisional; al publicar la web de verdad hay que quitar esa variable.

### Dominio

`caysam.es` está contratado en Hostinger (con sus servidores DNS) y apunta a Render. En Render, el servicio tiene `caysam.es` y `www.caysam.es` como dominios propios (*Settings → Custom Domains*), y el certificado HTTPS lo emite y renueva Render. En Hostinger (*DNS / Nameservers → Registros DNS*):

| Tipo | Nombre | Valor para Render | Valor por defecto de Hostinger (página de aparcamiento) |
|---|---|---|---|
| A | `@` | `216.24.57.1` | `2.57.91.91` (TTL 60) |
| CNAME | `www` | `caysam-web.onrender.com` | `caysam.es` (TTL 300) |

Sin registros AAAA, que Render no usa. El resto de registros se dejan como vienen: dicen que el dominio no envía ni recibe correo (`MX 0 .`, `TXT @ "v=spf1 -all"`, `TXT _dmarc "v=DMARC1; p=reject"`), así que `hola@caysam.es` no funcionará hasta configurar el correo, y entonces habrá que cambiar esos tres. Para dejar de usar Render basta con volver a los valores por defecto de la tabla.

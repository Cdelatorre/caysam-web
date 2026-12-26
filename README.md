# Web de CAYSAM

Web de CAYSAM, la unión entre EPSA y un equipo de software e IA. Va dirigida a consultoras de CAE y a empresas, y presenta dos cosas: el software que hace los expedientes CAE y los desarrollos a medida (el 360).

> **Contenido provisional.** Parte del contenido se inventó para maquetar. Antes de publicar, revisa [CONTENIDO-PROVISIONAL.md](CONTENIDO-PROVISIONAL.md).

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Portada, los 180 días, el expediente de ejemplo, el 360, las soluciones y el equipo |
| `/software-cae/` | El software paso a paso, el estimador, las comprobaciones, los documentos y el estado actual |
| `/fichas/` | Las 119 fichas del catálogo del MITECO, con buscador y filtros |
| `/soluciones/` | Desarrollos a medida: el 360, las seis áreas y el diagnóstico |
| `/consultores/` | Para consultoras de CAE: reparto del trabajo, papeles y formas de empezar |
| `/empresas/` | Para empresas: qué es un CAE, qué se puede certificar y automatizaciones |
| `/proyectos/` | Casos y experiencia del equipo |
| `/nosotros/` | La unión EPSA y software, el equipo y los compromisos |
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
  components/   piezas reutilizables (HeroFlujo, Linea180, Estimador…)
  data/         sitio, equipo, soluciones y fichas.json (catálogo del MITECO)
  layouts/      Base.astro: cabecera, pie y metadatos
  pages/        una página por archivo
  scripts/      movimiento.ts: Lenis + GSAP ScrollTrigger
  styles/       global.css: colores, tipografía y temas
```

- Astro 6, sin framework de interfaz. GSAP y Lenis para el desplazamiento.
- Archivo variable servida desde la propia web: sin llamadas a terceros ni cookies.
- El sistema visual está en [DISENO.md](DISENO.md).

## Publicar

Es una web estática. En Render: *Static Site*, comando `npm ci && npm run build` y carpeta `dist`. Funciona igual en cualquier alojamiento estático.

`src/data/fichas.json` se generó desde `fichas-caes/backend/app/data/fichas-miteco.json`. Si cambia el catálogo, hay que regenerarlo.

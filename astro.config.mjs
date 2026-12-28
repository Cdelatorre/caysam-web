// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Por defecto la web cuelga de la raíz (local, Render, dominio propio). Para la vista previa en GitHub Pages
// se compila con BASE_PATH=/caysam-web y NOINDEX=true (ver README, «Vista previa en GitHub Pages»).
const BASE = (process.env.BASE_PATH ?? '/').replace(/\/$/, '') || '/';
const NOINDEX = process.env.NOINDEX === 'true';

/** @param {string} dir @returns {Promise<string[]>} */
async function htmls(dir) {
  const fuera = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) fuera.push(...(await htmls(ruta)));
    else if (e.name.endsWith('.html')) fuera.push(ruta);
  }
  return fuera;
}

/**
 * Los enlaces del contenido van escritos desde la raíz (href="/servicios/"). Si la web cuelga de una subcarpeta,
 * al terminar el build se les antepone la base; los recursos de Astro ya la llevan. Con NOINDEX, además, se pide a
 * los buscadores que no indexen la vista previa.
 * @returns {import('astro').AstroIntegration}
 */
function vistaPrevia() {
  return {
    name: 'vista-previa',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (BASE === '/' && !NOINDEX) return;
        const yaPrefijada = BASE.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const enlace = new RegExp(`(\\s(?:href|src|action)=["'])/(?!/)(?!${yaPrefijada}/)`, 'g');
        for (const archivo of await htmls(fileURLToPath(dir))) {
          let html = await readFile(archivo, 'utf8');
          if (BASE !== '/') html = html.replace(enlace, `$1${BASE}/`);
          if (NOINDEX) html = html.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
          await writeFile(archivo, html);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://caysam.es', // PROVISIONAL
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [vistaPrevia()],
});

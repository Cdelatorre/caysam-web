// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://caysam.es', // PROVISIONAL
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});

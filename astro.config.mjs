import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ghif.dev',
  // Set by the Pages workflow while the site is served from a subfolder.
  base: process.env.BASE_PATH || '/',
});

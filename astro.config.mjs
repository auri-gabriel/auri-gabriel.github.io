import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aurigabriel.com',
  output: 'static',
  build: {
    format: 'directory',
  },
});

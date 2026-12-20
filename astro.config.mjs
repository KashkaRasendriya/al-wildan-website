import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://web.alwildan.sch.id',
  output: 'static',
  build: {
    assets: '_astro_build',
  },
  compressHTML: false,
});

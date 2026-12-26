import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://haowei2000.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});

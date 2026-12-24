import { defineConfig } from 'vite';
import mixins from 'postcss-mixins';
import simpleVars from 'postcss-simple-vars';
import nested from 'postcss-nested';
import hexrgba from 'postcss-hexrgba';

export default defineConfig({
  root: 'app',
  // Relative paths: the site is served from the sub folder /travel-site/.
  base: './',
  // GitHub Pages serves docs/ on master.
  build: { outDir: '../docs', emptyOutDir: true },
  // Vite inlines the @import lines itself, before these plugins run.
  css: { postcss: { plugins: [mixins, simpleVars, nested, hexrgba] } },
  test: { environment: 'happy-dom' },
});

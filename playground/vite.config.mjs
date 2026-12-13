import { createRequire } from 'node:module';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));
const Module = require('node:module');
const load = Module._load;
Module._load = (req, ...a) => (req === 'tailwind-scrollbar-hide' ? () => {} : load(req, ...a));
const tw = require('../yartu.config.js');
Module._load = load;
tw.content = [`${root}components/**/*.{vue,js}`, `${root}playground/**/*.{vue,js,html}`];

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [vue()],
  css: { postcss: { plugins: [tailwindcss(tw), autoprefixer()] } },
  server: { fs: { allow: [root, `${root}../yartu-frontend-v2/src/assets`] } },
});

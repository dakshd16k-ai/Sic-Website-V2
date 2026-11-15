import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        manikBagh: resolve(__dirname, 'school/manik-bagh.html'),
        northCampus: resolve(__dirname, 'school/north-campus.html'),
        international: resolve(__dirname, 'school/international.html'),
        tirathbaiKalachand: resolve(__dirname, 'school/tirathbai-kalachand.html'),
      },
    },
  },
});

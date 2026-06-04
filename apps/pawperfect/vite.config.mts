/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/pawperfect',
  server: {
    port: 4200,
    host: '0.0.0.0',
    proxy: {
      '/api': 'http://localhost:8080',
      '/dogs': 'http://localhost:8080',
      '/survey': 'http://localhost:8080',
      '/uploads': 'http://localhost:8080',
    },
  },
  preview: {
    port: 4300,
    host: '0.0.0.0',
  },
  plugins: [react()],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
}));

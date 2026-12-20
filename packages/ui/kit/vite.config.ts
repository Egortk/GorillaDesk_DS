import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// Prototype kit build: one ESM file with React Aria inside, React left to the page's import map.
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { 'use-sync-external-store/shim/index.js': fileURLToPath(new URL('use-sync-external-store-shim.ts', import.meta.url)) },
  },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: '../kit-dist',
    emptyOutDir: true,
    lib: {
      entry: 'entry.ts',
      formats: ['es'],
      fileName: () => 'ui.js',
      cssFileName: 'ui',
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/],
    },
    minify: true,
    sourcemap: false,
  },
});

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative addresses, so the same build works at a domain root or in a GitHub Pages folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5392, host: true },
});

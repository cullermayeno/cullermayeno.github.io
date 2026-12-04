import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed at the root of cullermayeno.github.io, so base is '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: true,
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // En desarrollo, las peticiones a /api se reenvian a la API de Express (puerto 3000)
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'ui/script'),
      '@style': path.resolve(__dirname, 'ui/style')
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': process.env.VITE_PROXY_TARGET ?? 'http://localhost:8090'
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});

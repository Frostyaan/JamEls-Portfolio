import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'ui/script'),
      '@style': path.resolve(__dirname, 'ui/style')
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './ui/script/test/setup.ts',
    css: true,
    exclude: ['**/node_modules/**', '**/dist/**', '**/ui/script/test/e2e/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['ui/script/**/*.{ts,tsx}'],
      exclude: ['ui/script/test/**', 'ui/script/main.tsx', '**/*.test.{ts,tsx}']
    }
  }
});

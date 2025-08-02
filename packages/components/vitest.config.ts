/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['../../vitest.setup.ts'],
    css: true,
  },
  resolve: {
    alias: {
      '@awesome-ui/design-tokens': resolve(__dirname, '../design-tokens/src'),
    },
  },
});

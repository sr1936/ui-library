/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        '.turbo/',
        'storybook-static/',
        '**/*.stories.{ts,tsx}',
        '**/*.config.{ts,js}',
        '**/types.ts'
      ]
    }
  },
  resolve: {
    alias: {
      '@awesome-ui/design-tokens': resolve(__dirname, 'packages/design-tokens/src'),
      '@awesome-ui/components': resolve(__dirname, 'packages/components/src'),
      '@': resolve(__dirname, 'packages')
    }
  }
});

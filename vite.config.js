import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: globalThis.process?.env?.LITE_BASE_PATH || './',
  plugins: [react()],
  test: {
    environment: 'node',
    globals: true,
  },
});

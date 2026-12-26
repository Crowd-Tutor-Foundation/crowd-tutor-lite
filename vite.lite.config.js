import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function copyRubiksEnginePlugin() {
  return {
    name: 'copy-rubiks-engine',
    closeBundle() {
      const src = path.resolve(__dirname, 'public/rubiks-engine.html');
      const dest = path.resolve(__dirname, 'dist-lite/rubiks-engine.html');
      if (fs.existsSync(src)) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
      }
    },
  };
}

/**
 * Isolated Vite build configuration for Crowd Tutor Lite (lite.crowdtutor.org).
 *
 * Outputs a completely standalone static bundle into `dist-lite/` with
 * zero Three.js, React Three Fiber, Firebase, or Capacitor dependencies.
 * Suitable for GitHub Pages hosting.
 */
export default defineConfig({
  base: globalThis.process?.env?.LITE_BASE_PATH || './',
  publicDir: false,
  plugins: [react(), copyRubiksEnginePlugin()],
  build: {
    outDir: 'dist-lite',
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'lite.html'),
    },
  },
  server: {
    open: '/lite.html',
  },
});

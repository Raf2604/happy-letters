import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = path.dirname(fileURLToPath(import.meta.url));

// GitHub Pages project site: https://<user>.github.io/<repo>/
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  root,
  cacheDir: path.join(root, 'node_modules/.vite'),
  plugins: [react()],
  optimizeDeps: {
    include: ['clsx', 'react', 'react-dom'],
  },
});

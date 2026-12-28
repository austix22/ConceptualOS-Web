import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'cos-pages-entry',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (req.url === '/' || req.url === '/index.html') {
              req.url = '/app.html';
            }
            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          // Rename dist/app.html -> dist/index.html and sync static build to repo root for GitHub Pages
          const distAppHtml = path.resolve(distDir, 'app.html');
          const distIndexHtml = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distAppHtml)) {
            fs.renameSync(distAppHtml, distIndexHtml);
          }

          if (fs.existsSync(distIndexHtml)) {
            fs.copyFileSync(distIndexHtml, path.resolve(rootDir, 'index.html'));
          }

          const builtAssets = path.resolve(distDir, 'assets');
          const rootAssets = path.resolve(rootDir, 'assets');
          if (fs.existsSync(builtAssets)) {
            fs.rmSync(rootAssets, { recursive: true, force: true });
            fs.cpSync(builtAssets, rootAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: path.resolve(rootDir, 'app.html'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': rootDir,
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

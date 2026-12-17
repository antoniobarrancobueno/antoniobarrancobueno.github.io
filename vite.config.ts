import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Connect } from 'vite';
import react from '@vitejs/plugin-react';

// Match GitHub Pages when testing unknown document URLs locally.
function notFound(root: string): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const path = req.url?.split('?')[0];
    const accept = req.headers.accept;
    if (!['GET', 'HEAD'].includes(req.method ?? '') || path === '/' || path === '/index.html' || path === '/404.html'
        || (accept && !accept.includes('text/html') && !accept.includes('*/*'))) return next();
    try {
      const html = await readFile(resolve(root, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } catch (error) {
      next(error);
    }
  };
}

export default defineConfig({
  base: '/',
  appType: 'mpa',
  build: { rolldownOptions: { input: ['index.html', '404.html'] } },
  plugins: [react(), {
    name: 'pages-not-found',
    configureServer(server) {
      return () => { server.middlewares.use(notFound(server.config.root)); };
    },
    configurePreviewServer(server) {
      const { root, build } = server.config;
      return () => { server.middlewares.use(notFound(resolve(root, build.outDir))); };
    },
  }],
});

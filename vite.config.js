import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// In local dev, serve the same /api/* Node functions that Vercel runs in production.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/')) return next();
        const url = new URL(req.url, 'http://localhost');
        const name = url.pathname.slice(5).replace(/[^a-z_-]/gi, '');
        try {
          const mod = await server.ssrLoadModule(path.resolve(__dirname, 'api', `${name}.js`));
          let raw = '';
          for await (const c of req) raw += c;
          req.query = Object.fromEntries(url.searchParams);
          try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
          res.status = (c) => { res.statusCode = c; return res; };
          res.send = (b) => res.end(b);
          await mod.default(req, res);
        } catch (e) {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: 'Not found' }));
        }
      });
    },
  };
}

export default defineConfig({ plugins: [react(), localApi()], server: { port: 5173, open: true } });

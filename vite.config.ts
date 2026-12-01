import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { writeLlmsTxtFile, writeRobotsFile, writeSitemapFile } from './scripts/generate-sitemap';
import { injectRouteMeta, prerenderAllRouteHtml } from './scripts/seo-meta';

function autoSeoAndSitemapPlugin(): Plugin {
  return {
    name: 'unitswift-auto-seo-sitemap',
    buildStart() {
      writeSitemapFile(__dirname);
      writeRobotsFile(__dirname);
      writeLlmsTxtFile(__dirname);
    },
    configureServer(server) {
      writeSitemapFile(__dirname);
      writeRobotsFile(__dirname);
      writeLlmsTxtFile(__dirname);

      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || '/').split('?')[0];
        if (cleanUrl === '/sitemap.xml') {
          const sitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(fs.readFileSync(sitemapPath, 'utf8'));
          return;
        }
        if (cleanUrl === '/robots.txt') {
          const robotsPath = path.join(__dirname, 'public', 'robots.txt');
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(fs.readFileSync(robotsPath, 'utf8'));
          return;
        }
        next();
      });
    },
    transformIndexHtml(html, ctx) {
      const reqPath = (ctx.originalUrl || '/').split('?')[0];
      if (
        reqPath.startsWith('/assets/') ||
        reqPath.startsWith('/@') ||
        reqPath.startsWith('/.well-known/') ||
        reqPath.endsWith('.xml') ||
        reqPath.endsWith('.txt') ||
        reqPath.endsWith('.json')
      ) {
        return html;
      }
      return injectRouteMeta(html, reqPath);
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      prerenderAllRouteHtml(distDir);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), autoSeoAndSitemapPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import { Route } from '@angular/router';
import express from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import AppServerModule from './src/main.server';
import { routes } from './src/app/app-routing.module';
import { SSR_ALL, SSR_EXCLUDE, SSR_ROUTES, SSR_TIMEOUT_MS } from './ssr-routes';

/**
 * Hybrid rendering:
 *  - pages listed in ssr-routes.ts are rendered on the server (SSR)
 *  - every other page gets the normal client-rendered index.html (CSR)
 *  - if a server render fails or is too slow, the CSR page is sent instead
 */

/** turn '/blog/:slug' style paths into regexes */
function toRegex(path: string): RegExp {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const pattern = clean
    .split('/')
    .filter(Boolean)
    .map((seg) => (seg.startsWith(':') ? '[^/]+' : seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    .join('/');
  return new RegExp(`^/${pattern}$`);
}

/** every path the Angular router knows (children included, '**' excluded) */
function collectKnownPaths(list: Route[], parent = ''): string[] {
  const out: string[] = [];
  for (const r of list) {
    if (r.path === undefined || r.path.includes('**')) continue;
    const full = [parent, r.path].filter(Boolean).join('/');
    out.push('/' + full);
    if (r.children) out.push(...collectKnownPaths(r.children, full));
  }
  return out;
}

const ssrPatterns = SSR_ROUTES.map(toRegex);
const excludePatterns = SSR_EXCLUDE.map(toRegex);
const knownPatterns = collectKnownPaths(routes).map(toRegex);

/** '/about-us/' and '/about-us?x=1' -> '/about-us' */
function normalisePath(url: string): string {
  const path = url.split('?')[0].split('#')[0];
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

const matches = (patterns: RegExp[], path: string) => patterns.some((p) => p.test(path));

// can be tuned on the VPS without a rebuild: SSR_TIMEOUT_MS=8000 pm2 reload ...
const timeoutMs = Number(process.env['SSR_TIMEOUT_MS']) || SSR_TIMEOUT_MS;

/** should this (known) page be rendered on the server? */
const isSsrPage = (path: string) =>
  SSR_ALL ? !matches(excludePatterns, path) : matches(ssrPatterns, path);

export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexServerHtml = join(serverDistFolder, 'index.server.html');
  // the plain client-rendered shell, same file the current Apache site serves
  const indexCsrHtml = readFileSync(join(browserDistFolder, 'index.html'), 'utf8');

  // static campaign landing pages live outside the Angular build;
  // set CAMPAIGNS_DIR on the VPS if they are not served by Nginx directly
  const campaignsDir = process.env['CAMPAIGNS_DIR'];

  const commonEngine = new CommonEngine();

  server.disable('x-powered-by');
  // behind Nginx: trust its X-Forwarded-Proto so req.protocol is https
  server.set('trust proxy', 'loopback');

  // security headers (same as src/.htaccess)
  server.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
    next();
  });

  // "campagins" misspelling that went out in shared links
  server.get(/^\/campagins(\/.*)?$/, (req, res) => {
    res.redirect(301, req.originalUrl.replace(/^\/campagins/, '/campaigns'));
  });

  if (campaignsDir && existsSync(campaignsDir)) {
    server.use('/campaigns', express.static(campaignsDir, { extensions: ['html'] }));
  }

  // Static files. Hashed bundles (main-ABC123.js) never change, so cache them for a
  // year; everything else (images in /assets etc.) is re-validated every time, as
  // the current .htaccess does.
  server.get(
    '*.*',
    express.static(browserDistFolder, {
      index: false,
      setHeaders: (res, filePath) => {
        if (/-[A-Z0-9]{8}\.(js|css)$/.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    }),
  );

  const sendCsr = (res: express.Response, status: number) => {
    res.status(status).setHeader('Cache-Control', 'no-cache');
    res.type('html').send(indexCsrHtml);
  };

  server.get('*', (req, res) => {
    const { protocol, originalUrl, baseUrl, headers } = req;
    const path = normalisePath(originalUrl);
    const known = matches(knownPatterns, path);

    // unknown URL -> real 404 status, Angular still shows its "not found" page
    if (!known) return sendCsr(res, 404);

    // not on the SSR list -> normal client-rendered page
    if (!isSsrPage(path)) return sendCsr(res, 200);

    const started = Date.now();
    let timer: NodeJS.Timeout | undefined;
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error(`SSR timeout after ${timeoutMs}ms`)), timeoutMs);
    });

    Promise.race([
      commonEngine.render({
        bootstrap: AppServerModule,
        documentFilePath: indexServerHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      }),
      timeout,
    ])
      .then((html) => {
        res.status(200).setHeader('Cache-Control', 'no-cache');
        res.setHeader('X-Render', 'ssr');
        res.send(html);
        console.log(`[ssr] ${path} ${Date.now() - started}ms`);
      })
      .catch((err) => {
        console.error(`[ssr] ${path} failed, sent CSR instead:`, err?.message ?? err);
        sendCsr(res, 200);
      })
      .finally(() => clearTimeout(timer));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  // A stray error from one page's timer must not take the whole site down.
  process.on('unhandledRejection', (reason) => console.error('[unhandledRejection]', reason));
  process.on('uncaughtException', (err) => console.error('[uncaughtException]', err));

  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);

    // Warm the blog API cache (see server-http-cache.interceptor.ts) at start-up and
    // every 10 minutes, so visitors never wait for the slow WordPress posts list.
    const warm = () => fetch(`http://localhost:${port}/blog`).catch(() => undefined);
    setTimeout(warm, 1000);
    setInterval(warm, 10 * 60 * 1000).unref();
    console.log(
      SSR_ALL
        ? `SSR enabled for all pages${SSR_EXCLUDE.length ? ' except: ' + SSR_EXCLUDE.join(', ') : ''}`
        : `SSR enabled for: ${SSR_ROUTES.join(', ')}`,
    );
  });
}

run();

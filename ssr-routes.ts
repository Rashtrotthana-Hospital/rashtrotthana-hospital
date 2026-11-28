/**
 * Which pages are rendered on the server (SSR).
 *
 * SSR_ALL = true  -> every page the Angular router knows is server-rendered,
 *                    except the ones in SSR_EXCLUDE.
 * SSR_ALL = false -> only the pages in SSR_ROUTES are server-rendered.
 *
 * Pages that are not server-rendered get the normal client-rendered page (CSR),
 * exactly like the old site.
 *
 * Checking a page renders on the server:
 *   1. npm run build
 *   2. npm run serve:ssr
 *   3. open http://localhost:4000/<page> - the response header "X-Render: ssr" and the
 *      page text inside <app-root> in "View page source" confirm it; the server console
 *      must not print "[ssr] /<page> failed".
 * Code that uses window, document, localStorage, IntersectionObserver, timers etc. must
 * run only in the browser (isPlatformBrowser), or the page fails / hangs on the server.
 *
 * Paths are exact. Use ":param" for one dynamic segment, e.g. '/blog/:slug'.
 */
export const SSR_ALL = true;

/** pages never server-rendered (used when SSR_ALL is true) */
export const SSR_EXCLUDE: string[] = [
  // component test routes - they expect inputs from a parent page and error on their own
  '/doctor-card',
  '/surgery-card',
  '/specialities/popup',
];

/** pages server-rendered (used when SSR_ALL is false) */
export const SSR_ROUTES: string[] = [
  '/about-us',
  '/privacy-policy',
  '/health-check-up-packages-bangalore',
  '/health-check-up-instructions',
  '/best-doctors-bangalore',
  '/contact-us-bangalore',
  '/total-knee-replacement-bangalore',
];

/**
 * A server render that takes longer than this is abandoned and the normal (CSR)
 * page is sent instead, so a slow or broken page never blocks a visitor.
 */
export const SSR_TIMEOUT_MS = 5000;

import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';

/**
 * SERVER ONLY (registered in app.module.server.ts).
 *
 * Caches GET responses from slow external APIs in the Node process, so server
 * rendering does not wait for them on every request. The WordPress posts list
 * takes ~15s and is ~2MB, which is far too slow to fetch per page view.
 *
 * Stale-while-revalidate: a cached response is always returned at once; when it is
 * older than TTL_MS it is refreshed in the background with plain fetch(), outside
 * Angular, so the refresh never delays a render.
 */

const TTL_MS = 10 * 60 * 1000;

const CACHEABLE: RegExp[] = [
  /^https:\/\/hrproindia\.in\/wp-json\//, // blog (WordPress)
];

interface Entry {
  response: HttpResponse<unknown>;
  storedAt: number;
}

// module level: lives as long as the Node process, shared by all requests
const cache = new Map<string, Entry>();
const refreshing = new Set<string>();

function refreshInBackground(url: string): void {
  if (refreshing.has(url)) return;
  refreshing.add(url);
  fetch(url)
    .then(async (res) => {
      if (!res.ok) return;
      const body = await res.json();
      cache.set(url, {
        response: new HttpResponse({ body, status: res.status, url }),
        storedAt: Date.now(),
      });
    })
    .catch((err) => console.error('[http-cache] refresh failed', url, err?.message ?? err))
    .finally(() => refreshing.delete(url));
}

@Injectable()
export class ServerHttpCacheInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const url = req.urlWithParams;
    if (req.method !== 'GET' || !CACHEABLE.some((re) => re.test(url))) {
      return next.handle(req);
    }

    const hit = cache.get(url);
    if (hit) {
      if (Date.now() - hit.storedAt > TTL_MS) refreshInBackground(url);
      return of(hit.response.clone());
    }

    return next.handle(req).pipe(
      tap((event) => {
        if (event instanceof HttpResponse && event.ok) {
          cache.set(url, { response: event.clone(), storedAt: Date.now() });
        }
      }),
    );
  }
}

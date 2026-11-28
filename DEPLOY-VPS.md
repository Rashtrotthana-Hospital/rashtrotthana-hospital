# Deploying the hybrid SSR site on a VPS (Hostinger)

**Every page is server-rendered (SSR)**, so Google and link previews see the full page HTML.
This is controlled in [`ssr-routes.ts`](ssr-routes.ts):

- `SSR_ALL = true` renders every page the Angular router knows on the server, except the ones
  in `SSR_EXCLUDE`. Those, and any page that fails, get the normal browser-rendered page.
- If a server render fails or takes longer than `SSR_TIMEOUT_MS` (5 s), the normal page is sent
  instead, so visitors never see an error because of SSR.
- Unknown URLs return a real `404` status.
- The blog's WordPress API is slow (about 15 s for the post list). The server caches its responses in
  memory (`src/app/server-http-cache.interceptor.ts`), warms the cache at start-up and refreshes
  it every 10 minutes. The first `/blog` request right after a restart can fall back to the
  normal page, and the server log shows `[ssr] /blog failed ... timeout` once. That is expected.

Until the VPS is ready nothing changes: `dist/rashtrotthana_hospital/browser/` still contains
`index.html` and `.htaccess`, and can be uploaded to the current hosting as before.

## Checking a page renders on the server

1. `npm run build` and then `npm run serve:ssr`.
2. Open `http://localhost:4000/<page>`. The response header `X-Render: ssr` confirms it was
   server-rendered, and **View page source** shows the page text inside `<app-root>`.
3. The server console shows `[ssr] /<page> NNNms`. If it says `failed, sent CSR instead`, or
   prints `window is not defined` / `document is not defined`, the page needs a browser-only
   guard (see below). Until it is fixed, add it to `SSR_EXCLUDE`.

New components must follow the same rule. Timers that never end (`setInterval`, auto-rotating
carousels, long `setTimeout`s) also stop a page from finishing on the server, so start them only in
the browser.

Code that needs the browser (`window`, `document`, `localStorage`, `IntersectionObserver`,
`setInterval`, gsap/AOS/three.js, carousels) must only run in the browser:

```ts
import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

constructor(@Inject(PLATFORM_ID) private platformId: object) {}

ngOnInit() {
  if (isPlatformBrowser(this.platformId)) {
    // window / document / timers here
  }
}
```

## One-time VPS setup (Ubuntu)

```bash
# Node 20 LTS + PM2 + Nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs nginx
sudo npm install -g pm2
```

## Live server layout (VPS 200.234.46.210)

```
/var/www/rashtrotthana/dist/        the Angular build (browser/ + server/) - replaced on every deploy
/var/www/rashtrotthana/campaigns/   static ad landing pages (<name>-new.html, css/, js/, assets/)
                                    - NOT part of the Angular build, never touched by a deploy
```

PM2 process `rashtrotthana` runs `dist/server/server.mjs` on port 4000; Nginx sits in front.
The server bundle is self-contained (Express and Angular are bundled in), so no
`npm install` is needed on the VPS - only Node 20.

## Each deployment

On the PC:

```powershell
npm run build
tar -czf site.tgz -C dist/rashtrotthana_hospital browser server
scp site.tgz root@200.234.46.210:/root/
```

On the VPS:

```bash
gzip -t /root/site.tgz && echo OK        # must print OK - catches a broken/partial upload
cd /var/www/rashtrotthana
rm -rf dist && mkdir dist
tar -xzf /root/site.tgz -C dist && rm /root/site.tgz
pm2 reload rashtrotthana
sleep 3; curl -s -o /dev/null -w "%{http_code}\n" https://www.rashtrotthanahospital.com/   # 200
```

Checking straight after `pm2 reload` without the `sleep` can show `502` - the server is still
starting.

First time only:

```bash
PORT=4000 pm2 start dist/server/server.mjs --name rashtrotthana --max-memory-restart 500M
pm2 save && pm2 startup                  # restart on reboot
```

`robots.txt` and `sitemap.xml` are in `src/` and copied into the build by `angular.json`.
After `node sitemap.js` regenerates the sitemap, rebuild and deploy as usual.

## Nginx (`/etc/nginx/sites-available/rashtrotthana`)

```nginx
# http -> https
server {
    listen 80;
    server_name rashtrotthanahospital.com www.rashtrotthanahospital.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name rashtrotthanahospital.com www.rashtrotthanahospital.com;

    ssl_certificate /etc/letsencrypt/live/rashtrotthanahospital.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/rashtrotthanahospital.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;

    # campaign pages: old .html / -new.html links -> clean URL (keeps ?utm/gclid)
    location ~ ^/campaigns/(?<page>[^/]+?)(-new)?\.html$ {
        root /var/www/rashtrotthana;
        if (-f $document_root/campaigns/$page-new.html) {
            return 301 /campaigns/$page$is_args$args;
        }
    }
    # /campaigns/<name>/ -> /campaigns/<name>
    location ~ ^/campaigns/(?<page>[^/.]+)/$ {
        return 301 /campaigns/$page$is_args$args;
    }
    # /campaigns/<name> -> <name>-new.html; css/js/images as they are
    location /campaigns/ {
        root /var/www/rashtrotthana;
        try_files $uri $uri-new.html =404;
    }

    # everything else -> Angular SSR server
    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

A new campaign page needs no Nginx change: upload `<name>-new.html` to
`/var/www/rashtrotthana/campaigns/` and it is live at `/campaigns/<name>`. The `.htaccess` inside
the campaigns folder is from the old Apache hosting and is ignored by Nginx.

Apply changes with `nginx -t && systemctl reload nginx`.

The SSL certificate must cover **both** names, or browsers opening the www address (most
visitors, and every Google link) get a certificate warning:

```bash
certbot --nginx --expand -d rashtrotthanahospital.com -d www.rashtrotthanahospital.com
certbot certificates        # "Domains:" must list both
```

Certbot renews automatically (`certbot renew --dry-run` to check).

`src/.htaccess` is only used by the Apache hosting. On the VPS its rules (404 status for
unknown URLs, the `campagins` redirect and the security headers) are handled by `server.ts`.

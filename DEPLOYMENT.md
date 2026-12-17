# Deploying kai.xyz

## What this is

- A Next.js 16 (App Router) site. Every page is rendered at build time; at runtime `next start` serves those pages and the files in `public/`.
- No database, no API routes, **no environment variables or secrets**.
- Visitors from the United Kingdom get a notice instead of the site (see UK block). The app decides this from the country header the CDN adds; nothing needs setting on Amplify.
- The waitlist and careers forms send data from the visitor's browser to services the Kai team manages. They are not part of the deployment. A form not working on staging is not a deployment issue.

## Requirements

- Node.js **20.9 or newer** (tested on 22.14).
- npm, installing from the committed `package-lock.json` (`npm ci`).
- The build needs the devDependencies (TypeScript and the type packages). Do not set `NODE_ENV=production` before `npm ci`, or use `npm ci --include=dev`.
- The build needs access to the npm registry only.

## Build and run

```sh
npm ci
npm run build          # writes .next/
npm start              # next start: all interfaces, port 3000
PORT=8080 npm start    # any other port
```

- After the build, the server needs `.next/`, `public/`, `node_modules/`, `package.json` and `next.config.mjs`.
- Run it under something that restarts it if it stops (systemd, pm2, a Docker restart policy, or the platform's own process manager).
- Health check: `GET /` returns 200.
- Optional: set `NEXT_TELEMETRY_DISABLED=1` to turn off Next.js's anonymous usage telemetry.
- Do not run `npm run vendor` in the pipeline. It refreshes the local copies of three.js and Lenis in `public/assets/vendor/`, which are committed.

## Branches and environments

| Branch | Deploys to |
| ------ | ---------- |
| `dev`  | staging    |
| `prod` | production |

The build and run commands are the same for both, and nothing needs setting per environment.

Production must be built from the `prod` branch (since 4 December 2026; `main` is no longer deployed). On Amplify, a build of any other branch (such as `dev`) automatically points its link previews (`og:url`, `og:image`) at its own `<branch>.<app id>.amplifyapp.com` address, using Amplify's built-in `AWS_APP_ID` and `AWS_BRANCH` (see `src/lib/seo.ts`). Canonical URLs always point to www.kai.xyz.

**Staging only:** send `X-Robots-Tag: noindex, nofollow` on every response, at the proxy or CDN, to keep staging out of search engines. The app does not send it, because production must stay indexable.

## URLs and redirects

Next handles these itself (see `next.config.mjs`):

- Clean URLs: `/about`, `/careers`, `/careers/<role>`, `/waitlist` and the five legal pages.
- The old site's `.html` addresses redirect permanently (308) to the clean ones, query string kept:
  - `/about.html` → `/about`
  - `/careers/compliance-agent.html` → `/careers/compliance-agent`
  - `/index.html` → `/`
- A trailing slash redirects: `/about/` → `/about`.
- Unknown paths return 404.

**No rewrite rules are needed** in front of the app (no CloudFront function, no nginx `try_files`). Remove the old static site's `/x` → `/x.html` rewrite before pointing it at this app. Left in place, it sends `/about` to `/about.html`, which Next redirects back to `/about`: a redirect loop.

## UK block

Kai must not promote its services to people in the United Kingdom, so `src/proxy.ts` answers every page request from the UK with a short notice (status 451) instead of the page.

- It reads the visitor's country from `CloudFront-Viewer-Country` (CloudFront, which Amplify uses), or from `CF-IPCountry` (Cloudflare) or `X-Vercel-IP-Country` (Vercel). `GB` is blocked.
- The notice is sent with `Cache-Control: private, no-store`, so no cache keeps it.
- The CDN must pass the visitor's country to the app and keep it in the cache key for pages, or a page cached for one visitor can be served to a visitor from the UK. Amplify Hosting does both by default. Behind any other CDN or proxy, set both up.
- Every page response carries `X-Kai-Country`: the country the app was given. `unknown` means the CDN is not passing it, and nobody is blocked.
- Files in `public/` and `/_next/static/` are not blocked (the notice uses the icon and the font).

## Caching and CDN

What the app sends:

| Path | `Cache-Control` | Advice for a CDN |
| ---- | --------------- | ---------------- |
| HTML pages | `s-maxage=31536000` | A CDN that honours `s-maxage` keeps pages for a year. Either invalidate `/*` after every deploy, or set a short TTL for HTML at the CDN (a few minutes). |
| `/_next/static/*` | `public, max-age=31536000, immutable` | File names change with their content; cache as long as you like. |
| `/assets/*`, `/fonts/*`, `/favicon.ico` | `public, max-age=0` | Names stay the same when content changes; keep the TTL short or invalidate on deploy. |
| 404 responses | `private, no-cache, no-store` | Do not cache. |
| UK notice (451) | `private, no-store` | Do not cache. |

HTML responses also carry `Vary: rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept-Encoding`. If the CDN ignores `Vary`, add the `RSC`, `Next-Router-State-Tree`, `Next-Router-Prefetch` and `Next-Router-Segment-Prefetch` request headers to its cache key. The site uses plain links, so such requests are rare, but their responses must never be served in place of a page.

## Production cutover

1. Point www.kai.xyz at the app. Remove the old rewrite rule (see URLs and redirects) and invalidate the CDN.
2. The app serves only its pages and the files in `public/`; nothing else in the repository is reachable.
3. The old hosting served the whole repository, including `apps-script/` and `package-lock.json`. When it is retired, delete those files (or the old bucket's public access) and confirm their old URLs return 404.

## Smoke test after each deploy

1. These return 200:
   - `/`, `/about`, `/careers`, `/waitlist`
   - `/careers/senior-compliance-officer`, `/careers/compliance-agent`, `/careers/chief-financial-officer`
   - `/terms-of-service`, `/privacy-notice`, `/cookie-notice`, `/risk-warning`, `/acceptable-use-policy`
2. `curl -I https://<host>/about.html` returns 308 with `location: /about`.
3. `/assets/documents/privacy_notice.pdf` returns 200 with `Content-Type: application/pdf`.
4. `/nope` returns 404.
5. `curl -sI https://<host>/ | grep -i x-kai-country` shows your own country (for example `PK`). `unknown` means UK visitors are not being blocked.
6. Through a UK VPN, any page returns 451 with the notice "Not available in the United Kingdom".

## Rollback

Deploy the previous commit again, or keep the previous build and switch back to it. There are no data migrations.

## Optional: Docker

A minimal image. The commands are the ones above, but this file has not been tested in Docker.

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
CMD ["npm", "start"]
```

With a `.dockerignore` listing `node_modules`, `.next` and `.git`. For a smaller image, Next's `output: "standalone"` mode is an option. It changes the start command to `node .next/standalone/server.js`, and `public/` and `.next/static/` must be copied next to it, so ask before switching.

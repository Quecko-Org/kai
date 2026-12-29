// Security headers (SEO & GEO doc, task 14), sent with every page.
//
// The Content-Security-Policy lists everything the site loads, and nothing
// else may load:
//  - the site's own files: scripts, styles, fonts, images, video, the hero's
//    terrain data;
//  - inline scripts and styles: Next.js writes the page data as inline
//    scripts, and the pages and their scripts set inline styles. The pages are
//    built once and cached, so per-request nonces are not an option;
//  - Cloudflare Turnstile, the captcha on the job application form (a script
//    and a frame from challenges.cloudflare.com);
//  - Google Apps Script, which the waitlist and application forms send to
//    (script.google.com, which answers from script.googleusercontent.com);
//  - blob: and data: for the video and images the page scripts build in the
//    browser.
// There are no analytics on the site today. When a tool is added (Google
// Analytics, for one), its addresses have to be added to script-src and
// connect-src here, or the browser will block it.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' https://script.google.com https://script.googleusercontent.com https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const SECURITY_HEADERS = [
  // HTTPS only, for a year. This host only: no includeSubDomains and no
  // preload, which would also bind every other *.kai.xyz address.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // No other site may show these pages in a frame (clickjacking). The CSP's
  // frame-ancestors says the same to current browsers; this is for older ones.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // `next dev` needs eval and a websocket for hot reload, so the policy is
  // for built sites only (staging and production).
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: CSP }] : []),
];

// Staging must stay out of search engines. Amplify sets AWS_BRANCH while it
// builds: the staging branch (dev) sends X-Robots-Tag on every page it serves.
// Named branches only, so that the live site, whatever its branch is called,
// can never be marked noindex by this.
const STAGING_BRANCHES = ["dev"];
const IS_STAGING = STAGING_BRANCHES.includes(process.env.AWS_BRANCH ?? "");

// The bare domain (SEO & GEO doc, task 2). Every address asked for on
// https://kai.xyz is sent for good (301) to the same path on
// https://www.kai.xyz. That is done in src/proxy.ts. The redirects below run
// before it, so on the bare domain they answer with the final www address
// themselves: an old address there (kai.xyz/about.html) is then still one hop,
// not two. The domain a visitor asked for reaches the app as Host, or as
// X-Forwarded-Host when a CDN passes the request on, so both are checked.
const BARE_HOST = "kai\\.xyz";
const WWW = "https://www.kai.xyz";
const ON_BARE_HOST = [
  [{ type: "host", value: BARE_HOST }],
  [{ type: "header", key: "x-forwarded-host", value: BARE_HOST }],
];

// The old site's URLs and the renamed job (see redirects() below).
const MOVED = [
  // The first Careers role was renamed (17 Dec 2026): Chief Compliance
  // Officer (CCO) became Senior Compliance Officer. Its old address, with
  // and without the old site's .html, goes straight to the new one. 301 was
  // asked for by name, hence statusCode and not `permanent` (which is 308).
  // These come before the general .html rule so the old .html address is
  // one hop, not two.
  {
    source: "/careers/chief-compliance-officer",
    destination: "/careers/senior-compliance-officer",
    statusCode: 301,
  },
  {
    source: "/careers/chief-compliance-officer.html",
    destination: "/careers/senior-compliance-officer",
    statusCode: 301,
  },
  // The old site's URLs ended in .html (about.html, privacy-notice.html...).
  { source: "/index.html", destination: "/", permanent: true },
  { source: "/:path+.html", destination: "/:path+", permanent: true },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standard Next.js server build: `npm run build` writes .next/ and
  // `npm start` (next start, port 3000 unless PORT is set) serves the site.
  // Every page is still rendered once at build time; the two forms talk to
  // Google Apps Script from the browser, so the server only hands out pages.

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...SECURITY_HEADERS,
          ...(IS_STAGING ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
    ];
  },

  // Anything still pointing at an old address, such as search results, shared
  // links or emails, is sent to the new one for good.
  async redirects() {
    return [
      // on the bare domain: straight to the final www address
      ...ON_BARE_HOST.flatMap((has) =>
        MOVED.map((rule) => ({
          source: rule.source,
          has,
          destination: WWW + rule.destination,
          statusCode: 301,
        })),
      ),
      ...MOVED,
    ];
  },
};

export default nextConfig;

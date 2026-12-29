import { NextResponse, type NextRequest } from "next/server";

// UK geo-blocking (V1 fixes doc, N9). Kai must not promote its crypto asset
// services to people in the United Kingdom (FCA financial promotions regime),
// and the client chose geo-blocking over a pop-up, for the UK only (3 Dec 2026).
//
// The CDN in front of the app says which country a visitor is in: CloudFront,
// which Amplify uses, sends CloudFront-Viewer-Country. The other two headers
// cover Cloudflare and Vercel, should the site ever move. A visitor from the UK
// gets the notice below instead of the page, with status 451 ("unavailable for
// legal reasons"). Every page answers with X-Kai-Country, the country the app
// was given, so a deploy can be checked from anywhere (see DEPLOYMENT.md): if
// it says "unknown", the CDN is not passing the country and nobody is blocked.

// The bare domain (SEO & GEO doc, task 2). https://kai.xyz served the same
// pages as https://www.kai.xyz, so search engines kept both. Every address
// asked for on kai.xyz, pages and files alike, is now sent for good (301) to
// the same path on www.kai.xyz, query string kept, in one step. The domain a
// visitor asked for reaches the app as Host, or as X-Forwarded-Host when a CDN
// passes the request on. The redirect is never stored by a CDN, so it can
// never be handed to someone who asked for www. (Old .html addresses on the
// bare domain are answered by next.config.mjs, which runs first.)
const BARE_HOST = "kai.xyz";
const WWW = "https://www.kai.xyz";

function askedHosts(request: NextRequest): string[] {
  return [request.headers.get("x-forwarded-host"), request.headers.get("host")]
    .filter((h): h is string => !!h)
    .map((h) => h.split(",")[0].trim().toLowerCase().replace(/:\d+$/, ""));
}

const BLOCKED = new Set(["GB"]);
const COUNTRY_HEADERS = ["cloudfront-viewer-country", "cf-ipcountry", "x-vercel-ip-country"];

// The notice text is the compliance reviewer's (V1 fixes doc, N9). It is a
// page of its own, so it needs nothing from the app but the icon and the font.
const NOTICE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Kai | Not available in the United Kingdom</title>
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<style>
@font-face{font-family:"Clash Grotesk";src:url("/fonts/ClashGrotesk-400.otf") format("opentype");font-weight:400;font-display:swap}
@font-face{font-family:"Clash Grotesk";src:url("/fonts/ClashGrotesk-500.otf") format("opentype");font-weight:500;font-display:swap}
html,body{margin:0;min-height:100%;background:#041820;color:#dcebec}
body{display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;box-sizing:border-box;font:400 17px/1.55 "Clash Grotesk",system-ui,sans-serif}
main{max-width:560px}
img{display:block;width:40px;height:40px;margin-bottom:32px}
h1{font-weight:500;font-size:28px;line-height:1.2;margin:0 0 16px}
p{margin:0;opacity:.8}
</style>
</head>
<body>
<main>
<img src="/icon.svg" alt="Kai">
<h1>Not available in the United Kingdom</h1>
<p>Coin Bridge AG does not market to or serve clients from the United Kingdom. This website and its content are intended for people outside of the United Kingdom. The information provided is not directed at or intended for distribution to, or use by, anyone located within the UK. The financial products and services mentioned on this website are not eligible for the UK.</p>
</main>
</body>
</html>
`;

export function proxy(request: NextRequest) {
  if (askedHosts(request).includes(BARE_HOST)) {
    return new Response(null, {
      status: 301,
      headers: {
        location: WWW + request.nextUrl.pathname + request.nextUrl.search,
        "cache-control": "private, no-store",
      },
    });
  }

  const seen = COUNTRY_HEADERS.map((h) => request.headers.get(h)?.trim().toUpperCase()).filter(Boolean) as string[];

  if (seen.some((c) => BLOCKED.has(c))) {
    return new Response(request.method === "HEAD" ? null : NOTICE, {
      status: 451,
      headers: {
        "content-type": "text/html; charset=utf-8",
        // never stored, so a CDN cannot hand the notice to anyone else
        "cache-control": "private, no-store",
        "x-robots-tag": "noindex",
        "x-kai-country": seen[0],
      },
    });
  }

  const res = NextResponse.next();
  res.headers.set("x-kai-country", seen[0] ?? "unknown");
  return res;
}

export const config = {
  // every page; not the files the notice itself loads (the icon, the font), the
  // app's own scripts and styles, or the other files in public/
  matcher: [
    "/((?!_next/static|_next/image|assets/|fonts/|favicon\.ico|icon\.svg|apple-touch-icon\.png|robots\.txt|sitemap\.xml).*)",
    // and, on the bare domain only, every address, files included: all of it
    // moves to www (these must be written out here, Next.js reads them at build)
    { source: "/:path*", has: [{ type: "host", value: "kai\\.xyz" }] },
    { source: "/:path*", has: [{ type: "header", key: "x-forwarded-host", value: "kai\\.xyz" }] },
  ],
};

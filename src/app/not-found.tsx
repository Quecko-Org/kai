import type { Metadata } from "next";
import KaiLogo from "@/components/icons/KaiLogo";

// The 404 page (SEO & GEO doc, task 12): Kai's own page instead of the bare
// Next.js one, with links back to the homepage and the main pages. Next.js
// keeps the 404 status and adds <meta name="robots" content="noindex"> itself.
//
// It serves every address the site does not have, so it sits above both
// designs and may not import either stylesheet: a stylesheet imported here is
// loaded with every page of the site, and the homepage's and the inner pages'
// stylesheets must never meet (see the note in (home)/layout.tsx). Its few
// rules are therefore in the page itself, like the UK notice in proxy.ts,
// which it matches. Plain links, as everywhere on the site.

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Go back to the Kai homepage.",
};

const CSS = `
@font-face{font-family:"Clash Grotesk";src:url("/fonts/ClashGrotesk-400.otf") format("opentype");font-weight:400;font-display:swap}
@font-face{font-family:"Clash Grotesk";src:url("/fonts/ClashGrotesk-500.otf") format("opentype");font-weight:500;font-display:swap}
@font-face{font-family:"Clash Display";src:url("/fonts/ClashDisplay-600.woff2") format("woff2");font-weight:600;font-display:swap}
html,body{margin:0;min-height:100%;background:#041820;color:#dcebec}
body{font:400 17px/1.55 "Clash Grotesk","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
.nf{box-sizing:border-box;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;padding:28px clamp(20px,4vw,76px) 40px;background:radial-gradient(120% 80% at 50% 100%,#0f4a50 0%,#062028 45%,#041820 75%)}
.nf a{color:inherit}
.nf__logo{display:inline-flex;align-self:flex-start;color:#f4f2f0;border-radius:6px}
.nf__logo svg{display:block;width:94px;height:51px}
.nf__body{flex:1;display:flex;flex-direction:column;justify-content:center;max-width:620px;padding:48px 0}
.nf__code{margin:0 0 18px;font-size:14px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#9cbec3}
.nf h1{margin:0 0 18px;font-family:"Clash Display","Clash Grotesk",sans-serif;font-weight:600;font-size:clamp(40px,6vw,76px);line-height:1.04;letter-spacing:-.01em;color:#f4f2f0}
.nf__text{margin:0 0 34px;max-width:46ch;color:#c0d4d7}
.nf__btn{align-self:flex-start;display:inline-flex;align-items:center;gap:12px;padding:15px 22px;border-radius:5px;background:#f4f2f0;color:#041820!important;font-weight:500;font-size:15px;text-decoration:none;transition:background-color .3s ease}
.nf__btn:hover{background:#c0d4d7}
.nf__links{display:flex;flex-wrap:wrap;gap:10px 28px;margin:44px 0 0;padding:22px 0 0;border-top:1px solid rgba(220,235,236,.16);font-size:15px}
.nf__links a{color:#c0d4d7;text-decoration:none;transition:color .25s ease}
.nf__links a:hover{color:#f4f2f0;text-decoration:underline;text-underline-offset:4px}
.nf a:focus-visible{outline:2px solid #9cbec3;outline-offset:4px}
`;

export default function NotFound() {
  return (
    <main className="nf">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a className="nf__logo" href="/" aria-label="Kai home">
        <KaiLogo />
      </a>
      <div className="nf__body">
        <p className="nf__code">404</p>
        <h1>Page not found</h1>
        <p className="nf__text">
          The page you are looking for does not exist or has moved. The links below lead back to Kai.
        </p>
        <a className="nf__btn" href="/">
          Back to the homepage
        </a>
        <nav className="nf__links" aria-label="Pages">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/careers">Careers</a>
          <a href="/waitlist">Become the First</a>
        </nav>
      </div>
    </main>
  );
}

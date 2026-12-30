// The homepage's behaviour layer, in the order the client handover actually
// executes it. In the handover the classic scripts are inline, so they run
// while the page is parsed, in document order; the three module scripts are
// deferred by the browser and only run after parsing ends, in their own
// document order. So every classic script runs before any module, and this
// list reproduces exactly that.
//
// Order is load-bearing:
//   - the classic scripts share one global scope (06-main defines DU(),
//     agentH() and others that later files call), so they cannot be imported
//     as ES modules;
//   - 04-video-url must run before 06-main, which calls window.__vidURL();
//   - Lenis must exist before 06-main, which does `window.Lenis && new Lenis()`;
//   - the modules resolve "three" through the import map in the page.
//
// Two things from the handover are deliberately not here: the spacing overlay
// and the design-grid keyboard shortcut, both design-review tools that any
// visitor could switch on by pressing "s" or "g".

import type { PageScript } from "@/components/PageScripts";

export const HOME_SCRIPTS: PageScript[] = [
  // Not in the handover: starts the hero's land being worked out in a worker
  // (phero-build.js), so the page is not held up while it is computed (team
  // feedback doc, task 8). First, so the worker has the whole time the other
  // scripts take to load; phero.js collects the result.
  { src: "/assets/home/00-hero-build.js" },
  // Classic scripts, in document order.
  { src: "/assets/home/01-nav-dropdowns.js" },
  { src: "/assets/home/02-frame-safety.js" },
  { src: "/assets/home/04-video-url.js" },
  // Smooth scrolling. The handover loaded this from cdn.jsdelivr.net; this is
  // the same file, served by the site (see scripts/vendor.mjs).
  { src: "/assets/vendor/lenis-1.1.13/lenis.min.js" },
  { src: "/assets/home/06-main.js" },
  { src: "/assets/home/11-ui-screens.js" },
  { src: "/assets/home/12-header-flight.js" },
  { src: "/assets/home/14-cursor.js" },
  { src: "/assets/home/15-data-href.js" },
  { src: "/assets/home/16-menu-reveal.js" },
  { src: "/assets/home/17-phone-dots.js" },
  { src: "/assets/home/18-phone-active.js" },
  { src: "/assets/home/19-phone-ai-note.js" },
  { src: "/assets/home/20-phone-card-icons.js" },
  { src: "/assets/home/21-posts-indicator.js" },
  { src: "/assets/home/22-video-preload.js" },
  { src: "/assets/home/23-biz-dots.js" },
  { src: "/assets/home/24-agent-resize.js" },
  { src: "/assets/home/25-footer-social.js" },
  { src: "/assets/home/26-header-offset.js" },
  { src: "/assets/home/28-bubble.js" },
  { src: "/assets/home/29-bubble-font.js" },
  { src: "/assets/home/30-agent-prime.js" },
  { src: "/assets/home/31-desktop-fit.js" },
  // Module scripts, after every classic one. phero.js comes first (V1 fixes
  // doc, N1): it draws the hero and adds html.phero-ready, which is what lifts
  // the loading screen. The other two draw scenes further down the page; none
  // of the three uses anything from another.
  { src: "/assets/phero.js", module: true },
  { src: "/assets/home/08-card-scenes.js", module: true },
  { src: "/assets/home/10-globe.js", module: true },
];

/** three.js itself, which the hero imports as "three". */
export const THREE_SRC = "/assets/vendor/three-0.170.0/three.module.js";

/** The three.js add-ons 08-card-scenes.js imports (the second is imported by
 *  the first), so the page can fetch them ahead of time: they are otherwise
 *  only found once that script has loaded, one after the other. */
export const THREE_ADDONS = [
  "/assets/vendor/three-0.170.0/addons/lights/RectAreaLightUniformsLib.js",
  "/assets/vendor/three-0.170.0/addons/lights/RectAreaLightTexturesLib.js",
  "/assets/vendor/three-0.170.0/addons/geometries/RoundedBoxGeometry.js",
];

// Resolves the bare "three" imports in the module scripts. The handover pointed
// these at cdn.jsdelivr.net; the files here are byte-identical copies of the
// same version, served by the site (see scripts/vendor.mjs).
export const IMPORT_MAP = JSON.stringify({
  imports: {
    three: THREE_SRC,
    "three/addons/": "/assets/vendor/three-0.170.0/addons/",
  },
});

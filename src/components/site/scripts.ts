import type { PageScript } from "@/components/PageScripts";

// The inner pages' behaviour layer: the handover's kai.js (header and mobile
// menu, custom cursor, button hover glow, reveals, FAQ, footer wordmark and
// so on). The handover loads it with `defer`; PageScripts runs it once React
// has hydrated the page. See public/assets/site/kai.js for the one change.
export const SITE_SCRIPTS: PageScript[] = [
  { src: "/assets/site/kai.js" },
  // the homepage footer's social-button hover (see footer.css)
  { src: "/assets/site/footer-social.js" },
];

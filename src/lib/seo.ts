import type { Metadata } from "next";

/** The address link previews (og:url, og:image) point at. Social sites fetch
 *  the image from there, so it has to be the site this build is served on.
 *  Amplify sets AWS_APP_ID and AWS_BRANCH while it builds: a branch that is
 *  not live (such as dev) is served at <branch>.<app id>.amplifyapp.com, so its
 *  previews point there. prod (the live site since 4 Dec 2026), main (the live
 *  branch before it), and any build outside Amplify use the live site.
 *  Canonical URLs stay on www.kai.xyz everywhere (metadataBase in the root
 *  layout), so search engines never treat the dev site as its own. */
const LIVE_BRANCHES = ["prod", "main"];

function shareBase(): string {
  const app = process.env.AWS_APP_ID;
  const branch = process.env.AWS_BRANCH;
  if (!app || !branch || LIVE_BRANCHES.includes(branch)) return "https://www.kai.xyz";
  return `https://${branch.toLowerCase().replace(/[^a-z0-9-]/g, "-")}.${app}.amplifyapp.com`;
}

const SHARE_BASE = shareBase();

/** The share image (1200x630) from the client, 3 Dec 2026. A new file name
 *  rather than the old og-ai-era.png, so sites that cached the old preview
 *  by its URL pick up the new one. Saved as a JPEG (23 KB, quality 90; the
 *  client's PNG was 374 KB and fully opaque): WhatsApp leaves out preview
 *  images over roughly 300 KB. */
export const SHARE_IMAGE = {
  url: SHARE_BASE + "/assets/kai-preview.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

/** The Open Graph tags for one page (path: "/about"). Next.js does not merge a
 *  page's openGraph into its layout's: the page's object replaces the whole
 *  thing, image included. So every page builds the full set here. Twitter
 *  falls back to these, with the large-image card set in the root layout. */
export function openGraph(title: string, description: string, path: string): Metadata["openGraph"] {
  return { type: "website", siteName: "Kai", locale: "en_US", title, description, url: SHARE_BASE + path, images: [SHARE_IMAGE] };
}

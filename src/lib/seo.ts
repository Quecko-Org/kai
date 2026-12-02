import type { Metadata } from "next";

/** The live site's share image (1200x630), kept at the URL the live pages
 *  already use, so links shared before the move keep their preview. */
export const SHARE_IMAGE = { url: "/assets/og-ai-era.png", width: 1200, height: 630, type: "image/png" };

/** The Open Graph tags for one page. Next.js does not merge a page's
 *  openGraph into its layout's: the page's object replaces the whole thing,
 *  image included. So every page builds the full set here. Twitter falls back
 *  to these, with the large-image card set in the root layout. */
export function openGraph(title: string, description: string, url: string): Metadata["openGraph"] {
  return { type: "website", siteName: "Kai", locale: "en_US", title, description, url, images: [SHARE_IMAGE] };
}

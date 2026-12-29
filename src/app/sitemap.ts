import type { MetadataRoute } from "next";
import { PAGE_PATHS, canonical } from "@/lib/seo";

// /sitemap.xml: the 12 canonical URLs (SEO & GEO doc, task 6), always on
// https://www.kai.xyz, with no trailing slash and no .html. The list is the
// same one the pages take their titles from (lib/seo.ts), so a page added
// there is listed here too. Written once, at build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_PATHS.map((path) => ({ url: canonical(path) }));
}

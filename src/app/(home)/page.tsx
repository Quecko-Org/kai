import type { Metadata } from "next";
import { preload } from "react-dom";
import Agents from "@/components/home/Agents";
import Business from "@/components/home/Business";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Join from "@/components/home/Join";
import Kailo from "@/components/home/Kailo";
import PageChrome from "@/components/home/PageChrome";
import Personal from "@/components/home/Personal";
import Security from "@/components/home/Security";
import WebMobile from "@/components/home/WebMobile";
import JsonLd from "@/components/JsonLd";
import PageScripts from "@/components/PageScripts";
import { LAND_BITS } from "@/components/home/landBits";
import {
  HOME_SCRIPTS,
  IMPORT_MAP,
  THREE_ADDONS,
  THREE_SRC,
} from "@/components/home/scripts";
import { versioned, versionedScripts } from "@/lib/asset-version";
import { pageMetadata } from "@/lib/seo";
import { FAQ_PAGE, ORGANIZATION, WEBSITE } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata("/");

export default function HomePage() {
  // In the handover these scripts were inline, so they cost no requests. As
  // files they would otherwise download one after another, since PageScripts
  // only starts each when the last has run. Preloading lets them all download
  // in parallel at page load; execution order is still PageScripts' job.
  // Module scripts are left out on purpose: a modulepreload is hoisted into
  // <head>, ahead of the import map in the body, and a module fetch that starts
  // before the import map makes the browser discard the map, which would break
  // every `import "three"`.
  const scripts = versionedScripts(HOME_SCRIPTS);
  for (const script of scripts) {
    if (!script.module) preload(script.src, { as: "script" });
  }
  // The hero and three.js do start downloading with the page (V1 fixes doc,
  // N1), through a plain preload with crossorigin rather than a modulepreload:
  // it fetches only the file and resolves no imports, so it cannot get ahead
  // of the import map, and the module script then takes the file from it.
  preload(versioned("/assets/phero.js"), { as: "script", crossOrigin: "anonymous" });
  preload(THREE_SRC, { as: "script", crossOrigin: "anonymous" });
  // The two scenes further down the page and the three.js add-ons they import
  // are fetched the same way (team feedback doc, task 8): they can then run
  // while the hero's land is still being worked out, behind the loading
  // screen, rather than a moment after the hero has appeared, where each made
  // the page stutter. At low priority, so they never hold up the hero's files.
  const later = [
    ...scripts.filter((s) => s.module && !s.src.includes("/phero.js")).map((s) => s.src),
    ...THREE_ADDONS,
  ];
  for (const src of later) {
    preload(src, { as: "script", crossOrigin: "anonymous", fetchPriority: "low" });
  }

  return (
    <>
      {/* Structured data for search engines and AI search (SEO & GEO doc,
          task 5): who Kai is, the site, and the six questions of the FAQ
          section. */}
      <JsonLd data={ORGANIZATION} />
      <JsonLd data={WEBSITE} />
      <JsonLd data={FAQ_PAGE} />
      <PageChrome />
      {/* The page's main content as one landmark (SEO & GEO doc, task 3); the
          header and footer are outside it, in the layout. */}
      <main id="main">
        <Hero />
        <Agents />
        <Kailo />
        <Personal />
        <Business />
        <Security />
        <WebMobile />
        <Faq />
        <Join />
      </main>

      {/* Resolves the bare "three" specifier for the module scripts. It has to
          be in the document before any of them load. */}
      <script
        type="importmap"
        dangerouslySetInnerHTML={{ __html: IMPORT_MAP }}
      />
      {/* The particle globe reads this bitmap straight out of the DOM, so it
          has to be inline rather than fetched. */}
      <script
        type="text/plain"
        id="landBits"
        dangerouslySetInnerHTML={{ __html: LAND_BITS }}
      />
      {/* The hero's terrain, baked (see public/assets/phero-build.js): the file for
          this screen width starts downloading with the page. */}
      <link
        rel="preload"
        href="/assets/home/terrain-d.bin"
        as="fetch"
        crossOrigin="anonymous"
        media="(min-width: 760px)"
      />
      <link
        rel="preload"
        href="/assets/home/terrain-m.bin"
        as="fetch"
        crossOrigin="anonymous"
        media="(max-width: 759px)"
      />
      <PageScripts scripts={scripts} />
    </>
  );
}

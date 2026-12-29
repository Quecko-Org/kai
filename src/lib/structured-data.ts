import { FAQ } from "@/content/faq";
import type { Job } from "@/content/jobs";
import { PAGES, SITE, canonical, type PagePath } from "@/lib/seo";

// Structured data (schema.org JSON-LD) for search engines and AI search
// (SEO & GEO doc, task 5, 22 Dec 2026). Every URL in it is the canonical
// https://www.kai.xyz one, on every build. Rendered with components/JsonLd.

const CONTEXT = "https://schema.org";

/** Homepage. Text and profiles exactly as given in the doc; sameAs lists only
 *  X and LinkedIn for now. */
export const ORGANIZATION = {
  "@context": CONTEXT,
  "@type": "Organization",
  name: "Kai",
  alternateName: "Kai platform",
  url: SITE,
  logo: SITE + "/assets/kai-logo.png",
  legalName: "Coin Bridge AG",
  sameAs: ["https://x.com/KaiPlatform", "https://www.linkedin.com/company/kaiplatform"],
};

/** Homepage. */
export const WEBSITE = {
  "@context": CONTEXT,
  "@type": "WebSite",
  name: "Kai",
  url: SITE,
};

/** Homepage: the six questions of "Questions about Kai platform", the same
 *  text the section shows (content/faq.ts). */
export const FAQ_PAGE = {
  "@context": CONTEXT,
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/** Inner pages: the trail from the homepage to this page, one step per path
 *  segment (Home > Careers > Senior Compliance Officer). */
export function breadcrumbs(path: PagePath) {
  const parts = path.split("/").filter(Boolean);
  const trail: PagePath[] = ["/"];
  parts.forEach((_, i) => trail.push(("/" + parts.slice(0, i + 1).join("/")) as PagePath));
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: PAGES[p].crumb,
      item: canonical(p),
    })),
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Job pages: the role as shown on the page. The description is the page's
 *  own sections, as HTML. The hiring organisation is Coin Bridge AG (as the
 *  doc specifies). A role without a confirmed location has no jobLocation
 *  (the CFO role, for now). */
export function jobPosting(job: Job) {
  const description = job.sections
    .map(
      (s) =>
        `<h2>${esc(s.heading)}</h2>` +
        (s.paragraphs ?? []).map((p) => `<p>${esc(p)}</p>`).join("") +
        (s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : ""),
    )
    .join("");
  return {
    "@context": CONTEXT,
    "@type": "JobPosting",
    title: job.title,
    description,
    datePosted: job.datePosted,
    employmentType: job.employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: "Coin Bridge AG",
      sameAs: SITE,
      logo: SITE + "/assets/kai-logo.png",
    },
    ...(job.place
      ? {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: job.place.locality,
              addressCountry: job.place.country,
            },
          },
        }
      : {}),
    url: canonical(`/careers/${job.slug}`),
  };
}

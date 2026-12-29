import type { Metadata } from "next";

/** The canonical site. Canonical URLs, the sitemap and structured data always
 *  use it, on every build, so search engines never treat a staging build as a
 *  site of its own. */
export const SITE = "https://www.kai.xyz";

/** The address link previews (og:url, og:image) point at. Social sites fetch
 *  the image from there, so it has to be the site this build is served on.
 *  Amplify sets AWS_APP_ID and AWS_BRANCH while it builds: a branch that is
 *  not live (such as dev) is served at <branch>.<app id>.amplifyapp.com, so its
 *  previews point there. prod (the live site since 4 Dec 2026), main (the live
 *  branch before it), and any build outside Amplify use the live site. */
const LIVE_BRANCHES = ["prod", "main"];

function shareBase(): string {
  const app = process.env.AWS_APP_ID;
  const branch = process.env.AWS_BRANCH;
  if (!app || !branch || LIVE_BRANCHES.includes(branch)) return SITE;
  return `https://${branch.toLowerCase().replace(/[^a-z0-9-]/g, "-")}.${app}.amplifyapp.com`;
}

const SHARE_BASE = shareBase();

/** The two approved share images (1200x630 JPEG, SEO & GEO doc, task 4,
 *  22 Dec 2026), served by the site itself. Every page uses the default one
 *  except the Careers pages. */
const IMAGES = {
  default: {
    url: SHARE_BASE + "/assets/kai-preview.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Kai - Financial services built for the AI era.",
  },
  careers: {
    url: SHARE_BASE + "/assets/kai-careers-preview.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Careers at Kai - Build the future of finance at Kai.",
  },
};

/** What the root layout falls back to (the 404 page, for one). */
export const SHARE_IMAGE = IMAGES.default;

type PageSeo = {
  /** The <title>, used as is. */
  title: string;
  /** The meta description; og:description and twitter:description repeat it. */
  description: string;
  /** og:title and twitter:title. */
  social: string;
  image: keyof typeof IMAGES;
  /** The page's name in its breadcrumb trail. */
  crumb: string;
};

/** Title, description and social copy for the 12 live pages, word for word
 *  from the appendix of the SEO & GEO doc (22 Dec 2026). Do not reword: every
 *  title is at most 60 characters and every description at most 155. */
export const PAGES = {
  "/": {
    title: "Kai | Unified Finance for Fiat and Crypto in the AI Era",
    description:
      "Kai is building Kai platform: fiat, crypto and stocks in one account, with one balance and Kailo, the Kai agent, built in. Become the First.",
    social: "Kai | Unified Finance for Fiat and Crypto in the AI Era",
    image: "default",
    crumb: "Home",
  },
  "/about": {
    title: "About Kai | The Team Building Unified Finance for the AI Age",
    description:
      "Meet Kai and the team behind Kai platform, the financial layer in development that brings fiat and crypto into one account, with people in control.",
    social: "About Kai | Unified Finance for the AI Age",
    image: "default",
    crumb: "About",
  },
  "/careers": {
    title: "Careers at Kai | Open Roles in Compliance and Finance",
    description:
      "See the open positions at Kai, including Senior Compliance Officer, Compliance Agent and Chief Financial Officer. Read each role and apply on the site.",
    social: "Careers at Kai | Open Positions",
    image: "careers",
    crumb: "Careers",
  },
  "/careers/senior-compliance-officer": {
    title: "Senior Compliance Officer, Limassol Cyprus | Kai Careers",
    description:
      "Senior Compliance Officer at Kai, Limassol, Cyprus (hybrid), full-time. Help build compliance for a unified finance platform. Apply on the site.",
    social: "Senior Compliance Officer | Kai Careers",
    image: "careers",
    crumb: "Senior Compliance Officer",
  },
  "/careers/compliance-agent": {
    title: "Compliance Agent Job in Limassol, Cyprus | Kai Careers",
    description:
      "Compliance Agent at Kai, Limassol, Cyprus (hybrid), full-time, reporting to the Senior Compliance Officer. See the requirements and apply on the site.",
    social: "Compliance Agent | Kai Careers",
    image: "careers",
    crumb: "Compliance Agent",
  },
  "/careers/chief-financial-officer": {
    title: "Chief Financial Officer (CFO) Job | Kai Careers",
    description:
      "Chief Financial Officer (CFO) at Kai. Full-time, permanent, reporting to the Co-CEOs. See the role and apply on the site.",
    social: "Chief Financial Officer (CFO) | Kai Careers",
    image: "careers",
    crumb: "Chief Financial Officer (CFO)",
  },
  "/waitlist": {
    title: "Become the First | Join the Kai Waitlist",
    description:
      "Join the Kai waitlist with Become the First to hear when Kai platform opens. One account for fiat, crypto and stocks is in the making.",
    social: "Become the First | Join the Kai Waitlist",
    image: "default",
    crumb: "Become the First",
  },
  "/terms-of-service": {
    title: "Terms of Service | Kai",
    description:
      "Read the Terms of Service of Coin Bridge AG for the Kai website, including the conditions for using the site and the waitlist.",
    social: "Terms of Service | Kai",
    image: "default",
    crumb: "Terms of Service",
  },
  "/privacy-notice": {
    title: "Privacy Notice | Kai",
    description:
      "How Coin Bridge AG collects, uses, shares and protects personal data on the Kai website, and the rights of data subjects under the Privacy Notice.",
    social: "Privacy Notice | Kai",
    image: "default",
    crumb: "Privacy Notice",
  },
  "/cookie-notice": {
    title: "Cookie Notice | Kai",
    description:
      "Which cookies and similar technologies the Kai website uses, what they do, and how cookie preferences can be managed, as explained in the Cookie Notice.",
    social: "Cookie Notice | Kai",
    image: "default",
    crumb: "Cookie Notice",
  },
  "/risk-warning": {
    title: "Risk Warning | Kai",
    description:
      "Risk Warning for the Kai website. Kai is not a bank. Digital assets are high risk and can lose some or all of their value. Not investment advice.",
    social: "Risk Warning | Kai",
    image: "default",
    crumb: "Risk Warning",
  },
  "/acceptable-use-policy": {
    title: "Acceptable Use Policy | Kai",
    description:
      "The Acceptable Use Policy of Coin Bridge AG: permitted and prohibited uses of the Kai website, and the activities that are not allowed.",
    social: "Acceptable Use Policy | Kai",
    image: "default",
    crumb: "Acceptable Use Policy",
  },
} as const satisfies Record<string, PageSeo>;

export type PagePath = keyof typeof PAGES;

/** The 12 canonical URLs, in the order the sitemap and llms.txt list them. */
export const PAGE_PATHS = Object.keys(PAGES) as PagePath[];

/** A page's canonical URL: no trailing slash, the homepage included. */
export const canonical = (path: string) => SITE + (path === "/" ? "" : path);

/** Everything in <head> that describes one page: title, description,
 *  canonical, Open Graph and Twitter. Next.js does not merge a page's
 *  openGraph or twitter into its layout's (the page's object replaces the
 *  whole thing), so each page gets the full set from here. */
export function pageMetadata(path: PagePath): Metadata {
  const page = PAGES[path];
  const image = IMAGES[page.image];
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Kai",
      locale: "en_US",
      title: page.social,
      description: page.description,
      url: SHARE_BASE + (path === "/" ? "" : path),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.social,
      description: page.description,
      images: [{ url: image.url, alt: image.alt, width: image.width, height: image.height }],
    },
  };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standard Next.js server build: `npm run build` writes .next/ and
  // `npm start` (next start, port 3000 unless PORT is set) serves the site.
  // Every page is still rendered once at build time; the two forms talk to
  // Google Apps Script from the browser, so the server only hands out pages.

  // The old site's URLs ended in .html (about.html, careers/compliance-agent.html,
  // privacy-notice.html...). Anything still pointing at them, such as search
  // results, shared links or emails, is sent to the new address for good.
  async redirects() {
    return [
      // The first Careers role was renamed (17 Dec 2026): Chief Compliance
      // Officer (CCO) became Senior Compliance Officer. Its old address, with
      // and without the old site's .html, goes straight to the new one. 301 was
      // asked for by name, hence statusCode and not `permanent` (which is 308).
      // These come before the general .html rule so the old .html address is
      // one hop, not two.
      {
        source: "/careers/chief-compliance-officer",
        destination: "/careers/senior-compliance-officer",
        statusCode: 301,
      },
      {
        source: "/careers/chief-compliance-officer.html",
        destination: "/careers/senior-compliance-officer",
        statusCode: 301,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path+.html", destination: "/:path+", permanent: true },
    ];
  },
};

export default nextConfig;

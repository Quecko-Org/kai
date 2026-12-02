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
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path+.html", destination: "/:path+", permanent: true },
    ];
  },
};

export default nextConfig;

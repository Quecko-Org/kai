/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export. Every page here is static content; the two forms talk to
  // Google Apps Script from the browser, so nothing needs a Node server. This
  // runs on any host, including the current S3 + CloudFront setup.
  output: "export",

  // trailingSlash is deliberately left off. The export then writes
  //   out/about.html, out/careers.html, out/careers/<slug>.html
  // which is exactly the file layout the site has today, so the existing URLs
  // and the CloudFront rewrite keep working and nothing needs redirecting.

  // next/image's optimiser needs a server, which a static export does not have.
  images: { unoptimized: true },
};

export default nextConfig;

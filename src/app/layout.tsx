import type { Metadata, Viewport } from "next";
import { SHARE_IMAGE } from "@/lib/seo";

// No stylesheet is imported here on purpose. The handover is two designs with
// two conflicting stylesheets, so each route group loads its own; see the note
// in src/app/(home)/layout.tsx.

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kai.xyz"),
  // Every page sets its own title, description, Open Graph and Twitter tags
  // from lib/seo.ts; these are the fallback (the 404 page, for one).
  title: { default: "Kai", template: "%s | Kai" },
  description: "Financial services built for the AI era.",
  openGraph: { type: "website", siteName: "Kai", locale: "en_US", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image" },
  // the client's favicon set (public/): .ico for older browsers and as the
  // fallback, the SVG for current ones, and the 180px PNG for iPhone home screens
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3f2ef",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The handover's scripts add classes to <html> (js, has-kcur,
    // phero-ready); "js" lands before React hydrates, which is expected.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The two faces that render above the fold; the rest load from the
            @font-face rules in each design's stylesheet. */}
        <link
          rel="preload"
          href="/fonts/ClashGrotesk-400.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ClashDisplay-600.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

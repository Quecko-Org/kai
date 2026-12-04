import { preload } from "react-dom";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import PageScripts from "@/components/PageScripts";
import { SITE_SCRIPTS } from "@/components/site/scripts";
import { versionedScripts } from "@/lib/asset-version";
import WaitlistDialog from "@/components/waitlist/WaitlistDialog";
// See the note in the homepage layout: the two designs must not share a
// stylesheet. This one covers the waitlist, About, Careers and the legal pages.
import "./site.css";
import "@/components/waitlist/waitlist.css";
// The homepage footer's styling; it has to come after site.css.
import "./footer.css";

// The handover's first script on every inner page. kai.css keys its
// "reveal on scroll" starting states on html.js, so the class has to be on
// the page before the first paint; kai.js, which arrives later, then adds .in
// to each element as it scrolls into view.
const MARK_JS = 'document.documentElement.classList.add("js")';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const scripts = versionedScripts(SITE_SCRIPTS);
  for (const script of scripts) preload(script.src, { as: "script" });

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MARK_JS }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      {/* Decorative page wash; the homepage design does not use it. */}
      <div className="kbg kbg--calm" aria-hidden="true">
        <i />
      </div>
      <Nav />
      {children}
      <Footer />
      <WaitlistDialog />
      <PageScripts scripts={scripts} />
    </>
  );
}

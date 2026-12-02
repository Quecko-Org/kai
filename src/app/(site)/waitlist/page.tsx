import type { Metadata } from "next";
import WaitlistForm from "@/components/waitlist/WaitlistForm";
import { openGraph } from "@/lib/seo";
import "./waitlist-page.css";

const DESCRIPTION =
  "Be first to know when Kai platform opens in your country. Financial services built for the AI era.";

export const metadata: Metadata = {
  title: "Become the First",
  description: DESCRIPTION,
  alternates: { canonical: "/waitlist" },
  openGraph: openGraph("Become the First | Kai", DESCRIPTION, "/waitlist"),
};

// The handover's waitlist page (waitlist/index.html): a level 4 text hero with
// the form in the right-hand columns. The form keeps the live site's fields and
// sends to the same Apps Script endpoint; see components/waitlist.
export default function WaitlistPage() {
  return (
    <main id="main" className="lvl4">
      <section className="hero hero--text">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1>Become the First</h1>
            <p className="hero__sub">Be first to know when Kai platform opens in your country.</p>
          </div>
          <div className="hero__vis" style={{ gridColumn: "7/span 5" }}>
            <WaitlistForm idPrefix="wp" where="page" />
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import WaitlistForm from "@/components/waitlist/WaitlistForm";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";
import "./waitlist-page.css";

export const metadata: Metadata = pageMetadata("/waitlist");

// The handover's waitlist page (waitlist/index.html): a level 4 text hero with
// the form in the right-hand columns. The form keeps the live site's fields and
// sends to the same Apps Script endpoint; see components/waitlist.
export default function WaitlistPage() {
  return (
    <main id="main" className="lvl4">
      <JsonLd data={breadcrumbs("/waitlist")} />
      <section className="hero hero--text">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1>Become the First</h1>
            <p className="hero__sub">Be first to know when Kai opens in your country.</p>
          </div>
          <div className="hero__vis" style={{ gridColumn: "7/span 5" }}>
            <WaitlistForm idPrefix="wp" where="page" />
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Arrow from "@/components/icons/Arrow";
import { JOBS } from "@/content/jobs";
import { openGraph } from "@/lib/seo";
import "./careers.css";

// The live Careers listing in the design system's role list (.roles / .role):
// the title (to the job page), its three facts, and Apply (to the job page's
// form). The handover has no Careers design.

const DESCRIPTION = "Open positions at Kai. See the roles we are hiring for and apply through the site.";

export const metadata: Metadata = {
  title: "Careers",
  description: DESCRIPTION,
  alternates: { canonical: "/careers" },
  openGraph: openGraph("Careers | Kai", DESCRIPTION, "/careers"),
};

export default function CareersPage() {
  return (
    <main id="main" className="lvl4">
      <section className="hero hero--text">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="otag">Careers</p>
            <h1>Open positions</h1>
          </div>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap">
          <ul className="roles">
            {JOBS.map((job, i) => (
              <li key={job.slug} className="role" data-r="" style={{ "--d": i * 0.08 } as React.CSSProperties}>
                <h2 className="role__t">
                  <a href={`/careers/${job.slug}`}>{job.title}</a>
                </h2>
                <dl className="role__facts">
                  <div>
                    <dt>Location</dt>
                    <dd>{job.location}</dd>
                  </div>
                  <div>
                    <dt>Employment type</dt>
                    <dd>{job.employment}</dd>
                  </div>
                  <div>
                    <dt>Reports to</dt>
                    <dd>{job.reportsTo}</dd>
                  </div>
                </dl>
                <a className="btn1" href={`/careers/${job.slug}#apply`} aria-label={`Apply: ${job.title}`}>
                  <span className="bl">Apply</span>
                  <span className="bi" aria-hidden="true">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

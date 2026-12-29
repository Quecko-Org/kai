import type { Metadata } from "next";
import Arrow from "@/components/icons/Arrow";
import JsonLd from "@/components/JsonLd";
import { JOBS } from "@/content/jobs";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";
import "./careers.css";

// The live Careers listing in the design system's role list (.roles / .role):
// the title (to the job page), its facts, and Apply (to the job page's form).
// The handover has no Careers design. A role with no confirmed location has
// no Location line at all (the CFO role, SEO & GEO doc task 4).

export const metadata: Metadata = pageMetadata("/careers");

export default function CareersPage() {
  return (
    <main id="main" className="lvl4">
      <JsonLd data={breadcrumbs("/careers")} />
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
                  {job.location && (
                    <div>
                      <dt>Location</dt>
                      <dd>{job.location}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Employment type</dt>
                    <dd>{job.employment}</dd>
                  </div>
                  <div>
                    <dt>Reports to</dt>
                    <dd>{job.reportsTo}</dd>
                  </div>
                </dl>
                <a className="btn1" href={`/careers/${job.slug}`} aria-label={`Apply: ${job.title}`}>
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

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ApplicationForm from "@/components/careers/ApplicationForm";
import Arrow from "@/components/icons/Arrow";
import JsonLd from "@/components/JsonLd";
import { JOBS, jobBySlug } from "@/content/jobs";
import { pageMetadata, type PagePath } from "@/lib/seo";
import { breadcrumbs, jobPosting } from "@/lib/structured-data";
import "../careers.css";

// One page per open position (/careers/<slug>), written out at build time.
// The live job pages' text and form, in the design system's text page: a text
// hero, the role's facts and sections with a contents list (kai.js marks the
// section in view), and the application form as a form section (#apply, the
// anchor the Careers list and the buttons link to).

export const dynamicParams = false;

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = jobBySlug((await params).slug);
  if (!job) return {};
  // the title, description and social copy of each job page are in lib/seo.ts
  return pageMetadata(`/careers/${job.slug}` as PagePath);
}

function ApplyButton() {
  return (
    <a className="btn1" href="#apply">
      <span className="bl">Apply for this position</span>
      <span className="bi" aria-hidden="true">
        <Arrow />
      </span>
    </a>
  );
}

export default async function JobPage({ params }: Props) {
  const job = jobBySlug((await params).slug);
  if (!job) notFound();

  return (
    <main id="main" className="lvl4 job">
      {/* Structured data: the role as a JobPosting, and the page's place in
          the site (Home > Careers > this role). */}
      <JsonLd data={jobPosting(job)} />
      <JsonLd data={breadcrumbs(`/careers/${job.slug}` as PagePath)} />
      <section className="hero hero--text">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="hero__line">
              <a className="job__crumb" href="/careers">
                Careers
              </a>
            </p>
            <h1>{job.title}</h1>
            <div className="btns">
              <ApplyButton />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap doc">
          <nav className="doc__toc" aria-label="On this page">
            <b>On this page</b>
            {job.sections.map((s) => (
              <a key={s.id} href={"#" + s.id}>
                {s.heading}
              </a>
            ))}
          </nav>

          <article className="doc__body prose">
            <ul className="facts job__facts">
              <li>
                <b>Company</b>
                <span>{job.company}</span>
              </li>
              {job.location && (
                <li>
                  <b>Location</b>
                  <span>{job.location}</span>
                </li>
              )}
              <li>
                <b>Employment type</b>
                <span>{job.employment}</span>
              </li>
              <li>
                <b>Reports to</b>
                <span>{job.reportsTo}</span>
              </li>
            </ul>

            {job.sections.map((s) => (
              <section key={s.id} className="doc__sec" id={s.id}>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {s.list && (
                  <ul>
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {s.id === "how-to-apply" && (
                  <div className="btns job__cta">
                    <ApplyButton />
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>

      <section className="sec" id="apply" aria-labelledby="apply-title">
        <div className="wrap formblock">
          <div className="formblock__head" data-r="">
            <h2 className="h2" id="apply-title">
              Apply for this position
            </h2>
            <p className="lead">
              Position: <strong>{job.title}</strong>
            </p>
          </div>
          <div className="formblock__form" data-r="" style={{ "--d": 0.1 } as React.CSSProperties}>
            <ApplicationForm position={job.title} />
          </div>
        </div>
      </section>
    </main>
  );
}

import JsonLd from "@/components/JsonLd";
import type { PagePath } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";
import "./legal.css";

// The five legal documents (Terms of Service, Privacy Notice, Cookie Notice,
// Risk Warning, Acceptable Use Policy). The handover has no design for these
// pages, but its stylesheet carries the live documents' own classes
// (legal-table, legal-callout, legal-contact, legal-end, kleg-pre, kleg) for
// "kai.xyz legal text, copied as-is". So the text and its markup come over
// unchanged from the live pages, and they sit in the design system's text
// page: a text hero, then the contents list on the left (kai.js marks the
// section in view) and the document on the right, one .doc__sec per heading.

type Props = {
  /** The page's own address ("/risk-warning"), for its breadcrumb data. */
  path: PagePath;
  title: React.ReactNode;
  /** The document reference line under the title, e.g. "RW-POL-01 | Version 1.0". */
  docRef: React.ReactNode;
  running: React.ReactNode;
  company: React.ReactNode;
  location: React.ReactNode;
  /** The document details table (Document Ref, Version, Last Updated...). */
  meta: React.ReactNode;
  toc: { id: string; label: string }[];
  /** Anything before the first numbered section (the Risk Warning callout). */
  intro?: React.ReactNode;
  /** The closing lines. */
  end: React.ReactNode;
  /** One <section className="doc__sec" id=...> per numbered heading. */
  children: React.ReactNode;
};

export default function LegalPage({
  path,
  title,
  docRef,
  running,
  company,
  location,
  meta,
  toc,
  intro,
  end,
  children,
}: Props) {
  return (
    <main id="main" className="lvl4 kleg-page">
      <JsonLd data={breadcrumbs(path)} />
      <section className="hero hero--text">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1>{title}</h1>
            <p className="hero__line">{docRef}</p>
          </div>
        </div>
      </section>

      <section className="sec sec--tight kleg-sec">
        <div className="wrap doc">
          <nav className="doc__toc" aria-label="On this page">
            <b>On this page</b>
            {toc.map((item) => (
              <a key={item.id} href={"#" + item.id}>
                {item.label}
              </a>
            ))}
          </nav>

          <article className="doc__body prose kleg">
            <div className="kleg-pre">
              <p className="legal-running">{running}</p>
              <p className="legal-company">{company}</p>
              <p className="legal-location">{location}</p>
              {meta}
            </div>
            {intro}
            {children}
            <div className="legal-end">{end}</div>
          </article>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import ArrowUpRight from "@/components/icons/ArrowUpRight";
import JsonLd from "@/components/JsonLd";
import { IMPORT_MAP } from "@/components/home/scripts";
import ParticleScene from "@/components/site/ParticleScene";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";
import "./about.css";

// The live About page's text, in the design system's parts (the handover has
// no About design): a text hero, a statement section with the handover's
// particle scene (four separate blocks that become the Kai coin as the section
// scrolls: "Finance is fragmented, Kai unifies it"), and the team as .person
// cards with the portrait frame used for testimonials. The team is the three
// leaders only (V1 fixes doc, N6, 3 Dec 2026). Each photo's alt text is the
// person's name and role, and the LinkedIn link is the name with its arrow,
// not the whole card (SEO & GEO doc, task 11).

export const metadata: Metadata = pageMetadata("/about");

type Person = { name: string; role: string; photo: string; linkedin?: string; bio?: string };

const LEADERS: Person[] = [
  {
    name: "Gadi Davidyan",
    role: "Co-CEO",
    photo: "gadi-davidyan",
    linkedin: "https://www.linkedin.com/in/gadi-davidyan-28a11434/",
    bio: "A former CIO at a major bank who has spent years building core banking infrastructure and digital banks. Named one of the world's top 100 CIOs. Advisory board member to fintech and cybersecurity startups.",
  },
  {
    name: "Youval Fabri",
    role: "Co-CEO",
    photo: "youval-fabri",
    linkedin: "https://www.linkedin.com/in/youval-fabri-0b38843/",
    bio: "A seasoned entrepreneur and executive advisor at the intersection of digital assets and global finance, specializing in cross-border regulatory engagement.",
  },
  {
    name: "Lina Fabri",
    role: "CPO",
    photo: "lina-fabri",
    linkedin: "https://www.linkedin.com/in/linafabri/",
    bio: "Global product executive with proven track record of building robust AI driven payment platforms.",
  },
];

// staggered reveal: kai.js adds .in as each card scrolls into view
const delay = (i: number) => ({ "--d": (i % 4) * 0.08 }) as React.CSSProperties;

function Portrait({ photo, alt }: { photo: string; alt: string }) {
  return (
    <div className="pframe">
      <img className="o9-streaks" src="/assets/hero-balance-texture.jpg" alt="" loading="lazy" />
      <div className="o9-pic">
        <img src={`/assets/team/${photo}.webp`} alt={alt} width={800} height={800} loading="lazy" />
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main id="main" className="lvl4">
      <JsonLd data={breadcrumbs("/about")} />
      <script type="importmap" dangerouslySetInnerHTML={{ __html: IMPORT_MAP }} />

      <section className="hero hero--text">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1>
              Finance is fragmented
              <br />
              Kai unifies it.
            </h1>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="about-kai">
        <div className="wrap stmt">
          <ParticleScene shape="split>kaicoin" />
          <div className="stmt__h" data-r="">
            <p className="otag">About Kai</p>
            <h2 className="h2" id="about-kai">
              Finance, reimagined for the AI age.
            </h2>
          </div>
          <div className="stmt__b" data-r="" style={delay(1)}>
            <p>
              Kai isn&apos;t an app you open simply to check a balance.
              <br />
              It&apos;s a financial layer that coexists with your life.
            </p>
            <p>
              Use it yourself, or let your AI agents use it on your behalf when you choose. One account
              that brings your assets together, so you can act simply and quickly, and stay in control.
            </p>
            <p>Unified finance. Unlocked limits.</p>
          </div>
        </div>
      </section>

      <section className="sec about-team" aria-labelledby="team">
        <div className="wrap">
          <div className="sechead" data-r="">
            <h2 className="h2" id="team">
              Meet the team
            </h2>
          </div>

          <div className="people">
            {LEADERS.map((p, i) => (
              <div key={p.name} className="person" data-r="" style={delay(i)}>
                <Portrait photo={p.photo} alt={`${p.name}, ${p.role}`} />
                <a className="person__name" href={p.linkedin} target="_blank" rel="noopener">
                  <h3>{p.name}</h3>
                  <span className="tile__go" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                  <span className="sr">(LinkedIn, opens in a new tab)</span>
                </a>
                <span className="card__k">{p.role}</span>
                <p>{p.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import ArrowUpRight from "@/components/icons/ArrowUpRight";
import { IMPORT_MAP } from "@/components/home/scripts";
import ParticleScene from "@/components/site/ParticleScene";
import { openGraph } from "@/lib/seo";
import "./about.css";

// The live About page's text, in the design system's parts (the handover has
// no About design): a text hero, a statement section with the handover's
// particle scene (four separate blocks that become the Kai coin as the section
// scrolls: "Finance is fragmented, Kai unifies it"), and the team as .person
// cards with the portrait frame used for testimonials.

const DESCRIPTION =
  "We're building financial infrastructure for AI agents to act on behalf of people and businesses. Humans retain control. Agents execute.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: openGraph("About | Kai", DESCRIPTION, "/about"),
};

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

const TEAM: Person[] = [
  { name: "Galateia Charalampous", role: "Group Director", photo: "galateia-charalampous" },
  { name: "David Dadon", role: "Head of Financial Partnerships", photo: "david-dadon" },
  { name: "Ziv Oz", role: "Head of Marketing", photo: "ziv-oz" },
  { name: "Tiffany Ben", role: "Operations Manager", photo: "tiffany-ben" },
  { name: "Liran Yifrah", role: "Operations Specialist", photo: "liran-yifrah" },
  { name: "Oron Berkovich", role: "Product Manager", photo: "oron-berkovich" },
  { name: "Tal Levi", role: "Product Manager", photo: "tal-levi" },
];

// staggered reveal: kai.js adds .in as each card scrolls into view
const delay = (i: number) => ({ "--d": (i % 4) * 0.08 }) as React.CSSProperties;

function Portrait({ photo }: { photo: string }) {
  return (
    <div className="pframe">
      <img className="o9-streaks" src="/assets/hero-balance-texture.jpg" alt="" loading="lazy" />
      <div className="o9-pic">
        <img src={`/assets/team/${photo}.webp`} alt="" width={800} height={800} loading="lazy" />
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main id="main" className="lvl4">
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
              <a
                key={p.name}
                className="person"
                href={p.linkedin}
                target="_blank"
                rel="noopener"
                data-r=""
                style={delay(i)}
              >
                <Portrait photo={p.photo} />
                <div className="person__name">
                  <h3>{p.name}</h3>
                  <span className="tile__go" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
                <span className="card__k">{p.role}</span>
                <p>{p.bio}</p>
                <span className="sr">(LinkedIn, opens in a new tab)</span>
              </a>
            ))}
          </div>

          <div className="people people--team">
            {TEAM.map((p, i) => (
              <div key={p.name} className="person" data-r="" style={delay(i)}>
                <Portrait photo={p.photo} />
                <div className="person__name">
                  <h3>{p.name}</h3>
                </div>
                <span className="card__k">{p.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

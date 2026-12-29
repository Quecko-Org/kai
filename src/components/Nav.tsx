import ArrowUpRight from "@/components/icons/ArrowUpRight";
import KaiLogo from "@/components/icons/KaiLogo";

/** The handover ships two headers. They share the markup below, but the
 *  homepage links to its own sections and its call to action is plain text,
 *  while the inner pages link back to the homepage, their call to action
 *  carries an arrow, and both of their "Become the First" links open the
 *  waitlist dialog (data-waitlist). The two designs also have separate
 *  stylesheets, so each page renders its own. */
export type NavVariant = "home" | "site";

type Props = { variant?: NavVariant };

const SECTIONS = [
  { hash: "#platform", label: "Platform" },
  { hash: "#kailo", label: "Kailo" },
  { hash: "#business", label: "Business" },
];

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
];

// Static markup on purpose. The handover's scripts drive the header on every
// page: on the homepage 06-main.js toggles .is-open from the menu button and
// sets .is-clear/.is-dark as the page scrolls, and 25-footer-social.js closes
// the menu when a link is used; on the inner pages kai.js does the same jobs
// (and locks page scroll while the menu is open). React must not own any of
// it: a second click handler would toggle the menu twice per click, and a
// re-render would overwrite the classes those scripts set.
export default function Nav({ variant = "site" }: Props) {
  const isHome = variant === "home";
  const links = [
    ...SECTIONS.map((s) => ({ href: isHome ? s.hash : "/" + s.hash, label: s.label })),
    ...PAGES,
  ];
  // Opens the waitlist dialog on the inner pages. The handover also puts it on
  // the homepage's menu button, where nothing listens for it; kept for parity.
  const waitlist = { "data-waitlist": "" };

  return (
    <header className="knav" id="nav">
      <div className="knav__inner">
        {/* A real link to "/" on every page (SEO & GEO doc, task 8). On the
            homepage a plain click still goes back to the top without a reload:
            25-footer-social.js handles it. */}
        <a className="knav__logo" href="/" aria-label="Kai home">
          <KaiLogo />
        </a>

        <nav aria-label="Main" id="kmenu">
          <ul className="knav__links" {...(isHome ? {} : { "data-reduced-nav": "" })}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          {/* Replaces the header button once the menu collapses. */}
          <div className="knav__mcta">
            <a className="btn1" href="/waitlist" {...waitlist}>
              <span className="bl">Become the First</span>
              <span className="bi" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </a>
          </div>
        </nav>

        <div className="knav__end">
          <a className="btn3 knav__cta" href="/waitlist" {...(isHome ? {} : waitlist)}>
            {isHome ? (
              "Become the First"
            ) : (
              <>
                <span className="bl">Become the First</span>
                <span className="bi" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </>
            )}
          </a>
        </div>

        <button
          className="knav__toggle"
          type="button"
          aria-expanded="false"
          aria-controls="kmenu"
          aria-label="Menu"
        >
          <span />
        </button>
      </div>
    </header>
  );
}

import ArrowUpRight from "@/components/icons/ArrowUpRight";
import FooterMark from "@/components/icons/FooterMark";
import IconLinkedIn from "@/components/icons/IconLinkedIn";
import IconX from "@/components/icons/IconX";
import type { NavVariant } from "@/components/Nav";

/** On the homepage "Features" is an anchor within the page; everywhere else it
 *  has to go back to the homepage first. Nothing else differs. */
type Props = { variant?: NavVariant };

function product(variant: NavVariant) {
  return [
    { href: "/about", label: "About" },
    { href: variant === "home" ? "#platform" : "/#platform", label: "Features" },
    { href: "/careers", label: "Careers" },
  ];
}

const LEGAL = [
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/privacy-notice", label: "Privacy Notice" },
  { href: "/cookie-notice", label: "Cookie Notice" },
  { href: "/risk-warning", label: "Risk Warning" },
  { href: "/acceptable-use-policy", label: "Acceptable Use Policy" },
];

export default function Footer({ variant = "site" }: Props) {
  const PRODUCT = product(variant);
  return (
    <footer className="of" data-name="footer">
      <div className="of-inner">
        <div className="of-top">
          <p className="of-tag">Unified finance. Unlocked limits.</p>
          {/* /waitlist on every page, the waitlist page too (V1 fixes doc, N5).
              On the homepage 06-main.js wraps every button's label and adds
              the arrow itself; elsewhere the markup carries them, as in Nav. */}
          <a className="btn3 of-cta" href="/waitlist">
            {variant === "home" ? (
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

        <div className="of-cols of-cols--x">
          <div className="of-col">
            <nav className="of-grp" aria-label="Product">
              <h3>Product</h3>
              <ul>
                {PRODUCT.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="of-col">
            <nav className="of-grp" aria-label="Legal">
              <h3>Legal</h3>
              <ul>
                {LEGAL.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="of-col">
            <nav className="of-grp" aria-label="Social">
              <h3>Social</h3>
              <ul className="of-soc">
                <li>
                  <a
                    className="of-soc__a"
                    href="https://x.com/KaiPlatform"
                    rel="noopener"
                    target="_blank"
                    aria-label="X"
                  >
                    <IconX />
                  </a>
                </li>
                <li>
                  <a
                    className="of-soc__a"
                    href="https://www.linkedin.com/company/kaiplatform"
                    rel="noopener"
                    target="_blank"
                    aria-label="LinkedIn"
                  >
                    <IconLinkedIn />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="of-bottom">
          {/* Legal copy is the client's own wording and is reproduced exactly.
              Do not reword, reorder or reformat anything in this block. */}
          <div className="of-legal">
            <p>
              Features shown are planned and not yet available. Their scope and
              availability may change and are subject to regulatory approval.
            </p>

            <p className="of-legal-h">Company and Regulatory Information</p>

            <p>
              Coin Bridge AG, trading as KAI, is a company incorporated under the
              laws of Switzerland in the canton of Zug, with business
              identification number CHE-110.571.003.
            </p>

            {/* Added 2 December 2026 at the client's request; it sits between
                the incorporation paragraph and the VQF paragraph, exactly as on
                the current live site. The handover predates this line. */}
            <p>
              Coin Bridge AG | Swiss UID CHE-110.571.003 | Zug Commercial
              Register CH-170.3.027.078-4 | LEI 894500IAJ4NTJ0ARG822
            </p>

            <p>
              Coin Bridge AG is a member of VQF - Verein zur
              Qualitätssicherung von Finanzdienstleistungen (
              <a href="https://www.vqf.ch" target="_blank" rel="noopener">
                https://www.vqf.ch
              </a>
              ), a self-regulatory organisation recognised by the Swiss Financial
              Market Supervisory Authority (FINMA) under the Swiss Anti-Money
              Laundering Act. Coin Bridge AG is subject to VQF supervision in
              respect of its anti-money-laundering obligations. This affiliation
              does not constitute a banking licence or FINMA approval of the
              products offered. Coin Bridge AG is not a bank and is not directly
              supervised by FINMA.
            </p>

            <p>VQF member no. 10127</p>

            <p>
              KAI is a financial technology platform. Banking and fiat account
              services, where available, are provided by third-party banking or
              financial institution partners under their applicable terms. Coin
              Bridge AG does not itself accept or hold public deposits. The
              relevant service provider and contractual arrangements are
              identified in the documentation applicable to each service.
            </p>

            <p>
              Balances held with Coin Bridge AG are not covered by the Swiss
              deposit protection scheme. Any protection applicable to eligible
              deposits held with a partner bank depends on the relevant bank,
              jurisdiction, account structure and applicable conditions. Such
              protection does not automatically extend to all balances accessible
              through KAI.
            </p>

            <p>
              Digital assets are not covered by Swiss deposit protection and may
              lose some or all of their value.
            </p>

            <p className="of-copy">
              © 2026 Coin Bridge AG. All rights reserved.
            </p>

            <p>
              Nothing on this site is investment, legal, or tax advice. Read the
              full <a href="/risk-warning">Risk Warning</a>.
            </p>
          </div>

          <div className="of-mark">
            <FooterMark />
          </div>
        </div>
      </div>
    </footer>
  );
}

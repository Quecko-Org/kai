import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

// Generated from the live acceptable-use-policy.html (text and document markup as
// published); the page around it is components/legal/LegalPage.

const DESCRIPTION =
  "Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Acceptable Use Policy | kai.xyz";

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/acceptable-use-policy" },
  openGraph: openGraph("Kai — Acceptable Use Policy", DESCRIPTION, "/acceptable-use-policy"),
};

const TOC = [
  { id: "1-introduction", label: "1. Introduction" },
  { id: "2-prohibited-activities", label: "2. Prohibited Activities" },
  { id: "3-sanctioned-vasps-and-virtual-asset-addresses", label: "3. Sanctioned VASPs and Virtual Asset Addresses" },
  { id: "4-review-and-penalties", label: "4. Review and Penalties" },
  { id: "5-contact-us", label: "5. Contact Us" },
];

export default function AcceptableUsePolicyPage() {
  return (
    <LegalPage
      title={<>Acceptable Use Policy</>}
      docRef={<>AUP-POL-01</>}
      running={<>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Acceptable Use Policy | kai.xyz</>}
      company={<>Coin Bridge AG DBA. KAI</>}
      location={<>Zug, Switzerland | VQF-Regulated VASP</>}
      meta={
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Name</th>
                <th scope="col">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Author</strong></td>
                <td>Compliance Officer</td>
                <td>MLRO / CCO</td>
              </tr>
              <tr>
                <td><strong>Review</strong></td>
                <td></td>
                <td>Legal Counsel</td>
              </tr>
              <tr>
                <td><strong>Review &amp; Approve</strong></td>
                <td></td>
                <td>CEO</td>
              </tr>
              <tr>
                <td><strong>Document Ref</strong></td>
                <td>AUP-POL-01</td>
                <td></td>
              </tr>
              <tr>
                <td><strong>Version</strong></td>
                <td>1.0</td>
                <td>2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      }
      toc={TOC}
      end={
        <>
          <p className="legal-closing">Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Zug, Switzerland | VQF-Regulated | AUP-POL-01 | Version 1.0 | 2026 | Confidential</p>
          <p>AUP-POL-01 | Version 1.0 | 2026 | Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | VQF-Regulated VASP | Confidential</p>
        </>
      }
    >
      <section className="doc__sec" id="1-introduction">
        <h2>1. Introduction</h2>
        <p>Thank you for choosing Coin Bridge AG as your preferred platform for trading digital assets. Coin Bridge AG (“Kai”, “We”, “Us”) is a Virtual Asset Service Provider (VASP) incorporated in the Canton of Zug, Switzerland, and regulated under membership of VQF - Verein zur Qualitätssicherung von Finanzdienstleistungen, a self-regulatory organisation (SRO) recognised by the Swiss Financial Market Supervisory Authority (FINMA).</p>
        <p>This Acceptable Use Policy (“Policy”) sets out the activities and categories of conduct that are prohibited on our applications, website, and any other medium through which you access our services (collectively, the “Platform”). By accessing or using the Platform, you agree to be bound by this Policy.</p>
      </section>
      <section className="doc__sec" id="2-prohibited-activities">
        <h2>2. Prohibited Activities</h2>
        <p>You acknowledge and agree that you shall not use your Coin Bridge AG account to engage in any of the activities or categories of activity described in this section (each a “Prohibited Activity”):</p>
        <h4>Violation of Applicable Law</h4>
        <p>Breaching any applicable Swiss laws, statutes, ordinances, regulations, or international legal obligations, including but not limited to the Swiss Anti-Money Laundering Act (AMLA), VQF Regulations, FINMA guidance, and applicable SECO sanctions ordinances.</p>
        <h4>Use in Prohibited and Sanctioned Jurisdictions</h4>
        <p>Coin Bridge AG does not provide its services in jurisdictions in which it is not licensed or authorised to operate. The use of privacy-enhancing technologies, VPNs, proxies, or any other technical means to circumvent Coin Bridge AG’s sanctions controls and prohibited jurisdiction restrictions constitutes a material breach of this Policy.</p>
        <h4>Criminal Activity</h4>
        <p>Engaging in, facilitating, or supporting any form of criminal conduct, including but not limited to money laundering, terrorist financing, proliferation financing, illegal gambling, or malicious hacking.</p>
        <h4>Fraud Shops</h4>
        <p>Purchasing or selling payment card information, credentials, or other financial instruments online, or facilitating any form of carding activity.</p>
        <h4>Market Abuse</h4>
        <p>Engaging in any form of market manipulation or abuse, including but not limited to artificial price inflation, quote stuffing, insider trading, spoofing, wash trading, market rumour spreading, front running, or any other activity aimed at taking an illegal or unfair advantage of the market.</p>
        <h4>Abusive Activity</h4>
        <p>Imposing an unreasonable or excessive load on Coin Bridge AG’s infrastructure, or taking any action that could negatively impact the performance, functionality, security, or reputation of the Coin Bridge AG Platform or its services.</p>
        <h4>Unauthorised Access</h4>
        <p>Attempting to gain unauthorised access to the Coin Bridge AG Platform, systems, or any Coin Bridge AG account, or uploading or transmitting materials containing viruses, worms, Trojan horses, ransomware, or any other harmful code or programs.</p>
        <h4>Account Transfer</h4>
        <p>Transferring your Coin Bridge AG account or any associated rights or access to a third party without Coin Bridge AG’s prior written consent, except as may be required by applicable Swiss law.</p>
        <h4>Fraudulent Activity</h4>
        <p>Engaging in any act of fraud against Coin Bridge AG or its customers, or providing false, inaccurate, or misleading information to Coin Bridge AG at any stage of the onboarding or ongoing relationship.</p>
        <h4>Illegal Transactions</h4>
        <p>Conducting transactions involving items or services that promote or facilitate illegal activity, hate speech, violence, or racial intolerance; that are obscene; or that involve stolen goods, proceeds of crime, or assets subject to a restraint or confiscation order.</p>
        <h4>Intellectual Property Infringement</h4>
        <p>Violating or infringing upon the intellectual property rights of Coin Bridge AG or any third party, including trademarks, copyrights, patents, or trade secrets.</p>
        <h4>Controlled Substances</h4>
        <p>Selling or purchasing drugs, narcotics, controlled substances, or related paraphernalia, pseudo-pharmaceuticals, or products making unverified health claims.</p>
        <h4>Adult Content and Services</h4>
        <p>Engaging in or facilitating trade in pornography or obscene content, including literature, imagery, and media; or offering sexually related services.</p>
        <h4>Multi-Level Marketing</h4>
        <p>Operating or promoting pyramid schemes, network marketing structures, or referral marketing programmes that operate in a manner contrary to applicable law.</p>
        <h4>Unfair or Deceptive Practices</h4>
        <p>Offering investment opportunities or services promising unrealistic returns; reselling Coin Bridge AG’s services without added value; or engaging in any business practice that Coin Bridge AG determines to be unfair, predatory, or deceptive toward customers or counterparties.</p>
        <h4>Unapproved High-Risk Businesses</h4>
        <p>Operating any business that Coin Bridge AG determines poses an elevated financial, regulatory, or reputational risk, or that violates applicable VQF or FINMA requirements, card network rules, or banking policies.</p>
        <h4>Other Prohibited Uses</h4>
        <p>Such other uses as Coin Bridge AG may from time to time designate as prohibited or unacceptable, following notification to users through the Platform or its published policies.</p>
      </section>
      <section className="doc__sec" id="3-sanctioned-vasps-and-virtual-asset-addresses">
        <h2>3. Sanctioned VASPs and Virtual Asset Addresses</h2>
        <p>Coin Bridge AG expressly prohibits transacting, directly or indirectly, with sanctioned exchanges, virtual asset addresses, and VASPs, as well as with exchanges and VASPs operating in sanctioned or prohibited jurisdictions. This prohibition applies regardless of the technical form of the transaction or the intermediary used.</p>
        <p>Any direct or indirect transaction with any entity designated as sanctioned by Coin Bridge AG, SECO, OFAC, the UN Security Council, FINMA, or any other relevant public authority may result in the immediate blocking of the relevant funds and the closure of your account.</p>
        <p>For reference, the list of excluded exchanges and protocols includes, but is not limited to, the following:</p>
        <div className="legal-table-wrap">
          <table className="legal-table is-stacked">
            <thead>
              <tr>
                <th scope="col">Excluded Entity</th>
                <th scope="col">Basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Excluded Entity">Garantex</td>
                <td data-label="Basis">OFAC / EU Sanctioned Exchange</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Bitpin.ir</td>
                <td data-label="Basis">Sanctioned Jurisdiction</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Nobitex</td>
                <td data-label="Basis">Sanctioned Jurisdiction</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Wallex</td>
                <td data-label="Basis">Sanctioned Jurisdiction</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Bitpapa</td>
                <td data-label="Basis">High-Risk Counterparty</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Hydra</td>
                <td data-label="Basis">OFAC Designated Darknet Market</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Tornado Cash</td>
                <td data-label="Basis">OFAC Sanctioned Mixer</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">CBEX</td>
                <td data-label="Basis">Fraudulent Exchange</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Poloniex</td>
                <td data-label="Basis">OFAC Sanctioned Exchange</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Excoino</td>
                <td data-label="Basis">Sanctioned Jurisdiction</td>
              </tr>
              <tr>
                <td data-label="Excluded Entity">Such other entities as may be designated by SECO, OFAC, or Coin Bridge AG from time to time</td>
                <td data-label="Basis">Various</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>You may receive a pre-transfer warning when you attempt to initiate a transfer to a wallet address attributed to any of these entities. Repeated attempts to initiate such transactions will result in the closure of your account without further notice.</p>
      </section>
      <section className="doc__sec" id="4-review-and-penalties">
        <h2>4. Review and Penalties</h2>
        <p>Coin Bridge AG will not process transactions that are in breach of this Policy. Any funds received from, or constituting the proceeds of, any Prohibited Activity will not be settled into your account and may be subject to freezing pending regulatory notification or law enforcement referral.</p>
        <p>Coin Bridge AG reserves the right to:</p>
        <ul>
          <li>Investigate any suspected breach of this Policy;</li>
          <li>Report suspected financial crime or breaches of applicable law to MROS (Money Laundering Reporting Office Switzerland), SECO, FINMA, or other competent Swiss authorities;</li>
          <li>Block or freeze funds associated with a suspected breach; and</li>
          <li>Exit and close your account where you are found to be in breach of this Policy, with or without prior notice depending on the severity of the breach.</li>
        </ul>
        <p>This Policy may be reviewed and updated frequently to align with prevailing Swiss legal and regulatory obligations, VQF Regulations, FINMA guidance, and Coin Bridge AG’s operational control requirements. Material updates will be communicated through the Platform.</p>
      </section>
      <section className="doc__sec" id="5-contact-us">
        <h2>5. Contact Us</h2>
        <p>If you have any questions or concerns about this Policy, or if you wish to report a suspected breach, please contact the Compliance team at:</p>
        <div className="legal-contact">
          <p><strong>Email: </strong><a href="mailto:compliance@Kai.xyz">compliance@Kai.xyz</a></p>
        </div>
      </section>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

// Generated from the live risk-warning.html (text and document markup as
// published); the page around it is components/legal/LegalPage.

const DESCRIPTION =
  "Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Risk Warning | kai.xyz";

export const metadata: Metadata = {
  title: "Risk Warning",
  description: DESCRIPTION,
  alternates: { canonical: "/risk-warning" },
  openGraph: openGraph("Kai — Risk Warning", DESCRIPTION, "/risk-warning"),
};

const TOC = [
  { id: "1-introduction", label: "1. Introduction" },
  { id: "2-risk-disclosures", label: "2. Risk Disclosures" },
  { id: "3-general-disclaimer", label: "3. General Disclaimer" },
  { id: "4-contact-us", label: "4. Contact Us" },
];

export default function RiskWarningPage() {
  return (
    <LegalPage
      title={<>Risk Warning</>}
      docRef={<>RW-POL-01 | Version 1.0</>}
      running={<>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Risk Warning | kai.xyz</>}
      company={<>Coin Bridge AG DBA. KAI</>}
      location={<>Zug, Switzerland | VQF-Regulated VASP | kai.xyz</>}
      meta={
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Document Ref</strong></td>
                <td>RW-POL-01</td>
              </tr>
              <tr>
                <td><strong>Version</strong></td>
                <td>1.0</td>
              </tr>
              <tr>
                <td><strong>Last Updated</strong></td>
                <td>2026</td>
              </tr>
              <tr>
                <td><strong>Platform</strong></td>
                <td>kai.xyz</td>
              </tr>
            </tbody>
          </table>
        </div>
      }
      toc={TOC}
      intro={
        <>
          <div className="legal-callout" role="note">
            <p className="legal-callout-title">⚠ IMPORTANT RISK WARNING</p>
            <p>Digital assets are highly speculative and volatile. You may lose some or all of the value of your assets. Trading in digital assets is not suitable for everyone. This document does not constitute financial, investment, legal, or tax advice. Please read this Risk Warning carefully before using the Coin Bridge AG platform.</p>
          </div>
        </>
      }
      end={
        <>
          <p className="legal-closing">Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Zug, Switzerland | VQF-Regulated | RW-POL-01 | Version 1.0 | 2026 | kai.xyz</p>
          <p>RW-POL-01 | Version 1.0 | 2026 | Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | VQF-Regulated VASP | kai.xyz</p>
        </>
      }
    >
      <section className="doc__sec" id="1-introduction">
        <h2>1. Introduction</h2>
        <ul>
          <li>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) believes that digital assets and blockchain technology will play a significant role in the evolution of financial services. However, owning, dealing in, and trading digital assets is not at the same level of complexity, risk, or suitability for every person.</li>
          <li>We do not consider digital asset trading to be suitable for everyone. We strongly encourage our customers (“You”, “Your”) to conduct your own research and to carefully consider the appropriate level of digital asset exposure for your individual circumstances, having regard to your knowledge, trading experience, risk tolerance, leverage, and available financial resources, among other factors.</li>
          <li>This document is not, and should not be construed as, a full or exhaustive statement of all possible risks relating to digital assets or their trading and dealing on the Coin Bridge AG platform at kai.xyz. Additional risks may arise that are not described here.</li>
        </ul>
        <p>Coin Bridge AG is incorporated in the Canton of Zug, Switzerland, and regulated as a Virtual Asset Service Provider (VASP) under membership of VQF - Verein zur Qualitätssicherung von Finanzdienstleistungen, an SRO recognised by the Swiss Financial Market Supervisory Authority (FINMA). Our services are governed by Swiss law, including the Anti-Money Laundering Act (AMLA; SR 955.0) and applicable FINMA and VQF guidance.</p>
      </section>
      <section className="doc__sec" id="2-risk-disclosures">
        <h2>2. Risk Disclosures</h2>
        <h3>2.1 Custody of Digital Assets</h3>
        <p>Coin Bridge AG provides a custodial wallet service to its customers. This means that you do not hold or control your own private keys. Coin Bridge AG utilises the services of third-party institutional custodial providers, including Fireblocks, to custody your digital assets on your behalf.</p>
        <p>You should be aware that:</p>
        <ul>
          <li>Custodial arrangements carry risks including, but not limited to, insolvency of the custodian, technical failure, or security breach;</li>
          <li>You are reliant on Coin Bridge AG and its custodial partners to maintain access to your assets; and</li>
          <li>In the event of a security incident, your assets may be affected even where you have followed all recommended security practices.</li>
        </ul>
        <h3>2.2 Volatility of Digital Assets</h3>
        <p>Digital assets are highly volatile. The market value of digital assets fluctuates significantly and unpredictably. While price movements may sometimes yield gains, there is a substantial risk that you may lose a portion or all of the value of your digital assets. Past performance is not indicative of future results.</p>
        <h3>2.3 Digital Assets Are Not Legal Tender</h3>
        <p>Digital assets, including stablecoins, are not legal tender in Switzerland or in most other jurisdictions in which we operate. Some digital assets are pegged to the value of real-world assets, including fiat currencies or commodities, but there is no guarantee of parity of value and they are not redeemable at licensed banks.</p>
        <p>The listing of a digital asset on the Coin Bridge AG platform is not a guarantee of its legal status, regulatory acceptance, value, or genuineness. You should conduct your own research before acquiring, trading in, or dealing with any asset listed on our platform.</p>
        <h3>2.4 Severe Risk of Substantial Loss</h3>
        <p>Most digital assets function as financial or investment instruments, or are pegged against financial instruments. As with all investments, there is a risk of incurring substantial losses. You should never invest more than you can afford to lose.</p>
        <p>Not all trades will find a corresponding buyer. There is a risk that you may suffer a loss where there is little or no demand for an asset you are seeking to sell or trade. Liquidity in digital asset markets can change rapidly and without warning.</p>
        <h3>2.5 Coin Bridge AG Is Not a Bank or Depository Institution</h3>
        <p>While Coin Bridge AG creates wallet infrastructure and facilitates fiat currency services through licensed banking and financial institution partners, Coin Bridge AG is not a bank, depository institution, or credit institution under Swiss law. Coin Bridge AG does not directly collect or hold deposits, and relies on its partner infrastructure to provide fiat-side services.</p>
        <p>As a result of this dependency, you may encounter delays or errors arising from the actions or limitations of those third-party partners. When this occurs, Coin Bridge AG will use reasonable efforts to facilitate a resolution with the relevant partner, but cannot guarantee a specific outcome or timeline.</p>
        <p>Funds held in your Coin Bridge AG account are not covered by the Swiss depositor protection scheme (Einlagensicherung) applicable to licensed Swiss banks.</p>
        <h3>2.6 Licensing, Registration, and Regulatory Risk</h3>
        <p>The regulatory landscape for digital assets continues to evolve in Switzerland and in many other jurisdictions. While Coin Bridge AG is proactively engaged with VQF and FINMA and operates in compliance with applicable Swiss law, we cannot provide an unequivocal guarantee that all necessary licences or registrations will be obtained or maintained in every jurisdiction in which users may access our platform.</p>
        <p>In some cases, you may be exposed to regulatory risk including, but not limited to:</p>
        <ul>
          <li>Regulatory requests for information relating to your account or transactions;</li>
          <li>Asset freezing or seizure by Swiss or foreign competent authorities;</li>
          <li>Suspension or closure of all or specific aspects of our platform pursuant to a regulatory direction; and</li>
          <li>Changes in applicable law that affect the legality or availability of certain digital assets or services in your jurisdiction.</li>
        </ul>
        <p>It is your responsibility to ensure that your use of the Coin Bridge AG platform complies with the laws and regulations of your country of residence.</p>
        <h3>2.7 Technical Glitches and Network Issues</h3>
        <p>The Coin Bridge AG platform and the underlying blockchain networks on which digital assets operate are complex technical systems. Malfunctions, outages, congestion, or errors may occur from time to time, many of which are entirely outside of Coin Bridge AG’s control. In particular:</p>
        <ul>
          <li>You may lose digital assets permanently if you send them to an unsupported network, wrong address, or incompatible wallet;</li>
          <li>Your transaction may become stuck in processing or be rejected by the network; and</li>
          <li>Network upgrades, forks, or protocol changes may affect the availability or value of specific digital assets.</li>
        </ul>
        <p>Coin Bridge AG is not liable for losses arising from user error, network failures, or events outside of its reasonable control.</p>
        <h3>2.8 Staking Risks</h3>
        <p>Where Coin Bridge AG offers staking functionality, please be aware of the following risks:</p>
        <ul>
          <li>There is no guarantee of profit or reward from staking. Staking rewards are determined by third-party protocols and may vary or cease without notice;</li>
          <li>Any digital assets you have staked will be unavailable for sending, trading, or withdrawal until the applicable unstaking period has elapsed;</li>
          <li>The market value of staked digital assets may appreciate or depreciate during the staking or unstaking period;</li>
          <li>Your staked assets may be subject to slashing events or protocol penalties imposed by the relevant staking protocol, resulting in partial or total loss of the staked amount; and</li>
          <li>Coin Bridge AG bears no responsibility to reimburse you for any losses arising from staking, including losses resulting from a protocol hack, smart contract vulnerability, your own actions or omissions, or a bug or malicious code in the protocol.</li>
        </ul>
        <p>Coin Bridge AG does not control the reward attribution process of third-party staking protocols and is not responsible for the accuracy or timeliness of reward distributions.</p>
      </section>
      <section className="doc__sec" id="3-general-disclaimer">
        <h2>3. General Disclaimer</h2>
        <p>Nothing in this Risk Warning, on the Coin Bridge AG platform, or in any communication from Coin Bridge AG constitutes financial advice, investment advice, legal advice, or tax advice. All decisions to acquire, trade, stake, or otherwise deal in digital assets are made solely at your own risk and discretion.</p>
        <p>Coin Bridge AG strongly encourages you to seek independent professional advice before making any decision to invest in or trade digital assets, particularly if you are unfamiliar with how digital assets work, the risks involved, or the regulatory environment applicable to you.</p>
      </section>
      <section className="doc__sec" id="4-contact-us">
        <h2>4. Contact Us</h2>
        <p>If you have questions about this Risk Warning or about the risks associated with using the Coin Bridge AG platform, please contact us at:</p>
        <div className="legal-contact">
          <p><strong>Support: </strong><a href="mailto:support@kai.xyz">support@kai.xyz</a></p>
          <p><strong>Compliance: </strong><a href="mailto:compliance@kai.xyz">compliance@kai.xyz</a></p>
          <p><strong>Website: </strong>kai.xyz</p>
          <p><strong>Registered Office: </strong>Coin Bridge AG, Zug, Switzerland</p>
        </div>
      </section>
    </LegalPage>
  );
}

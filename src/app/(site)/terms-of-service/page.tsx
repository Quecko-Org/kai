import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

// Generated from the live terms-of-service.html (text and document markup as
// published); the page around it is components/legal/LegalPage.

const DESCRIPTION =
  "Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Terms of Service | kai.xyz";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: DESCRIPTION,
  alternates: { canonical: "/terms-of-service" },
  openGraph: openGraph("Kai — Terms of Service", DESCRIPTION, "/terms-of-service"),
};

const TOC = [
  { id: "1-agreement", label: "1. Agreement" },
  { id: "2-scope", label: "2. Scope" },
  { id: "3-eligibility-requirements", label: "3. Eligibility Requirements" },
  { id: "4-account-management", label: "4. Account Management" },
  { id: "5-transaction-settlement-network-considerations-and-fulfilment", label: "5. Transaction Settlement, Network Considerations, and Fulfilment" },
  { id: "6-fees-charges-and-taxes", label: "6. Fees, Charges, and Taxes" },
  { id: "7-risk-acknowledgment-and-indemnities", label: "7. Risk Acknowledgment and Indemnities" },
  { id: "8-content-moderation", label: "8. Content Moderation" },
  { id: "9-dormancy", label: "9. Dormancy" },
  { id: "10-asset-listing-custody-and-delisting", label: "10. Asset Listing, Custody, and Delisting" },
  { id: "11-blockchain-events-and-risk-allocation", label: "11. Blockchain Events and Risk Allocation" },
  { id: "12-trading-rules-and-transaction-execution", label: "12. Trading Rules and Transaction Execution" },
  { id: "13-cards", label: "13. Cards" },
  { id: "14-financial-crimes", label: "14. Financial Crimes" },
  { id: "15-intellectual-property", label: "15. Intellectual Property" },
  { id: "16-confidentiality-and-trade-secrets", label: "16. Confidentiality and Trade Secrets" },
  { id: "17-data-protection", label: "17. Data Protection" },
  { id: "18-disclaimers", label: "18. Disclaimers" },
  { id: "19-limitation-of-liability", label: "19. Limitation of Liability" },
  { id: "20-dispute-resolution", label: "20. Dispute Resolution" },
  { id: "21-termination-and-account-closure", label: "21. Termination and Account Closure" },
  { id: "22-product-testing-terms", label: "22. Product Testing Terms" },
  { id: "23-general", label: "23. General" },
  { id: "24-contact-us", label: "24. Contact Us" },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title={<>Terms of Service</>}
      docRef={<>TOS-01 | Version 1.0</>}
      running={<>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Terms of Service | kai.xyz</>}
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
                <td>TOS-01</td>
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
              <tr>
                <td><strong>Governing Law</strong></td>
                <td>Laws of Switzerland</td>
              </tr>
            </tbody>
          </table>
        </div>
      }
      toc={TOC}
      end={
        <>
          <p className="legal-closing">Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Zug, Switzerland | VQF-Regulated | TOS-01 | Version 1.0 | 2026 | kai.xyz</p>
          <p>TOS-01 | Version 1.0 | 2026 | Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | VQF-Regulated VASP | kai.xyz</p>
        </>
      }
    >
      <section className="doc__sec" id="1-agreement">
        <h2>1. Agreement</h2>
        <p>These Terms of Service (“Terms”) constitute a binding legal agreement (hereinafter “Agreement” or “Terms” where the context permits) between customers and users of Coin Bridge AG (“You”, “Your”) and Coin Bridge AG, a company incorporated in the Canton of Zug, Switzerland, and regulated under membership of VQF - Verein zur Qualitätssicherung von Finanzdienstleistungen, a self-regulatory organisation (SRO) recognised by the Swiss Financial Market Supervisory Authority (FINMA) (“We”, “Us”, “Our”, “Kai”). “Services” in this Agreement refers to digital asset wallets, exchange, conversion, card programs, and such other ancillary services made available to you on the Coin Bridge AG platform at kai.xyz from time to time (“Platform”).</p>
        <p>We may make changes to these Terms from time to time. When we do, we will inform you via available channels including updates to the version control and last updated sections of this document. Unless otherwise stated in a written communication to you, updates to our Terms will become effective on the date of publication. Subject to the provisions of Applicable Laws, updates to our Terms will not apply retroactively.</p>
        <p>For the purposes of these Terms, “Applicable Laws” means the laws of Switzerland applicable to Coin Bridge AG’s operations, including but not limited to the Swiss Anti-Money Laundering Act (AMLA; SR 955.0), VQF Regulations, the Swiss Federal Act on Data Protection (nFADP; SR 235.1), applicable FINMA circulars and guidance, and such other laws, ordinances, and regulations as may be applicable to Coin Bridge AG or its customers from time to time.</p>
      </section>
      <section className="doc__sec" id="2-scope">
        <h2>2. Scope</h2>
        <p>These Terms apply to:</p>
        <ul>
          <li>Coin Bridge AG customers (“you”/“your”) using the Coin Bridge AG (“we”/“our”) mobile or web application, application programming interface (“API”), website at kai.xyz, or such other medium through which Coin Bridge AG officially provides its Services (altogether “Platform”);</li>
          <li>Business clients of the Coin Bridge AG service; and</li>
          <li>End users of introduced businesses consuming Coin Bridge AG’s services through a partner or duly authorised agent.</li>
        </ul>
      </section>
      <section className="doc__sec" id="3-eligibility-requirements">
        <h2>3. Eligibility Requirements</h2>
        <p>You are eligible to use our Services if:</p>
        <ul>
          <li>You are at least 18 years of age at the time of signing up;</li>
          <li>You reside in a country where we have officially disclosed our operational presence and have secured the necessary operational licence or permission;</li>
          <li>You have not been previously convicted of any offence involving fraud, financial crime, or dishonesty;</li>
          <li>You are not signing up to stalk or harass any person;</li>
          <li>You are not signing up to carry out acts or omissions contrary to Applicable Laws;</li>
          <li>You have not previously been exited or offboarded from the Platform; and</li>
          <li>You have completed the onboarding application with true and verifiable information.</li>
        </ul>
        <p>Notwithstanding the above, the Services available to you depend on the country in which you are resident. You may be restricted from viewing or accessing certain Services subject to our internal risk appetite, Applicable Laws, and other factors considered solely at our discretion.</p>
      </section>
      <section className="doc__sec" id="4-account-management">
        <h2>4. Account Management</h2>
        <p>When you sign up to use our Services, you acknowledge and agree that you have read and have a full understanding of our Terms, Risk Warning, Privacy Notice, and the conditions stated in these Terms.</p>
        <h3>4.1 Account Creation and Authorised Persons</h3>
        <p>By creating an account on our Platform, you represent and warrant that the information you have provided is verifiably true and that you have met the eligibility criteria set out in these Terms. Where applicable, you acknowledge and agree that any persons you have authorised to operate your business account equally meet the eligibility criteria.</p>
        <h3>4.2 Password Management</h3>
        <p>You represent and warrant that you will keep your password and all authorisation information private. You acknowledge and agree that any and all transactions initiated with your authorisation information shall be construed as being initiated by you.</p>
        <h3>4.3 Security</h3>
        <p>Coin Bridge AG has implemented technical and governance measures to ensure the security of your account. However, you agree to be responsible for:</p>
        <ul>
          <li>Safeguarding and maintaining control over your credentials, including passwords, personal identification numbers (PINs), API keys, and any other access codes linked to your account;</li>
          <li>Keeping your contact information current to ensure you receive important security notices; and</li>
          <li>Protecting and maintaining control over the email account, phone number, and multi-factor authentication devices or applications connected to your account.</li>
        </ul>
      </section>
      <section className="doc__sec" id="5-transaction-settlement-network-considerations-and-fulfilment">
        <h2>5. Transaction Settlement, Network Considerations, and Fulfilment</h2>
        <ul>
          <li>Where you wish to on-ramp or off-ramp on our Platform, you may use any of the available fiat funding or settlement channels. You acknowledge that fiat-related services are provided by third-party integrations on our Platform. You also authorise us to debit or credit your connected card or accounts or other payment methods available on the Platform (“Payment Method”) in furtherance of your instructions.</li>
          <li>Deposits into your wallets shall meet the following minimum requirements: the deposit must be made from an account or card in your own name; it must be free of all charges, encumbrances, or illegality; it must be made in a currency recognised by our Platform; it must be made into an account provided to you at the time of deposit; and it must be made via approved channels excluding physical cash, cheques, and such other restrictions as may be communicated to you via our available channels.</li>
          <li>Where you have requested an off-ramp service, you agree to instruct us to debit your wallet or applicable digital asset address held on our Platform and provide the fiat value at an exchange rate determined by us, into your preferred Payment Method supported by our Platform, subject to the application of screening, compliance reviews, and such other pre-transaction activities required under Applicable Laws or Coin Bridge AG’s internal policies and procedures.</li>
          <li>If, after due authentication and login to your account, an order for digital asset trade is made from your account, you acknowledge and agree that the order is and shall always be deemed as yours. You further acknowledge and agree that we will not process any reversal of purchase or cancellation of orders after execution.</li>
          <li>In some instances, deposits and transaction execution or fulfilment may experience delays on the Platform. While we will deploy resources to resolve any such issues, you acknowledge and agree that we will bear no liability for such delays.</li>
          <li>Blockchain networks are the processors of your on-chain transactions. You represent and warrant that the transaction information presented to us is true, correct, and intended. You further acknowledge and agree to bear all liability incurred in relation to misrepresentation, falsity, or incorrect information at the point of transaction instruction, including but not limited to missing deposits or withdrawals. You acknowledge that we do not control the blockchain network, and that payment instructions submitted to us constitute an authorisation to submit your transaction to the network for processing. Delays or cancellations by the network, and any damage incurred as a result, shall not be borne by us.</li>
        </ul>
      </section>
      <section className="doc__sec" id="6-fees-charges-and-taxes">
        <h2>6. Fees, Charges, and Taxes</h2>
        <ul>
          <li>We reserve the right to set and make changes to our fees for Services provided to you from time to time. Any fee to be charged will be disclosed to you prior to the execution of your transaction. A schedule of applicable fees is available on the Coin Bridge AG website at kai.xyz, which is incorporated by reference into these Terms. Where there is any conflict between the fee schedule on the website and fees disclosed on our Platform at the time of transaction execution, the provision of the latter shall prevail to the extent of such inconsistency.</li>
          <li>We reserve the right to correct any errors in pricing, account balances, or transaction records resulting from technical malfunctions, system bugs, human error, or external disruptions. This includes the ability to reverse or adjust transactions executed on the basis of such errors, notwithstanding prior settlement or withdrawal. We also reserve the right to clawback any amounts paid or settled to you incorrectly, or as proceeds of unjust enrichment, and to set such amounts off against your available balance to the fullest extent permitted under Applicable Laws.</li>
          <li>You agree to promptly pay all fees and maintain a sufficient balance from which all necessary fees and deductions shall be made. You further agree that we have the right to set off any outstanding payment, fees, charges, or deductions from your existing balance or any amount due to you on our Platform.</li>
          <li>Where applicable, deductions shall be settled from available digital assets on your account, at our sole discretion and at an exchange rate determined by us at the time of deduction, provided that the deducted amount shall be equal to the amount due to us at the time of deduction.</li>
          <li>You agree to bear all taxes, duties, levies, and statutory deductions applicable to your accounts and transactions in compliance with Applicable Laws, including applicable Swiss tax obligations. You further authorise us to make all such deductions necessary from your account where required under Applicable Laws. Unless expressly required under Applicable Laws, you agree to bear personal responsibility for taxes applicable to your trades, transactions, or activities on our Platform, and to indemnify us for any failure to disclose, file, report, withhold, or remit any such applicable tax.</li>
        </ul>
      </section>
      <section className="doc__sec" id="7-risk-acknowledgment-and-indemnities">
        <h2>7. Risk Acknowledgment and Indemnities</h2>
        <p>By using our Services, you acknowledge that you have read and fully understood our Risk Warning along with all other risks associated with dealing in, trading in, or consuming virtual asset services. You agree to indemnify us against any claim arising from your lack of awareness or misunderstanding of those risks.</p>
      </section>
      <section className="doc__sec" id="8-content-moderation">
        <h2>8. Content Moderation</h2>
        <p>Your use of our Platform may involve some form of content creation or communication. You acknowledge and agree to be bound by the communication rules applicable to the Platform and adjacent communication tools used to manage our customer communities. You further agree not to:</p>
        <ul>
          <li>Upload infringing, misrepresented, harmful, fraudulent, or misleading content;</li>
          <li>Falsely attribute a claim to us or misrepresent yourself as our agent, unless otherwise authorised in writing;</li>
          <li>Impersonate our staff or any third party; or</li>
          <li>Create or distribute unsolicited commercial communications or spam, including mass broadcasts, replication of previous marketing materials, or promotion of fake projects or projects with false contact details.</li>
        </ul>
        <p>You acknowledge and agree that you may be exited from the Platform if you breach any of the aforementioned rules or such other Platform guidance as we may issue from time to time.</p>
      </section>
      <section className="doc__sec" id="9-dormancy">
        <h2>9. Dormancy</h2>
        <ul>
          <li>We encourage you to remain active on the Platform. However, if your account remains inactive for a period defined by Applicable Laws, we may classify it — and any assets held within it — as dormant and handle it in accordance with those Applicable Laws. We may require you to retake our verification or complete a compliance review procedure before initiating a new transaction following such dormancy.</li>
          <li>Before taking such action, we may attempt to contact you regarding the status of your account and any unclaimed funds or assets. If we do not receive a response within a reasonable period or within the timeframe specified by Applicable Laws, we will proceed as required under the Applicable Laws governing dormant accounts.</li>
        </ul>
      </section>
      <section className="doc__sec" id="10-asset-listing-custody-and-delisting">
        <h2>10. Asset Listing, Custody, and Delisting</h2>
        <h3>10.1 Listing Discretion</h3>
        <p>We retain the sole and absolute discretion to determine which digital assets are listed on the Platform and made available for trading or exchange (“Assets”), and under what conditions such Assets are listed, subject to Applicable Laws.</p>
        <h3>10.2 Asset Custody</h3>
        <p>Assets held in your wallet as disclosed on the Platform are in Coin Bridge AG’s custody or the custody of service providers engaged by Coin Bridge AG (including Fireblocks). Notwithstanding, you continue to hold title to the asset and may deal with such assets in such a manner as you please, subject to the features available on the Platform, Coin Bridge AG’s policies, and Applicable Laws.</p>
        <h3>10.3 No Endorsement, Disparagement, or Availability Guarantees</h3>
        <p>Our listing or delisting of an Asset does not constitute and should not be construed as an endorsement, guarantee, or recommendation, nor as a disparagement of such Asset or its quality, legality, market value, governing team, sponsor, or underlying project. We expressly disclaim any and all liability relating to the marketing, listing, or delisting of any Asset, and we encourage you to review our Risk Warning before making trading decisions relating to listed Assets.</p>
        <h3>10.4 Suspension or Delisting</h3>
        <p>We retain the sole discretion to suspend, restrict, or permanently remove any Asset (“Delisted Asset”) on the occurrence of any one or more of the following:</p>
        <ul>
          <li>We are required by Applicable Law or on the order of a competent Swiss authority to suspend, restrict, or remove the Asset;</li>
          <li>The Asset or associated issuer is suspected or found to be involved in illegal, fraudulent, or misleading activity;</li>
          <li>The Asset’s blockchain network becomes unstable, compromised, or ceases to function reliably;</li>
          <li>There are material technical or security risks (e.g. protocol exploit, loss of network consensus, or a 51% attack);</li>
          <li>The Asset fails to maintain minimum liquidity, trading volume, or network activity levels as determined by our assessment team; or</li>
          <li>The continued listing of the Asset constitutes a reputational or regulatory risk to Coin Bridge AG and/or its customers.</li>
        </ul>
        <p>We will provide notice where it is reasonably practicable to do so. However, where the circumstances do not permit prior notice, Coin Bridge AG may initiate such suspension, restriction, or permanent removal without notice to you.</p>
        <h3>10.5 Winding-Up Procedure</h3>
        <h4>Notice</h4>
        <p>We will provide reasonable advance notice of any delisting where reasonably practicable. However, we reserve the right to act immediately if required to protect you, comply with law, or mitigate risk or exposure.</p>
        <h4>Withdrawals</h4>
        <p>Upon notice of delisting, you agree to ensure that all your positions in the affected Asset (“Delisted Asset”) are withdrawn, settled, or converted within the timeframe specified by Coin Bridge AG (“Exit Period”).</p>
        <h4>Exit and Access Removal</h4>
        <p>At the expiration of the Exit Period, we will complete the removal of the Asset from our Platform. Any available balance in the Delisted Asset may become unavailable. We reserve the discretion to convert available balances in Delisted Assets to fiat or such other Asset available on our Platform to preserve your balance.</p>
        <h3>10.6 Introduced Business — Sub-Customer Notices</h3>
        <p>Where you onboard Sub-Customers under Introduced Business operations, you shall ensure that all Sub-Customer activities involving any listed Asset comply with FATF Recommendation 15, relevant Travel Rule obligations under Swiss AMLA, and applicable local licensing requirements. You agree to ensure that relevant notices are issued to Sub-Customers ahead of any delisting operation. For the purposes of this clause, “Introduced Business” means business customers who rely on Coin Bridge AG’s infrastructure to create sub-accounts and provide ancillary services to their customers (“Sub-Customers”).</p>
      </section>
      <section className="doc__sec" id="11-blockchain-events-and-risk-allocation">
        <h2>11. Blockchain Events and Risk Allocation</h2>
        <h3>11.1 Forks</h3>
        <p>In the event of a network fork or chain split, Coin Bridge AG shall, in its sole discretion, determine which chain to support. Coin Bridge AG shall have no obligation to support, credit, or enable access to any alternative or resulting digital asset.</p>
        <h3>11.2 Network Upgrades</h3>
        <p>Coin Bridge AG may temporarily suspend access to the Platform or pause transaction processing to accommodate network upgrades or changes. You acknowledge that such suspensions may occur without prior notice.</p>
        <h3>11.3 Airdrops</h3>
        <p>Unless explicitly agreed in writing and under signature by an authorised representative of Coin Bridge AG, you shall not be entitled to any assets created by forks, airdrops, or similar events.</p>
      </section>
      <section className="doc__sec" id="12-trading-rules-and-transaction-execution">
        <h2>12. Trading Rules and Transaction Execution</h2>
        <h3>12.1 Order Categories</h3>
        <p>You may request different order types as made available on our Platform from time to time, including market orders, limit orders, and stop-loss orders. These functionalities are provided on an “AS IS” and “AS AVAILABLE” basis. When you authorise any of these functions, you acknowledge that you understand their implications and will cease to use any function you do not fully understand.</p>
        <h3>12.2 Market Integrity</h3>
        <p>Coin Bridge AG has zero tolerance for market manipulation of any kind, including but not limited to front-running, insider trading, artificial price inflation, wash trading, pump-and-dump schemes, and rug pulls. By using our Services, you acknowledge and agree that you shall not:</p>
        <ul>
          <li>Make representations to mislead, defraud, or deceive any person, entity, user, or Coin Bridge AG, in a bid to take unfair, undue, or illegal advantage;</li>
          <li>Breach the Acceptable Use Policy;</li>
          <li>Trade or attempt to trade while in possession of material non-public information relating to any digital asset listed or traded on the Platform; or</li>
          <li>Assist, facilitate, finance, encourage, or otherwise enable any person or entity to engage in any of the foregoing activities.</li>
        </ul>
        <h3>12.3 Technical Glitches and Interruptions</h3>
        <ul>
          <li>In the event of an outage, network issues, system rollback, or service interruption: (a) transactions may fail to process, be delayed, or appear as pending; (b) duplicate submissions or unacknowledged orders may occur; and (c) you shall verify all affected transactions once Services are restored.</li>
          <li>You acknowledge and agree to promptly notify us if you discover any technical glitch, malfunction, pricing inconsistency, or error on the Platform.</li>
          <li>You represent and warrant that you shall not take unfair, unjust, or illegal advantage of a technical glitch or interruption on our Platform. You further authorise us to debit from your account any amounts owed to us by reason of your exploit of a technical glitch or interruption.</li>
        </ul>
        <h3>12.4 Automated Trading and Bots</h3>
        <p>Where you authorise bots or robo-advisory tools to activate or execute trades on your account, you acknowledge and agree that you shall bear sole responsibility for the activities of such tools. You further represent and warrant that no intrusive or malicious software capable of disrupting or interrupting our operations will be integrated into your account.</p>
      </section>
      <section className="doc__sec" id="13-cards">
        <h2>13. Cards</h2>
        <p>The following terms shall apply, in addition to other Terms where the context permits, when you use card products on the Coin Bridge AG Platform:</p>
        <ul>
          <li>Additional information may be requested from you for the creation of your card. You represent and warrant that any such information provided is yours, true, and verifiable. You acknowledge and agree that we may refuse the card service or any other Coin Bridge AG service if you refuse to provide the necessary information, or if the information provided is found to be untrue, or if in Coin Bridge AG’s sole discretion an account ought not be provided to you having regard to our internal policies and procedures.</li>
          <li>The Coin Bridge AG card is a prepaid card and is not a credit card or a gift card. We may provide virtual or physical cards under the Visa or Mastercard networks through our card-issuing partners. The virtual card may be accessed on the Coin Bridge AG Platform using your displayed PAN, PIN, and other authentication measures available on the Platform.</li>
          <li>After you create a card on the Coin Bridge AG Platform, you will be able to access sensitive data including your PAN, CVV, and expiry date. You may also be required to create a separate PIN (collectively with your PAN, CVV and expiry date, “Authentication Data”). You acknowledge and agree to maintain the privacy and confidentiality of your Authentication Data at all times.</li>
          <li>You may fund your card with your wallet balance or from other sources as Coin Bridge AG may allow from time to time. You represent and warrant that the funds utilised through your card are free of all encumbrances and sourced lawfully. Coin Bridge AG reserves the right to reverse, block, or refuse to process any card payment if we have reason to suspect that funds are sourced unlawfully, are encumbered, or are subject to a sanctions designation under applicable laws and sanctions regimes, including those maintained by SECO, OFAC, the UN Security Council, or the EU.</li>
          <li>Transactions processed by Coin Bridge AG are subject strictly to the Coin Bridge AG Acceptable Use Policy. By using the card product, you agree that your transactions may be screened for compliance with the Acceptable Use Policy and its future amendments. You further agree not to attempt transactions to restricted or prohibited merchants or jurisdictions.</li>
          <li>The Coin Bridge AG card product is available to you at fees charged at different points of your interaction with the Platform including creation, funding, replacement, and transaction execution. For more information on fees, please visit the fees section of our website at kai.xyz. In the event of a conflict between fees displayed on the website and fees displayed on the Coin Bridge AG application at the time of a card-related transaction, the fee displayed on the mobile application shall prevail. You acknowledge and agree that Coin Bridge AG may claw back any fees that are uncharged or undercharged at the time of a transaction due to an operational glitch, network interference, or a Force Majeure event.</li>
          <li>Coin Bridge AG cards are subject to fair use policies. You agree to maintain a minimum balance required to satisfy any recurring payment on your card. You further acknowledge and agree that Coin Bridge AG may disable your card automatically following two consecutive failed payments on your card.</li>
          <li>The reported balance on your Coin Bridge AG account, including card balance, may sometimes differ from the settled balance as the reported balance may not include pending debits, recurring payments, or credit transactions authorised by yourself. Where any payment successfully made by you exceeds the settled balance on your account, thus creating a negative balance (“Negative Balance”), you agree and authorise Coin Bridge AG to debit your account or set off against any incoming funding to your account the debt or deficit created by the Negative Balance. You further agree to promptly pay Coin Bridge AG in satisfaction of such debt or deficit.</li>
          <li>If a transaction is initiated on your card or using your card information without your authorisation, you agree to notify Coin Bridge AG of such transaction and provide sufficient information to assist an internal investigation and resolution.</li>
        </ul>
        <h3>13.1 Card Transaction Limits</h3>
        <p>The following transaction limits apply to Coin Bridge AG card products and may be adjusted from time to time. Cardholders will be notified of material changes via updates to these Terms or on the Platform:</p>
        <div className="legal-table-wrap">
          <table className="legal-table is-stacked">
            <thead>
              <tr>
                <th scope="col">Limit Type</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Limit Type"><strong>Daily Spend Limit</strong></td>
                <td data-label="Description">Maximum aggregate spend of USD 10,000 per calendar day across all online and contactless transactions.</td>
              </tr>
              <tr>
                <td data-label="Limit Type"><strong>Monthly Spend Limit</strong></td>
                <td data-label="Description">Aggregate card transactions shall not exceed USD 20,000 in any rolling 30-day period, unless enhanced verification has been completed and an elevated limit has been approved by Coin Bridge AG.</td>
              </tr>
              <tr>
                <td data-label="Limit Type"><strong>Velocity Restrictions</strong></td>
                <td data-label="Description">Transaction frequency is monitored. More than 2 transactions initiated within any 60-minute window may result in a temporary hold pending review, regardless of monetary limits.</td>
              </tr>
              <tr>
                <td data-label="Limit Type"><strong>Single Transaction Cap</strong></td>
                <td data-label="Description">No single card transaction may exceed USD 10,000 without prior Coin Bridge AG approval. Transactions exceeding this threshold without approval may be automatically declined.</td>
              </tr>
              <tr>
                <td data-label="Limit Type"><strong>Cross-Border Transactions</strong></td>
                <td data-label="Description">Transactions initiated outside your registered country of residence are subject to additional verification and may carry a reduced daily limit of USD 5,000 until verification is complete.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="doc__sec" id="14-financial-crimes">
        <h2>14. Financial Crimes</h2>
        <h3>14.1 Representation and Warranty</h3>
        <p>You represent and warrant that you will always use your account for lawful and fair purposes. You further represent that the identity information you provide at onboarding is a true representation of yourself. You acknowledge and agree that we may restrict or close your account if you are found to be in breach of these representations.</p>
        <h3>14.2 Sanctions</h3>
        <p>We do not provide our Services in or to any entity, specially designated national, country, or jurisdiction that has been sanctioned by Switzerland (SECO), the European Union, the United Nations, the United States Office of Foreign Assets Control (OFAC), the United Kingdom, Canada, or any other applicable sanctions regime that we may apply from time to time. You acknowledge and agree that we may refuse to process transaction requests to or settle transactions received from addresses, persons, entities, specially designated nationals, or jurisdictions listed on any of the aforementioned sanctions lists.</p>
        <p>Nothing on our Platform shall be construed as soliciting patronage from sanctioned entities or countries where the provision of our Services would be deemed illegal.</p>
        <h3>14.3 Lawful Requests for Information</h3>
        <p>As a regulated institution, from time to time, we may receive court orders, execution orders, and requests from law enforcement agencies, MROS, SECO, FINMA, VQF, or cantonal prosecution authorities. You acknowledge and agree that we may comply with such requests and share such information as and when required, subject to our internal policies and procedures and applicable Swiss law.</p>
        <h3>14.4 Compliance Review and Account Restrictions</h3>
        <p>You agree to provide reasonable support to us in the conduct of periodic compliance reviews. Where applicable, you agree to provide requested information within the stipulated timeline to avoid issue escalation or account restrictions.</p>
      </section>
      <section className="doc__sec" id="15-intellectual-property">
        <h2>15. Intellectual Property</h2>
        <ul>
          <li>All rights, title, and interest in and to the Services, including the Platform and all related contents, features, and functionality, are and shall remain the exclusive property of Coin Bridge AG, our licensors, or other content providers we engage, where applicable. These materials are protected by applicable Swiss and international copyright, trademark, patent, trade secret, and other intellectual property laws.</li>
          <li>Except as expressly provided under this Agreement or any other agreement to which you are a direct party, no licence or right is granted to you, whether expressly, by implication, estoppel, or otherwise, to use any copyrighted materials, patents, trade secrets, trademarks, service marks, or other proprietary rights of Coin Bridge AG.</li>
          <li>You must not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any material from the Services without our prior written consent. You must also not alter or remove any copyright or proprietary rights notices appearing on any materials from the Services.</li>
          <li>When you participate in our beta or testing programme, you acknowledge and agree that all intellectual property derived from your suggestions or by reason of your participation in the test group is assigned fully to Coin Bridge AG. You further agree to provide all reasonable support required to give effect to this assignment.</li>
          <li>We reserve the right, in our sole discretion, to suspend or terminate your access to the Services if you breach this Agreement or engage in any unauthorised or infringing use of the Services.</li>
        </ul>
      </section>
      <section className="doc__sec" id="16-confidentiality-and-trade-secrets">
        <h2>16. Confidentiality and Trade Secrets</h2>
        <ul>
          <li>You agree to maintain the confidentiality of any confidential information, including but not limited to support communications, business information, trade secrets, client data, early access documentation, and such other information which by its nature ought to be confidential (“Confidential Information”).</li>
          <li>For the purposes of this Agreement, confidential information shall not include information that: (i) becomes publicly available through no wrongful act or omission on your part; (ii) you lawfully obtain from a third party not under any obligation of confidentiality; (iii) is independently developed by you without reference to or use of our Confidential Information; or (iv) we expressly authorise the disclosure of in writing. Notwithstanding the foregoing, you may disclose confidential information to the extent required by applicable Swiss law, regulation, court order, or governmental directive, provided that, where legally permissible, you give us prompt written notice and a reasonable opportunity to seek a protective order or otherwise contest such disclosure.</li>
          <li>If you participate in our beta or testing programme, you acknowledge and agree to keep confidential the communications, performance information, trade secrets, and other information accessed until the public release of the relevant creative elements.</li>
        </ul>
      </section>
      <section className="doc__sec" id="17-data-protection">
        <h2>17. Data Protection</h2>
        <p>We will process your personal data in accordance with Applicable Laws, our Privacy Notice, Cookie Notice, and our internal data protection and information security policies. Where applicable, you agree to the processing of your personal data for the purpose of performing the Services for which you have engaged us or signed up to our Platform.</p>
        <p>Subject to the provisions of Applicable Laws, you may request to delete your account. We reserve the right under Applicable Laws — including the Swiss Anti-Money Laundering Act (AMLA; SR 955.0) and the Swiss Federal Act on Data Protection (nFADP; SR 235.1) — to retain such information as may be required, including a minimum of ten (10) years following the conclusion of the business relationship for KYC and transaction data.</p>
      </section>
      <section className="doc__sec" id="18-disclaimers">
        <h2>18. Disclaimers</h2>
        <h3>18.1 Electronic Service Disclaimers</h3>
        <p className="caps">YOUR USE OF THE SERVICES IS AT YOUR SOLE RISK. THE SERVICES, INCLUDING THE API, PLATFORM, AND ALL RELATED CONTENT, ARE PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS, WITHOUT ANY WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY.</p>
        <p className="caps">TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE SWISS LAW, NEITHER Coin Bridge AG, ITS AFFILIATES, SERVICE PROVIDERS, PARTNERS, NOR ANY OF THEIR RESPECTIVE DIRECTORS, OFFICERS, EMPLOYEES, AGENTS, OR REPRESENTATIVES (“Coin Bridge AG SERVICE PROVIDERS”) MAKE ANY WARRANTY OR REPRESENTATION AS TO THE OPERATION, AVAILABILITY, SECURITY, RELIABILITY, QUALITY, OR ACCURACY OF THE SERVICES.</p>
        <h3>18.2 Disclaimer of Warranties</h3>
        <p className="caps">WITHOUT LIMITING THE FOREGOING, NEITHER Coin Bridge AG NOR ANY Coin Bridge AG SERVICE PROVIDER WARRANTS THAT: THE SERVICES OR ANY CONTENT WILL BE ACCURATE, COMPLETE, RELIABLE, ERROR-FREE, OR UNINTERRUPTED; ANY DEFECTS OR ERRORS WILL BE CORRECTED; THE SERVICES, PLATFORM, OR SERVERS ARE FREE OF VIRUSES, MALWARE, OR OTHER HARMFUL COMPONENTS; OR THE SERVICES WILL MEET YOUR REQUIREMENTS, EXPECTATIONS, OR INTENDED PURPOSES.</p>
        <p className="caps">TO THE FULLEST EXTENT PERMITTED BY LAW, Coin Bridge AG AND THE Coin Bridge AG SERVICE PROVIDERS HEREBY DISCLAIM ALL WARRANTIES OF ANY KIND — EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE — INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.</p>
        <p>We do not guarantee the identity of any counterparty nor their attribution. We disclaim entirely any claims of control or liability in respect of any goods or services you may sell or trade in exchange with a counterparty.</p>
      </section>
      <section className="doc__sec" id="19-limitation-of-liability">
        <h2>19. Limitation of Liability</h2>
        <ul>
          <li>You acknowledge and agree that all decisions to access or use our Platform, or to enter into, execute, or rely on any transaction or contract, are made solely at your own discretion and risk.</li>
          <li>You are solely responsible for evaluating and determining the suitability, appropriateness, and advisability of any transaction or investment you make through or in connection with the Platform. Neither Coin Bridge AG nor any of our directors, officers, employees, affiliates, agents, service providers, or representatives (“Coin Bridge AG Associates”) shall have any responsibility or liability in relation to your investment decisions or outcomes.</li>
          <li>We have no obligation to contact you or provide advice in connection with changes in market conditions, including disruptions, forks, or volatility affecting any Asset or blockchain network.</li>
          <li>Our entire liability, if any, shall not exceed the total amount earned in fees during the pendency of our relationship, and shall not extend to liability for the acts of any third parties or their agents.</li>
          <li>We will bear no liability for any damage caused by a Force Majeure Event, including but not limited to failure of electronic or mechanical equipment or communication lines, telephone or other interconnect problems, unauthorised access, theft, operator errors, flood, earthquake, disease outbreak, or other events beyond our reasonable control.</li>
        </ul>
      </section>
      <section className="doc__sec" id="20-dispute-resolution">
        <h2>20. Dispute Resolution</h2>
        <h3>20.1 Exhaustion of Alternative Resolution Measures</h3>
        <p>If you have any issue relating to our Platform, you acknowledge and agree that you will first exhaust the internal complaint management process by reaching out through all available channels, including by sending an email to our support team via <a href="mailto:support@kai.xyz">support@kai.xyz</a>.</p>
        <p>Where the issue remains unresolved and a formal dispute has arisen with respect to the performance, construction, or interpretation of these Terms, you will endeavour to exhaust all possible alternative dispute resolution measures — including mediation — before proceeding to a court of competent jurisdiction in Switzerland.</p>
        <h3>20.2 Jurisdiction and Governing Law</h3>
        <p>These Terms are governed by and shall be construed in accordance with the laws of Switzerland (“Applicable Laws”). Any disputes that cannot be resolved by alternative means shall be submitted to the exclusive jurisdiction of the competent courts of the Canton of Zug, Switzerland.</p>
      </section>
      <section className="doc__sec" id="21-termination-and-account-closure">
        <h2>21. Termination and Account Closure</h2>
        <h3>21.1 Account Closure</h3>
        <p>We reserve the sole discretion to determine at what time and in what circumstances an account will be confirmed for exit or closure. We may restrict certain portions of your funds at the time of closure of your account where there is a court order or lawful request mandating a freeze of such funds, where the funds are required to be blocked under applicable sanctions regimes, or such other circumstances as we may determine at our sole discretion.</p>
        <h3>21.2 Termination</h3>
        <p>You may only terminate these Terms by applying to delete your account. The termination becomes effective after the closure of your account. Terms relating to Intellectual Property, Confidentiality, Dispute Resolution, and such other provisions which by design are required to survive the termination of this Agreement, shall survive.</p>
        <p>We may equally terminate this Agreement or close your account by executing a superseding written agreement with you, or at the expiration of seven (7) days’ written notice addressed to the contacts you have provided at verification.</p>
      </section>
      <section className="doc__sec" id="22-product-testing-terms">
        <h2>22. Product Testing Terms</h2>
        <p>From time to time, we may engage you to support our early access or product testing programme (“Test Programme”). The following terms shall apply:</p>
        <ul>
          <li>The provisions of these Terms on Confidentiality and Intellectual Property shall apply to participation in the Test Programme. You acknowledge and agree to assign all intellectual property and creative rights in any of your contributions to Coin Bridge AG.</li>
          <li>You indemnify and hold Coin Bridge AG harmless for any damage or injury caused by your use of the Platform during the test or early access period.</li>
          <li>You acknowledge and agree that a breach of confidentiality terms may not be sufficiently remedied by an injunctive order and that Coin Bridge AG may pursue special damages against you for breach of the provisions of these Terms.</li>
        </ul>
      </section>
      <section className="doc__sec" id="23-general">
        <h2>23. General</h2>
        <ul>
          <li>We may engage subcontractors to assist in delivering the Services, including payments service providers and custodian service providers. You acknowledge and agree that we may share your personal data with these providers where required to perform our obligations under these Terms or as you may further request, in accordance with our Privacy Notice and applicable Swiss law.</li>
          <li>These Terms are personal to you, and you may not assign or transfer any of your rights or obligations under them. However, we may assign or transfer our rights and/or obligations under these Terms at our discretion.</li>
          <li>If any provision of these Terms is found to be illegal, invalid, or unenforceable under applicable Swiss law, the remaining provisions will continue in full force and effect.</li>
        </ul>
      </section>
      <section className="doc__sec" id="24-contact-us">
        <h2>24. Contact Us</h2>
        <p>If you have any questions about these Terms, please contact us at:</p>
        <div className="legal-contact">
          <p><strong>Support: </strong><a href="mailto:support@kai.xyz">support@kai.xyz</a></p>
          <p><strong>Compliance: </strong><a href="mailto:compliance@kai.xyz">compliance@kai.xyz</a></p>
          <p><strong>Legal: </strong><a href="mailto:legal@kai.xyz">legal@kai.xyz</a></p>
          <p><strong>Website: </strong>kai.xyz</p>
          <p><strong>Registered Office: </strong>Coin Bridge AG, Zug, Switzerland</p>
        </div>
      </section>
    </LegalPage>
  );
}

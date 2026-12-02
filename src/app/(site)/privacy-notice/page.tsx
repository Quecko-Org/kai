import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

// Generated from the live privacy-notice.html (text and document markup as
// published); the page around it is components/legal/LegalPage.

const DESCRIPTION =
  "Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Privacy Notice | kai.xyz";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-notice" },
  openGraph: openGraph("Kai — Privacy Notice", DESCRIPTION, "/privacy-notice"),
};

const TOC = [
  { id: "1-general-introduction", label: "1. General Introduction" },
  { id: "2-why-does-a-crypto-exchange-want-my-data", label: "2. Why Does a Crypto Exchange Want My Data?" },
  { id: "3-the-data-we-collect", label: "3. The Data We Collect" },
  { id: "4-what-we-do-with-your-data", label: "4. What We Do With Your Data" },
  { id: "5-how-long-we-retain-your-data", label: "5. How Long We Retain Your Data" },
  { id: "6-your-rights-as-a-data-subject", label: "6. Your Rights as a Data Subject" },
  { id: "7-blockchain-analytics-and-automated-processing", label: "7. Blockchain Analytics and Automated Processing" },
  { id: "8-with-whom-may-we-share-your-data", label: "8. With Whom May We Share Your Data?" },
  { id: "9-age-requirement-and-child-protection", label: "9. Age Requirement and Child Protection" },
  { id: "10-account-deletion-and-erasure", label: "10. Account Deletion and Erasure" },
  { id: "11-contact-us", label: "11. Contact Us" },
];

export default function PrivacyNoticePage() {
  return (
    <LegalPage
      title={<>Privacy Notice</>}
      docRef={<>PN-POL-01 | Version 1.2</>}
      running={<>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Privacy Notice | kai.xyz</>}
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
                <td>PN-POL-01</td>
              </tr>
              <tr>
                <td><strong>Version</strong></td>
                <td>1.2</td>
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
                <td><strong>DPO Contact</strong></td>
                <td><a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      }
      toc={TOC}
      end={
        <>
          <p className="legal-closing">Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Zug, Switzerland | VQF-Regulated | PN-POL-01 | Version 1.2 | 2026 | kai.xyz</p>
          <p>PN-POL-01 | Version 1.2 | 2026 | Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | VQF-Regulated VASP | kai.xyz</p>
        </>
      }
    >
      <section className="doc__sec" id="1-general-introduction">
        <h2>1. General Introduction</h2>
        <p>Welcome to Coin Bridge AG (“Kai”, “We”, “Our”). We are redefining how our customers (“You”) experience digital asset services — starting with our commitment to transparency about the data you share with us.</p>
        <p>This Privacy Notice explains the categories of personal data we collect from you, why we collect it, what we do with it, our obligations to you, and how you can exercise your rights under Swiss law.</p>
        <p>Coin Bridge AG is a Virtual Asset Service Provider (VASP) incorporated in the Canton of Zug, Switzerland, and regulated under membership of VQF - Verein zur Qualitätssicherung von Finanzdienstleistungen, a self-regulatory organisation (SRO) recognised by the Swiss Financial Market Supervisory Authority (FINMA). We process your personal data in accordance with the Swiss Federal Act on Data Protection (nFADP; SR 235.1) and applicable Federal Data Protection and Information Commissioner (FDPIC) guidance.</p>
        <h3>Scope</h3>
        <p>This Privacy Notice applies to you if:</p>
        <ul>
          <li>You are a Coin Bridge AG customer; or</li>
          <li>You are a prospective Coin Bridge AG customer reviewing our website at kai.xyz or any of our products.</li>
        </ul>
      </section>
      <section className="doc__sec" id="2-why-does-a-crypto-exchange-want-my-data">
        <h2>2. Why Does a Crypto Exchange Want My Data?</h2>
        <p>We understand that sharing personal data is not something anyone does lightly — especially in an industry that often promises greater privacy. So here is the honest explanation.</p>
        <p>Coin Bridge AG is a regulated VASP. Our regulator — VQF, acting under the authority of FINMA — has expectations of us, including the duty to know our customers (KYC) and to apply anti-money laundering and counter-terrorist financing controls (AML/CFT) pursuant to the Swiss AMLA (SR 955.0). We also need this data to detect when a fraud event or suspicious activity is occurring on your account.</p>
        <p>In some cases, we also collect your data to notify you promptly about changes to our services, new offerings, and important account information.</p>
        <p>We want to assure you that we do not collect data blindly or unnecessarily. We collect only the minimum required to deliver our services to you, and we apply industry-leading technical and organisational measures to protect it.</p>
      </section>
      <section className="doc__sec" id="3-the-data-we-collect">
        <h2>3. The Data We Collect</h2>
        <p>The table below sets out the categories of personal data we collect, why we collect them, and the applicable Swiss legal basis under the nFADP:</p>
        <div className="legal-table-wrap">
          <table className="legal-table is-stacked">
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">Why We Collect It</th>
                <th scope="col">Legal Basis (nFADP)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Category">Bio-data Full legal name Email address Residential address Date of birth</td>
                <td data-label="Why We Collect It">To complete our Know Your Customer (KYC) and Customer Due Diligence (CDD) obligations under AMLA and VQF Regulations.</td>
                <td data-label="Legal Basis (nFADP)">Compliance with a legal obligation (AMLA, VQF Regulations)</td>
              </tr>
              <tr>
                <td data-label="Category">Identity Information Government-issued identity document Tax identification number</td>
                <td data-label="Why We Collect It">To confirm the true identity of anyone accessing our services, and to fulfil KYC requirements under Swiss law.</td>
                <td data-label="Legal Basis (nFADP)">Compliance with a legal obligation (AMLA, VQF Regulations)</td>
              </tr>
              <tr>
                <td data-label="Category">Financial Information Transaction history and ancillary transaction data Beneficiary bank accounts Beneficiary wallet addresses</td>
                <td data-label="Why We Collect It">To comply with applicable laws; to process your transactions; to implement the FATF Travel Rule; and to flag potentially unauthorised or suspicious transactions.</td>
                <td data-label="Legal Basis (nFADP)">Performance of contract; Compliance with legal obligation (AMLA, VQF Regulations, FATF Travel Rule)</td>
              </tr>
              <tr>
                <td data-label="Category">Cookies and tracking technologies (optional)</td>
                <td data-label="Why We Collect It">To enable us to provide the best service, remember your preferences, and personalise our service delivery.</td>
                <td data-label="Legal Basis (nFADP)">Consent (where optional); Legitimate interests (where strictly necessary)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="doc__sec" id="4-what-we-do-with-your-data">
        <h2>4. What We Do With Your Data</h2>
        <ul>
          <li>Account verification – We do not merely collect your data at onboarding; we verify its accuracy before storing it. This is required by Swiss law and helps us flag unauthorised access.</li>
          <li>Service delivery – Without your account information, we would be unable to process your transactions or provide our services to you.</li>
          <li>Marketing updates and communications – To inform you of our latest updates, asset listings and delistings, changes to your account, and requests for information, where you have opted in to receive such communications.</li>
          <li>Compliance with lawful requests – We may receive lawful requests from public authorities, FINMA, VQF, MROS, or SECO relating to your personal data. Where we have validated such a request and confirmed compliance with applicable Swiss law, we may share your data with the requesting authority. For further information, please review our data subject rights section or contact us at <a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a>.</li>
        </ul>
      </section>
      <section className="doc__sec" id="5-how-long-we-retain-your-data">
        <h2>5. How Long We Retain Your Data</h2>
        <p>The length of time we retain your personal data is governed by applicable Swiss law, in particular the AMLA and nFADP:</p>
        <ul>
          <li>KYC and transaction data: retained for a minimum of ten (10) years after the conclusion of our business relationship with you, in accordance with Art. 7 AMLA and VQF record-keeping requirements.</li>
          <li>Marketing data: retained for a maximum of three (3) years after the conclusion of our business relationship, or until you withdraw consent, whichever is earlier.</li>
        </ul>
        <p>If you have any further questions about our data retention practices, please contact us at <a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a>.</p>
      </section>
      <section className="doc__sec" id="6-your-rights-as-a-data-subject">
        <h2>6. Your Rights as a Data Subject</h2>
        <p>You have rights under the Swiss Federal Act on Data Protection (nFADP; SR 235.1). Your key rights are set out below:</p>
        <ul>
          <li>Right of access – You may request access to the personal data we hold about you and information about how we process it.</li>
          <li>Right to data portability – You may request that we transfer your personal data to a third party, in a structured and machine-readable format, where technically feasible.</li>
          <li>Right to erasure – You may request the deletion of your personal data. Please note that we are legally required to retain your KYC information for a minimum of ten (10) years after the closure of your account, in accordance with Art. 7 AMLA. We cannot erase data subject to mandatory retention obligations.</li>
          <li>Right to rectification – You may request the correction or updating of inaccurate personal data we hold about you, such as a change of name or updated address.</li>
          <li>Right to withdraw consent – Where we process your personal data on the basis of your consent, you may withdraw that consent at any time without affecting the lawfulness of processing carried out prior to withdrawal.</li>
          <li>Right to object – You may object to the processing of your personal data where we rely on legitimate interests as our legal basis.</li>
          <li>Right to lodge a complaint – If you have concerns about our data processing practices, please contact us first at <a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a>. If your concern is not resolved to your satisfaction, you have the right to lodge a complaint with the Federal Data Protection and Information Commissioner (FDPIC) at <a href="https://www.fdpic.ch" target="_blank" rel="noopener">www.fdpic.ch</a>.</li>
        </ul>
        <p>To exercise any of the rights set out in this notice, please submit a Data Subject Access Request (DSAR) by contacting our Data Protection Officer at <a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a> or via the request form available on our website at kai.xyz.</p>
      </section>
      <section className="doc__sec" id="7-blockchain-analytics-and-automated-processing">
        <h2>7. Blockchain Analytics and Automated Processing</h2>
        <ul>
          <li>Coin Bridge AG utilises advanced compliance tools — including Chainalysis for blockchain analytics and Sumsub for identity verification — for functions such as onboarding, transaction monitoring, and risk management. These tools automate data processing at scale. We ensure they are regularly tuned to avoid disproportionate impact on our customers.</li>
          <li>All automated decisions are subject to human oversight in the decision-making process to manage the risk of error, misdiagnosis, or false positives. You may request that any automated decision affecting you be reviewed by a member of our Compliance team.</li>
          <li>Please keep your wallet addresses and passwords secure. While wallet addresses are pseudonymous, de-anonymisation is possible in some circumstances. Coin Bridge AG applies organisational and technical measures to protect your data. We ask that you assist us by adopting safe practices with your private information.</li>
        </ul>
      </section>
      <section className="doc__sec" id="8-with-whom-may-we-share-your-data">
        <h2>8. With Whom May We Share Your Data?</h2>
        <p>We may share your personal data with the following categories of recipients, only to the extent necessary and in accordance with applicable Swiss law:</p>
        <ul>
          <li>Third parties expressly authorised by yourself;</li>
          <li>Internally with Coin Bridge AG staff who have a genuine need to access the data;</li>
          <li>Identity verification and screening service providers (including Sumsub and Chainalysis);</li>
          <li>Sub-processors who provide operational or technical services to Coin Bridge AG;</li>
          <li>Professional advisors and external consultants bound by non-disclosure agreements or professional duties of confidentiality; and</li>
          <li>Competent Swiss authorities, including MROS, SECO, FINMA, VQF, or cantonal prosecution authorities, where required or permitted by applicable law.</li>
        </ul>
        <p>Where we transfer personal data outside Switzerland, we do so only in accordance with Art. 16 nFADP — either to countries recognised by the Swiss Federal Council as providing an adequate level of data protection, or under appropriate safeguards such as standard contractual clauses approved by the FDPIC.</p>
      </section>
      <section className="doc__sec" id="9-age-requirement-and-child-protection">
        <h2>9. Age Requirement and Child Protection</h2>
        <ul>
          <li>Coin Bridge AG’s services are reserved exclusively for adults aged 18 years and above. If you are below 18 years of age, we are unable to provide our services to you at this time.</li>
          <li>If you believe we have incorrectly assessed your age, please contact our Data Protection Officer at <a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a>. By using our services, you represent to Coin Bridge AG that you are an adult and fulfil all eligibility requirements set out in our Terms of Service.</li>
        </ul>
      </section>
      <section className="doc__sec" id="10-account-deletion-and-erasure">
        <h2>10. Account Deletion and Erasure</h2>
        <p>We value all our customers. However, if you wish to close your account, we have made provision for that. Please note the following important information about our account deletion process:</p>
        <h4>Deletion is Permanent</h4>
        <p>Following your deletion request, there is a short withdrawal window during which you may change your mind. Once that window closes, your deleted data is permanently removed from active systems and is no longer accessible to you.</p>
        <h4>We May Decline Your Deletion Request</h4>
        <p>In certain cases, Coin Bridge AG may be unable to fulfil a deletion request, including:</p>
        <ul>
          <li>To comply with a legal rule, regulatory requirement, or supervisory obligation;</li>
          <li>Where there is a pending court order or lawful law enforcement request relating to your account;</li>
          <li>Where we have reasonable grounds for suspicion in relation to your request or account; or</li>
          <li>In pursuit of a legitimate public or regulatory interest.</li>
        </ul>
        <h4>We May Retain Certain Data After Account Closure</h4>
        <p>Even following account closure, certain categories of personal data may be retained, including:</p>
        <ul>
          <li>Where we are required by applicable law to retain the data (including mandatory AMLA retention periods);</li>
          <li>Where we have received a lawful request from MROS, FINMA, VQF, or a law enforcement authority relating to the data;</li>
          <li>Where there is a court order requiring preservation of personal data; or</li>
          <li>Such other circumstances as we may communicate to you on a case-by-case basis.</li>
        </ul>
      </section>
      <section className="doc__sec" id="11-contact-us">
        <h2>11. Contact Us</h2>
        <p>If you have any questions about this Privacy Notice, our data protection compliance programme, or wish to exercise your rights as a data subject, please contact us via any of the following:</p>
        <div className="legal-contact">
          <p><strong>Data Protection Officer (DPO): </strong><a href="mailto:privacy@kai.xyz">privacy@kai.xyz</a></p>
          <p><strong>Support: </strong><a href="mailto:support@kai.xyz">support@kai.xyz</a></p>
          <p><strong>Website: </strong>kai.xyz</p>
          <p><strong>Registered Office: </strong>Coin Bridge AG, Zug, Switzerland</p>
        </div>
        <p>You also have the right to lodge a complaint with the Federal Data Protection and Information Commissioner (FDPIC) at <a href="https://www.fdpic.ch" target="_blank" rel="noopener">www.fdpic.ch</a> if you are not satisfied with our response to your enquiry or complaint.</p>
      </section>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

// Generated from the live cookie-notice.html (text and document markup as
// published); the page around it is components/legal/LegalPage.

const DESCRIPTION =
  "Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Cookie Notice | kai.xyz";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description: DESCRIPTION,
  alternates: { canonical: "/cookie-notice" },
  openGraph: openGraph("Kai — Cookie Notice", DESCRIPTION, "/cookie-notice"),
};

const TOC = [
  { id: "1-introduction", label: "1. Introduction" },
  { id: "2-about-cookies", label: "2. About Cookies" },
  { id: "3-how-do-we-use-cookies", label: "3. How Do We Use Cookies?" },
  { id: "4-cookie-log", label: "4. Cookie Log" },
  { id: "5-cookie-management", label: "5. Cookie Management" },
  { id: "6-legal-basis-for-cookie-processing", label: "6. Legal Basis for Cookie Processing" },
  { id: "7-contact-us", label: "7. Contact Us" },
];

export default function CookieNoticePage() {
  return (
    <LegalPage
      title={<>Cookie Notice</>}
      docRef={<>CN-POL-01 | Version 1.2</>}
      running={<>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Cookie Notice | kai.xyz</>}
      company={<>Coin Bridge AG DBA. KAI</>}
      location={<>Zug, Switzerland | VQF-Regulated VASP</>}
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
                <td>CN-POL-01</td>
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
                <td><strong>DPO Contact</strong></td>
                <td><a href="mailto:privacy@Kai.xyz">privacy@Kai.xyz</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      }
      toc={TOC}
      end={
        <>
          <p className="legal-closing">Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | Zug, Switzerland | VQF-Regulated | CN-POL-01 | Version 1.2 | 2026 | Confidential</p>
          <p>CN-POL-01 | Version 1.2 | 2026 | Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) | VQF-Regulated VASP | Confidential</p>
        </>
      }
    >
      <section className="doc__sec" id="1-introduction">
        <h2>1. Introduction</h2>
        <p>This Cookie Notice sets out how Coin Bridge AG (“We”, “Our”, “Us”, “Kai”) uses cookies on our users’ (“You”, “User”) website(s) and mobile application (collectively, the “Platform”).</p>
        <p>Coin Bridge AG a subsidiary of D.L. Certify Global Group Ltd. (Cyprus) is a Virtual Asset Service Provider (VASP) incorporated in the Canton of Zug, Switzerland, and regulated under membership of VQF - Verein zur Qualitätssicherung von Finanzdienstleistungen, a self-regulatory organisation (SRO) recognised by the Swiss Financial Market Supervisory Authority (FINMA). Coin Bridge AG processes personal data in accordance with the Swiss Federal Act on Data Protection (nFADP; SR 235.1) and applicable FDPIC guidance.</p>
      </section>
      <section className="doc__sec" id="2-about-cookies">
        <h2>2. About Cookies</h2>
        <p>Cookies are small, text-based files that are stored locally on your browser or device to enable a wide range of functions. They help us to remember details about your visit, making it easier for you to return and enjoy a more personalised and useful experience.</p>
        <p>When you accept cookies on our Platform, we download this small file onto your device, which assists us in providing the best possible service to you. However, not all cookies are optional — some are strictly necessary for access to and operation of the Platform.</p>
      </section>
      <section className="doc__sec" id="3-how-do-we-use-cookies">
        <h2>3. How Do We Use Cookies?</h2>
        <p>Below is an explanation of the types and functions of cookies we use:</p>
        <h4>Functional Cookies</h4>
        <p>These cookies make our Platform work properly and remember your preferences. They:</p>
        <ul>
          <li>Store choices such as language or display settings;</li>
          <li>Keep session information, including pending trades;</li>
          <li>Help run the features you request; and</li>
          <li>Improve product performance and reliability.</li>
        </ul>
        <h4>Security Cookies</h4>
        <p>These necessary cookies are used to keep your account and data safe. They:</p>
        <ul>
          <li>Authenticate users and block unauthorised access;</li>
          <li>Help prevent spam, fraud, and abuse; and</li>
          <li>Track service outages and help identify potential causes.</li>
        </ul>
        <h4>Analytics Cookies</h4>
        <p>These cookies help us understand how you use our services and Platform. They:</p>
        <ul>
          <li>Measure site traffic and user engagement; and</li>
          <li>Improve service design and content quality.</li>
        </ul>
        <h4>Marketing and Advertising Cookies</h4>
        <p>These cookies display and help measure advertisements and marketing performance on our Platform. They:</p>
        <ul>
          <li>Display personalised or general advertisements;</li>
          <li>Limit how often you see the same advertisements; and</li>
          <li>Measure advertisement performance and conversion rates.</li>
        </ul>
        <h4>Personalisation Cookies</h4>
        <p>These cookies are used to tailor your experience and recommendations. They:</p>
        <ul>
          <li>Show relevant content and search results;</li>
          <li>Customise suggestions and recommendations; and</li>
          <li>May use your location (if enabled by you).</li>
        </ul>
        <p>Even if you disable personalisation cookies, some features may still adapt based on your language, device type, or location.</p>
      </section>
      <section className="doc__sec" id="4-cookie-log">
        <h2>4. Cookie Log</h2>
        <p>The table below lists some of the cookies we use, their categories, their functions, and whether they are first-party or third-party cookies. This is not an exhaustive list. If you have any specific enquiry about any listed or unlisted cookie discovered on our Platform, please contact our Data Protection Officer at <a href="mailto:privacy@Kai.xyz">privacy@Kai.xyz</a>.</p>
        <div className="legal-table-wrap is-wide">
          <table className="legal-table is-stacked is-dense">
            <thead>
              <tr>
                <th scope="col">Cookie</th>
                <th scope="col">Domain</th>
                <th scope="col">Description</th>
                <th scope="col">Processor</th>
                <th scope="col">Duration</th>
                <th scope="col">Type</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Cookie">YSC</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Set by YouTube to track views of embedded videos.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Analytics</td>
              </tr>
              <tr>
                <td data-label="Cookie">VISITOR_<wbr />INFO1_<wbr />LIVE</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Set by YouTube to measure bandwidth and determine player interface version.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">6 months</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">VISITOR_<wbr />PRIVACY_<wbr />METADATA</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Set by YouTube to store cookie consent state for the current domain.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">6 months</td>
                <td data-label="Type">Necessary</td>
              </tr>
              <tr>
                <td data-label="Cookie">__<wbr />Secure-ROLLOUT_<wbr />TOKEN</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">YouTube rollout token cookie.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">6 months</td>
                <td data-label="Type">Other</td>
              </tr>
              <tr>
                <td data-label="Cookie">__<wbr />cf_<wbr />bm.<wbr />kai</td>
                <td data-label="Domain">zendesk.com</td>
                <td data-label="Description">Set by Cloudflare to support Bot Management.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">1 Hour</td>
                <td data-label="Type">Necessary</td>
              </tr>
              <tr>
                <td data-label="Cookie">_<wbr />cfuvid.<wbr />kai</td>
                <td data-label="Domain">zendesk.com</td>
                <td data-label="Description">Set by Cloudflare to track sessions and maintain consistency.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Necessary</td>
              </tr>
              <tr>
                <td data-label="Cookie">_<wbr />cfuvid.<wbr />cdn</td>
                <td data-label="Domain">webflow.com</td>
                <td data-label="Description">Set by Cloudflare to track sessions and optimise user experience.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Necessary</td>
              </tr>
              <tr>
                <td data-label="Cookie">__<wbr />Secure-YEC</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">YouTube encrypted cookie.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Past</td>
                <td data-label="Type">Other</td>
              </tr>
              <tr>
                <td data-label="Cookie">ZD-suid</td>
                <td data-label="Domain">Kai.xyz</td>
                <td data-label="Description">Zendesk support user identifier.</td>
                <td data-label="Processor">First Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Other</td>
              </tr>
              <tr>
                <td data-label="Cookie">kai.<wbr />clientId</td>
                <td data-label="Domain">Kai.xyz</td>
                <td data-label="Description">Platform client identifier cookie.</td>
                <td data-label="Processor">First Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Other</td>
              </tr>
              <tr>
                <td data-label="Cookie">ZD-buid</td>
                <td data-label="Domain">Kai.xyz</td>
                <td data-label="Description">Zendesk browser user identifier.</td>
                <td data-label="Processor">First Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Other</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt.<wbr />innertube::<wbr />nextId</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Registers a unique ID to store data on YouTube videos the user has viewed.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Advertisement</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-connected-devices</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores video preferences of the user using embedded YouTube video.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">ytidb::<wbr />LAST_<wbr />RESULT_<wbr />ENTRY_<wbr />KEY</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores the last YouTube search result entry clicked by the user to improve future search results.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt.<wbr />innertube::<wbr />requests</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Registers a unique ID to store data on YouTube videos the user has viewed.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Advertisement</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-device-id</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores video preferences of the user using embedded YouTube video.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Never</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-session-name</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores the user’s video player preferences using embedded YouTube video.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-fast-check-period</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores the user’s video player preferences for embedded YouTube videos.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-session-app</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores user preferences and information about the embedded YouTube video player interface.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-cast-available</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores whether casting is available on the user’s YouTube video player.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Functional</td>
              </tr>
              <tr>
                <td data-label="Cookie">yt-remote-cast-installed</td>
                <td data-label="Domain">youtube.com</td>
                <td data-label="Description">Stores the user’s video player preferences using embedded YouTube video.</td>
                <td data-label="Processor">Third Party</td>
                <td data-label="Duration">Session</td>
                <td data-label="Type">Functional</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="doc__sec" id="5-cookie-management">
        <h2>5. Cookie Management</h2>
        <p>Ultimately, the choice of whether to accept optional cookies is yours. However, declining optional cookies may materially affect the quality of the service available to you on our Platform. Below are steps you may take to manage cookies on your devices:</p>
        <h4>Browser Settings</h4>
        <p>On most browsers, you can control how cookies are stored and used during your browsing session. You can also delete cookies and clear your browsing data at any time. For instance, in Google Chrome, you can manage these settings at chrome://settings/cookies to:</p>
        <ul>
          <li>Delete existing cookies;</li>
          <li>Allow or block cookies entirely; and</li>
          <li>Set cookie preferences for specific websites.</li>
        </ul>
        <p>Chrome also offers Incognito mode, which automatically clears cookies and browsing history from those private windows once you close them.</p>
        <h4>Other Applications</h4>
        <p>You can control how device identifiers and similar technologies are used to recognise your device or application activity. For instance, you can manage the Advertising ID on Android or Apple’s Advertising Identifier (IDFA) in your device’s privacy settings. Application-specific identifiers can usually be managed directly within the application’s Privacy or Security settings, allowing you to limit tracking or reset identifiers whenever you choose.</p>
        <h4>Third-Party Cookies</h4>
        <ul>
          <li>Coin Bridge AG may use cookies and similar technologies set by trusted third-party partners to enhance your experience and improve our services on the Platform. These cookies are not placed directly by Coin Bridge AG but by external providers that help deliver certain features or integrations.</li>
          <li>Third-party cookies are used for purposes including the following:
            <ul>
              <li>To understand how users interact with our Platform and improve performance (e.g. Google Analytics);</li>
              <li>To deliver relevant advertisements and measure campaign effectiveness (e.g. Google Ads, Meta Ads); and</li>
              <li>To enable embedded content or integrations such as chat support, payment gateways, or social media features (e.g. support videos hosted on YouTube).</li>
            </ul>
          </li>
          <li>You can manage or disable optional third-party cookies through your device or application settings. Please note that blocking these cookies may affect certain Platform features, such as personalised content, analytics insights, or advertisement relevance.</li>
          <li>Third-party providers are responsible for how they use the information they collect through their cookies. We encourage you to review their respective privacy or cookie policies for more details on how your data is processed by them.</li>
        </ul>
      </section>
      <section className="doc__sec" id="6-legal-basis-for-cookie-processing">
        <h2>6. Legal Basis for Cookie Processing</h2>
        <p>In accordance with the Swiss Federal Act on Data Protection (nFADP; SR 235.1) and applicable FDPIC guidance, Coin Bridge AG processes personal data collected through cookies on the following bases:</p>
        <ul>
          <li>Strictly necessary cookies: processed on the basis of Coin Bridge AG’s legitimate interests in operating a secure and functional Platform, and to fulfil its contractual obligations to users;</li>
          <li>Analytics, personalisation, and marketing cookies: processed on the basis of your freely given, specific, and informed consent, which you may withdraw at any time through your cookie preferences or browser settings.</li>
        </ul>
        <p>Where Coin Bridge AG relies on consent for cookie processing, you may withdraw that consent at any time without affecting the lawfulness of processing carried out prior to withdrawal.</p>
      </section>
      <section className="doc__sec" id="7-contact-us">
        <h2>7. Contact Us</h2>
        <p>If you have any questions or enquiries about this Cookie Notice, you may reach out to:</p>
        <div className="legal-contact">
          <p><strong>Data Protection Officer: </strong><a href="mailto:privacy@Kai.xyz">privacy@Kai.xyz</a></p>
          <p><strong>Support Team: </strong><a href="mailto:support@Kai.xyz">support@Kai.xyz</a></p>
        </div>
      </section>
    </LegalPage>
  );
}

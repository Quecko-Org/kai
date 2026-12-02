// Sending a waitlist sign-up. Unchanged from the live waitlist.html: same
// endpoint, same payload, same transport. Only the code moved here.
//
// WAITLIST_ENDPOINT is the Google Apps Script web app URL from
// apps-script/waitlist.gs (it ends in /exec). The script appends one row per
// lead to the Kai waitlist Sheet, rejects the request when "company" is not
// empty (honeypot) and rate-limits repeat submissions.
//
// The body is sent as text/plain so the browser does not send a CORS
// preflight, which Apps Script cannot answer. The script parses it as JSON.
// Apps Script always answers 200, so success or failure is in the body.

export const WAITLIST_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbw7d2BN4UlQ54ZoNCc92RQSu6-BsJ9xuZZELcA7YPFhG4D2cvp61BJbLNarrfsGGEk1/exec";

/** The exact words next to the marketing box. They are stored with the lead as
 *  proof of what the person agreed to, so they must match what the form shows. */
export const CONSENT_TEXT =
  "I agree to receive marketing emails from Kai. I can unsubscribe at any time. Read our Privacy Notice.";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// accepts example.com, www.example.com and https://example.com/path
export const WEBSITE_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(:\d+)?([\/?#][^\s]*)?$/i;

export type WaitlistPayload = {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  isBusiness: boolean;
  businessName: string | null;
  businessWebsite: string | null;
  /** Honeypot. Always empty for people. */
  company: string;
  marketingConsent: boolean;
  consentTextShown: string | null;
  consentGivenAtUtc: string | null;
  /** The page the person came from, kept for the lead email. */
  sourcePage: string;
  submittedAtUtc: string;
};

export async function sendWaitlist(payload: WaitlistPayload): Promise<void> {
  const res = await fetch(WAITLIST_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Request failed: " + res.status);
  const result = (await res.json()) as { ok?: boolean; error?: string };
  if (!result.ok) throw new Error("Rejected: " + result.error);
}

/** Where the person came from. On the waitlist page that is the referrer,
 *  remembered for the session so a reload does not lose it (as before). In the
 *  header dialog it is simply the page the dialog was opened on. */
export function sourcePageFor(where: "page" | "dialog"): string {
  if (where === "dialog") return location.href;
  let source = document.referrer || "";
  try {
    const stored = sessionStorage.getItem("kaiWaitlistSource");
    if (stored) source = stored;
    else if (source) sessionStorage.setItem("kaiWaitlistSource", source);
  } catch {
    // private mode: not important
  }
  return source;
}

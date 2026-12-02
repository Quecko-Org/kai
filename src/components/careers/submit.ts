// Sending a job application: the same Apps Script endpoint, payload, file
// checks and messages as the live job pages (careers/*.html). The script
// behind the endpoint is apps-script/careers.gs; it checks the captcha token
// with Cloudflare (the secret key stays in its Script Properties), drops
// submissions whose honeypot field is filled, stores the CV and logs the row.

export { EMAIL_RE } from "@/components/waitlist/submit";

export const CAREERS_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzgOnH4wKAjy8rEL-akVGsBNqkubtcBwTkU89NRJtLr-938FjgJF1QZD-6keKTmDW-t/exec";

/** Cloudflare Turnstile. The live pages could also be switched to reCAPTCHA;
 *  that path was never used and is not carried over. */
export const CAPTCHA_PROVIDER = "turnstile";
/** The public site key. The hostname a page runs on must be added to this
 *  key in the Cloudflare dashboard, or the captcha fails (and so the form). */
export const CAPTCHA_SITE_KEY = "0x4AAAAAAGQwtwPTw4e4fbmF";

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_COVER_CHARS = 1200;
const ALLOWED_EXT = ["pdf", "doc", "docx"];
const ALLOWED_MIME = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export const MESSAGES = {
  firstName: "Please enter your first name.",
  lastName: "Please enter your last name.",
  email: "Please enter a valid email address.",
  phone: "Please select a country code and enter your phone number.",
  resume: "Please attach your resume or CV.",
  cover: "Please keep this under 1,200 characters.",
  notConfigured: "Applications are not switched on yet. Please check back shortly.",
  failed: "Something went wrong and your application was not sent. Please try again.",
};

/** "" when the file is fine, otherwise the message to show. */
export function fileProblem(file: File | null | undefined): string {
  if (!file) return MESSAGES.resume;
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const extOk = ALLOWED_EXT.includes(ext);
  // some systems report no type for .doc/.docx; the extension then decides
  const mimeOk = !file.type || ALLOWED_MIME.includes(file.type);
  if (!extOk || !mimeOk) return "That file type is not accepted. Please attach a PDF, DOC or DOCX file.";
  if (file.size > MAX_FILE_BYTES) return "That file is larger than 10MB. Please attach a smaller file.";
  return "";
}

export function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read_failed"));
    reader.onload = () => {
      const result = String(reader.result || "");
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : "");
    };
    reader.readAsDataURL(file);
  });
}

/** Field for field what the live pages send, in the same order. */
export type ApplicationPayload = {
  positionAppliedFor: string;
  firstName: string;
  lastName: string;
  email: string;
  /** "+357 99123456": the country code, a space, the number as typed. */
  phone: string;
  coverLetter: string;
  /** The honeypot; the Apps Script drops the submission when it is filled. */
  company: string;
  captchaToken: string;
  captchaProvider: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  /** The file, base64 encoded. */
  fileData: string;
};

export async function sendApplication(payload: ApplicationPayload): Promise<void> {
  // text/plain keeps this a "simple" request with no CORS preflight, which
  // Apps Script web apps cannot answer
  const res = await fetch(CAREERS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Request failed: " + res.status);
  // Apps Script always answers 200, so the result is in the body
  const result = (await res.json()) as { ok?: boolean; error?: string };
  if (!result.ok) throw new Error("Rejected: " + result.error);
}

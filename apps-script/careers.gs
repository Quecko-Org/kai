/**
 * Kai careers application handler.
 *
 * The kai.xyz site is static (S3 + CloudFront), so there is no server to hold a
 * service-account key. This Apps Script web app is the equivalent official
 * Google credential: it runs as the account that owns it, so it can write to
 * Drive and Sheets and send mail without any secret being stored in the
 * website repository. The waitlist form on the same site already works this way.
 *
 * ───────────────────────────────────────────────────────────────────────────
 * SETUP, in order
 *
 * 1. Fill in the three IDs below (FOLDER_ID, SHEET_ID, NOTIFY).
 *      FOLDER_ID : open the "Kai CV upload folder" in Drive. The ID is the
 *                  part of the URL after /folders/.
 *      SHEET_ID  : open the "Kai jobs forms" spreadsheet. The ID is the part
 *                  of the URL between /d/ and /edit.
 *
 * 2. Put the captcha secret in Script Properties, NOT in this file:
 *      Project Settings -> Script Properties -> Add script property
 *      Name:  CAPTCHA_SECRET
 *      Value: the secret key from Cloudflare Turnstile or reCAPTCHA v3
 *    Set CAPTCHA_PROVIDER below to match ("turnstile" or "recaptcha").
 *
 *    TESTING BEFORE THE REAL TURNSTILE ACCOUNT EXISTS
 *    Cloudflare publishes keys that always pass, so the whole pipeline can be
 *    tested by hand without a Turnstile account and without the site being
 *    live (docs: Turnstile > Troubleshooting > Testing):
 *      CAPTCHA_SECRET = 1x0000000000000000000000000000000AA
 *      and POST "captchaToken": "XXXX.DUMMY.TOKEN.XXXX"
 *    A test secret only accepts the dummy token and a real secret only accepts
 *    real tokens, so the two cannot be mixed up by accident.
 *
 *    !! SWAP THE TEST SECRET FOR THE REAL ONE BEFORE GOING LIVE. !!
 *    Left in place, anyone can pass the captcha by sending that one known
 *    string, which makes the whole check worthless.
 *
 * 3. Run authorize() once and accept the permission prompts
 *    (Drive, Sheets, Gmail, external requests).
 *
 * 4. Deploy -> New deployment -> Web app
 *      Execute as:        Me
 *      Who has access:    Anyone
 *    Copy the /exec URL into CAREERS_ENDPOINT in each careers/*.html page.
 *
 * 5. After ANY later edit: Deploy -> Manage deployments -> edit -> Version:
 *    "New version" -> Deploy. Saving the file alone changes nothing live.
 *
 * 6. Open the /exec URL in a browser once. The health check reports whether
 *    this script can actually reach the folder and the sheet.
 * ───────────────────────────────────────────────────────────────────────────
 */

const FOLDER_ID = "1PadU3I1Ow8ev1UfU8KK5aUDkefmuGbUt";   // Kai CV upload folder
const SHEET_ID = "1roupcUYFjpayVvTPqaKiCkztsvrMFesmV1YY2mx4u9o";    // Kai jobs forms
const SHEET_TAB = "Sheet1";

const NOTIFY = ["youvalf@kai.xyz", "marketing@kai.xyz"];

const CAPTCHA_PROVIDER = "turnstile";   // "turnstile" or "recaptcha"
const RECAPTCHA_MIN_SCORE = 0.5;

// Only these three positions may be submitted. Anything else is rejected, so a
// crafted request cannot invent a job.
const POSITIONS = [
  "Senior Compliance Officer",
  "Compliance Agent",
  "Chief Financial Officer (CFO)",
];

// A position that was renamed. A job page that somebody still has open from
// before the rename (or that a cache still holds) sends the old name. It is
// accepted and recorded under the new one, so the sheet, the stored file name
// and the notification only ever show the current title, and nobody's
// application is turned away because of the rename.
const RENAMED = {
  "Chief Compliance Officer (CCO)": "Senior Compliance Officer",
};

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_COVER_CHARS = 1200;

const EXT_MIME = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/**
 * Health check. Open the /exec URL in a browser to see whether this script can
 * reach the folder and the sheet. It only reads; it never writes a row or a
 * file, and it never sends mail.
 */
function doGet() {
  const out = { ok: true, checks: {} };

  out.checks.folderIdSet = !!FOLDER_ID;
  out.checks.sheetIdSet = !!SHEET_ID;
  out.checks.captchaSecretSet =
    !!PropertiesService.getScriptProperties().getProperty("CAPTCHA_SECRET");
  // Which job titles this deployed version accepts. After a title changes,
  // this is how to see that the new version is the one that is live.
  out.checks.positions = POSITIONS;

  try {
    out.checks.folderName = DriveApp.getFolderById(FOLDER_ID).getName();
  } catch (err) {
    out.ok = false;
    out.checks.folderError = String(err);
  }

  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_TAB);
    if (!sheet) throw new Error('tab "' + SHEET_TAB + '" not found');
    out.checks.spreadsheetName = SpreadsheetApp.openById(SHEET_ID).getName();
    out.checks.headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  } catch (err) {
    out.ok = false;
    out.checks.sheetError = String(err);
  }

  // Can this account send mail at all? If Gmail is switched off for the
  // account, or the send scope was never granted, this throws rather than
  // returning a number, and that is the whole answer.
  try {
    out.checks.mailQuotaRemaining = MailApp.getRemainingDailyQuota();
    out.checks.notifyList = NOTIFY;
  } catch (err) {
    out.ok = false;
    out.checks.mailError = String(err);
  }

  return reply(out);
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return reply({ ok: false, error: "no_body" });
    }

    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (err) {
      return reply({ ok: false, error: "bad_json" });
    }

    // ── 1. honeypot: silently accept and do nothing at all ────────────────
    // No file stored, no row written, no notification sent. The bot is told
    // the same thing a person would be told, so it learns nothing.
    if (safe(data.company)) {
      return reply({ ok: true });
    }

    // ── 2. required fields ────────────────────────────────────────────────
    const firstName = safe(data.firstName);
    const lastName = safe(data.lastName);
    const email = safe(data.email);
    const phone = safe(data.phone);
    let position = safe(data.positionAppliedFor);
    if (RENAMED.hasOwnProperty(position)) position = RENAMED[position];
    const coverLetter = safe(data.coverLetter);

    if (!firstName || !lastName || !email || !phone) {
      return reply({ ok: false, error: "missing_required_field" });
    }
    if (POSITIONS.indexOf(position) < 0) {
      return reply({ ok: false, error: "unknown_position" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return reply({ ok: false, error: "invalid_email" });
    }
    if (coverLetter.length > MAX_COVER_CHARS) {
      return reply({ ok: false, error: "cover_letter_too_long" });
    }

    // ── 3. captcha, fail closed ───────────────────────────────────────────
    const captcha = verifyCaptcha(safe(data.captchaToken));
    if (!captcha.ok) {
      return reply({ ok: false, error: "captcha_failed" });
    }

    // ── 4. the file, checked before anything is stored ────────────────────
    const fileName = safe(data.fileName);
    const ext = fileName.split(".").pop().toLowerCase();
    if (!EXT_MIME.hasOwnProperty(ext)) {
      return reply({ ok: false, error: "file_type_not_allowed" });
    }
    if (!safe(data.fileData)) {
      return reply({ ok: false, error: "file_missing" });
    }

    let bytes;
    try {
      bytes = Utilities.base64Decode(data.fileData);
    } catch (err) {
      return reply({ ok: false, error: "file_unreadable" });
    }
    if (!bytes.length) {
      return reply({ ok: false, error: "file_empty" });
    }
    if (bytes.length > MAX_FILE_BYTES) {
      return reply({ ok: false, error: "file_too_large" });
    }

    // ── 5. store the file ─────────────────────────────────────────────────
    const submittedAt = new Date();
    const stamp = Utilities.formatDate(submittedAt, "UTC", "yyyy-MM-dd");
    const storedName =
      [underscore(position), underscore(firstName), underscore(lastName), stamp]
        .join("_") + "." + ext;

    let fileUrl;
    try {
      const blob = Utilities.newBlob(bytes, EXT_MIME[ext], storedName);
      const file = DriveApp.getFolderById(FOLDER_ID).createFile(blob);
      fileUrl = file.getUrl();
    } catch (err) {
      // Nothing is written to the sheet and no mail is sent if this fails.
      return reply({ ok: false, error: "file_store_failed", detail: String(err) });
    }

    // ── 6. one row, mapped to the sheet's own headers ─────────────────────
    const submissionDate = Utilities.formatDate(
      submittedAt, "UTC", "yyyy-MM-dd'T'HH:mm:ss'+00:00'");

    const values = {
      "Submission Date": submissionDate,
      "Position Applied For": position,
      "First Name": firstName,
      "Last Name": lastName,
      "Email": email,
      "Phone": phone,
      "Resume / CV": fileUrl,
      "Cover Letter": coverLetter,     // empty string when not filled in
      "Personal Note": "",             // deliberately always empty
    };

    try {
      const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_TAB);
      if (!sheet) throw new Error('tab "' + SHEET_TAB + '" not found');

      // Read the existing header row and fill by name, so the row lands in the
      // right columns even if someone reorders them. Headers are never changed
      // and no second header row is ever inserted.
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      const row = headers.map(function (header) {
        const key = String(header).trim();
        return values.hasOwnProperty(key) ? sheetSafe(values[key]) : "";
      });
      sheet.appendRow(row);
    } catch (err) {
      return reply({ ok: false, error: "sheet_write_failed", detail: String(err) });
    }

    // ── 7. notify both addresses ──────────────────────────────────────────
    // A mail failure must not tell the applicant their application was lost:
    // the file and the row are already stored at this point.
    let notified = false;
    let notifyError = "";
    try {
      notify(values, fileUrl);
      notified = true;
    } catch (err) {
      notifyError = String(err);
      console.error("notification failed: " + notifyError);
    }

    // The applicant is told their application was received either way, because
    // it was: the file and the row are already stored. The extra field is for
    // us, so a missing notification can be seen instead of guessed at.
    return reply({ ok: true, notified: notified, notifyError: notifyError });
  } catch (err) {
    return reply({ ok: false, error: "server_error", detail: String(err) });
  }
}

/** Verifies the invisible captcha. Any doubt is a failure. */
function verifyCaptcha(token) {
  const secret = PropertiesService.getScriptProperties().getProperty("CAPTCHA_SECRET");
  if (!secret || !token) return { ok: false };

  const url = CAPTCHA_PROVIDER === "turnstile"
    ? "https://challenges.cloudflare.com/turnstile/v0/siteverify"
    : "https://www.google.com/recaptcha/api/siteverify";

  try {
    const res = UrlFetchApp.fetch(url, {
      method: "post",
      payload: { secret: secret, response: token },
      muteHttpExceptions: true,
    });
    const body = JSON.parse(res.getContentText());
    if (!body.success) return { ok: false };
    if (CAPTCHA_PROVIDER === "recaptcha" &&
        typeof body.score === "number" && body.score < RECAPTCHA_MIN_SCORE) {
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    // Provider unreachable: reject, as the brief requires.
    return { ok: false };
  }
}

function notify(values, fileUrl) {
  const cover = values["Cover Letter"]
    ? values["Cover Letter"]
    : "(left empty)";

  const body = [
    "New application received through kai.xyz.",
    "",
    "Submission Date:       " + values["Submission Date"],
    "Position Applied For:  " + values["Position Applied For"],
    "First Name:            " + values["First Name"],
    "Last Name:             " + values["Last Name"],
    "Email:                 " + values["Email"],
    "Phone:                 " + values["Phone"],
    "Resume / CV:           " + fileUrl,
    "",
    "Cover Letter or Personal Note:",
    cover,
  ].join("\n");

  MailApp.sendEmail({
    to: NOTIFY.join(","),
    // The From address is always the Google account that owns this script; only
    // the display name can be set. Keep that account on kai.xyz if From matters.
    name: "Kai Careers",
    subject: "New careers application: " + values["Position Applied For"],
    body: body,
  });
}

/** Position_First_Last naming: spaces and punctuation become underscores. */
function underscore(value) {
  return String(value)
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/**
 * Google Sheets reads a value that begins with = + - or @ as a formula. Two
 * consequences, both real:
 *   - a phone number such as "+357 ..." is parsed and lands as #ERROR!
 *   - a crafted field such as =IMPORTXML(...) would RUN inside the sheet when
 *     somebody opens it, and could send the sheet's contents to a third party
 * A leading apostrophe tells Sheets the value is text. It is consumed on
 * entry, so it does not become part of the stored value.
 */
function sheetSafe(value) {
  const text = value === null || value === undefined ? "" : String(value);
  const first = text.charAt(0);
  if (first === "=" || first === "+" || first === "-" || first === "@") {
    return "'" + text;
  }
  return text;
}

function safe(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

/** Run once from the editor to grant the permissions this script needs. */
function authorize() {
  DriveApp.getFolderById(FOLDER_ID).getName();
  SpreadsheetApp.openById(SHEET_ID).getName();
  console.log("authorized");
}

/**
 * Run this from the editor to test the notification step on its own.
 * Whatever Google objects to appears in the execution log with its real
 * message. It sends one short email and touches nothing else.
 */
function testMail() {
  console.log("remaining daily quota: " + MailApp.getRemainingDailyQuota());
  MailApp.sendEmail({
    to: NOTIFY.join(","),
    name: "Kai Careers",
    subject: "Kai careers - notification test",
    body: "Test of the notification step only. No application was submitted.",
  });
  console.log("sent to: " + NOTIFY.join(", "));
}

function reply(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

"use client";

import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/icons/Arrow";
import { PHONE_CODES } from "@/components/careers/phoneCodes";
import {
  ACCEPT,
  CAPTCHA_PROVIDER,
  CAPTCHA_SITE_KEY,
  CAREERS_ENDPOINT,
  EMAIL_RE,
  MAX_COVER_CHARS,
  MESSAGES,
  fileProblem,
  readAsBase64,
  sendApplication,
} from "@/components/careers/submit";
import { useTurnstile } from "@/components/careers/useTurnstile";
import CountrySelect from "@/components/waitlist/CountrySelect";

// The job application form of the live careers pages, in the design system's
// form parts (.form, .fld, .err, .check, .form__msg, .done; the same as the
// waitlist). Fields, checks, messages, captcha and the payload are the live
// ones. The only behavioural additions: a field marked wrong is re-checked as
// it is corrected, and the first wrong field is focused as well as scrolled to.

type Field = "firstName" | "lastName" | "email" | "phone" | "resume" | "cover";
const ORDER: Field[] = ["firstName", "lastName", "email", "phone", "resume", "cover"];

const PHONE_LABELS = PHONE_CODES.map((c) => c.label);
const codeFor = (label: string) => PHONE_CODES.find((c) => c.label === label)?.code ?? "";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phoneLabel: string;
  phoneNumber: string;
  cover: string;
  company: string;
};

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phoneLabel: "",
  phoneNumber: "",
  cover: "",
  company: "",
};

function problems(values: Values, file: File | null): Record<Field, string> {
  return {
    firstName: values.firstName.trim() ? "" : MESSAGES.firstName,
    lastName: values.lastName.trim() ? "" : MESSAGES.lastName,
    email: EMAIL_RE.test(values.email.trim()) ? "" : MESSAGES.email,
    phone: values.phoneLabel && values.phoneNumber.trim() ? "" : MESSAGES.phone,
    resume: fileProblem(file),
    cover: values.cover.trim().length > MAX_COVER_CHARS ? MESSAGES.cover : "",
  };
}

const Req = () => (
  <span className="req" aria-hidden="true">
    *
  </span>
);

export default function ApplicationForm({ position }: { position: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [formMsg, setFormMsg] = useState("");
  const controls = useRef<Partial<Record<Field, HTMLElement | null>>>({});
  const captchaMount = useRef<HTMLDivElement>(null);
  const doneBox = useRef<HTMLDivElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const captchaToken = useTurnstile(captchaMount);

  const id = (name: string) => "ap-" + name;

  useEffect(() => {
    if (!done) return;
    doneBox.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    doneHeading.current?.focus({ preventScroll: true });
  }, [done]);

  /** Re-checks a field that is marked wrong, with the values it is about to have. */
  function recheck(field: Field, next: Values, nextFile: File | null = file) {
    if (!errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: problems(next, nextFile)[field] }));
  }

  function update<K extends keyof Values>(key: K, value: Values[K], field?: Field) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (field) recheck(field, next);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return; // ignore duplicate clicks
    setFormMsg("");

    const found = problems(values, file);
    setErrors(found);
    const firstBad = ORDER.find((field) => found[field]);
    if (firstBad) {
      const el = controls.current[firstBad];
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!CAREERS_ENDPOINT || !CAPTCHA_SITE_KEY || !file) {
      setFormMsg(MESSAGES.notConfigured);
      return;
    }

    setSending(true);
    try {
      const token = await captchaToken();
      const fileData = await readAsBase64(file);
      await sendApplication({
        positionAppliedFor: position,
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: codeFor(values.phoneLabel) + " " + values.phoneNumber.trim(),
        coverLetter: values.cover.trim(),
        company: values.company,
        captchaToken: token,
        captchaProvider: CAPTCHA_PROVIDER,
        fileName: file.name,
        fileType: file.type || "",
        fileSize: file.size,
        fileData,
      });
      setDone(true);
    } catch {
      setFormMsg(MESSAGES.failed);
    } finally {
      setSending(false);
    }
  }

  const invalid = (field: Field) => !!errors[field];
  const errorText = (field: Field) => (
    <span className="err" id={id(field) + "-err"} aria-live="polite">
      {errors[field] ?? ""}
    </span>
  );

  function textField(
    field: "firstName" | "lastName" | "email",
    label: string,
    opts: { full?: boolean; type?: string; autoComplete: string },
  ) {
    return (
      <div className={opts.full ? "fld fld--full" : "fld"} aria-invalid={invalid(field) || undefined}>
        <label htmlFor={id(field)}>
          {label}
          <Req />
        </label>
        <input
          ref={(el) => {
            controls.current[field] = el;
          }}
          id={id(field)}
          name={field}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete}
          required
          aria-invalid={invalid(field)}
          aria-describedby={id(field) + "-err"}
          value={values[field]}
          onChange={(event) => update(field, event.target.value, field)}
        />
        {errorText(field)}
      </div>
    );
  }

  return (
    <div data-form>
      <form className="form apply-form" noValidate hidden={done} onSubmit={submit}>
        {textField("firstName", "First Name", { autoComplete: "given-name" })}
        {textField("lastName", "Last Name", { autoComplete: "family-name" })}
        {textField("email", "Email", { full: true, type: "email", autoComplete: "email" })}

        <div className="fld fld--full" aria-invalid={invalid("phone") || undefined}>
          <label htmlFor={id("phoneNumber")}>
            Phone
            <Req />
          </label>
          <div className="kphone">
            <span className="sr" id={id("phoneCode-label")}>
              Country code
            </span>
            <CountrySelect
              id={id("phoneCode")}
              labelId={id("phoneCode-label")}
              options={PHONE_LABELS}
              placeholder="Country code"
              value={values.phoneLabel}
              onChange={(label) => update("phoneLabel", label, "phone")}
              invalid={invalid("phone") && !values.phoneLabel}
              describedBy={id("phone") + "-err"}
              triggerRef={(el) => {
                controls.current.phone = el;
              }}
            />
            <input
              id={id("phoneNumber")}
              name="phoneNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="Phone number"
              required
              aria-invalid={invalid("phone") && !values.phoneNumber.trim()}
              aria-describedby={id("phone") + "-err"}
              value={values.phoneNumber}
              onChange={(event) => update("phoneNumber", event.target.value, "phone")}
            />
          </div>
          {errorText("phone")}
        </div>

        <div className="fld fld--full" aria-invalid={invalid("resume") || undefined}>
          <label htmlFor={id("resume")}>
            Resume / CV
            <Req />
          </label>
          <input
            ref={(el) => {
              controls.current.resume = el;
            }}
            id={id("resume")}
            name="resume"
            type="file"
            accept={ACCEPT}
            required
            aria-invalid={invalid("resume")}
            aria-describedby={id("resume") + "-hint " + id("resume") + "-err"}
            onChange={(event) => {
              const next = event.target.files?.[0] ?? null;
              setFile(next);
              // as on the live page: a chosen file is checked straight away
              setErrors((prev) => ({ ...prev, resume: fileProblem(next) }));
            }}
          />
          <span className="hint" id={id("resume") + "-hint"}>
            PDF, DOC or DOCX. Maximum 10MB.
          </span>
          {errorText("resume")}
        </div>

        <div className="fld fld--full" aria-invalid={invalid("cover") || undefined}>
          <label htmlFor={id("cover")}>Cover Letter or Personal Note</label>
          <textarea
            ref={(el) => {
              controls.current.cover = el;
            }}
            id={id("cover")}
            name="coverLetter"
            rows={6}
            maxLength={MAX_COVER_CHARS}
            aria-invalid={invalid("cover")}
            aria-describedby={id("cover") + "-count " + id("cover") + "-err"}
            value={values.cover}
            onChange={(event) => {
              const cover = event.target.value;
              setValues((prev) => ({ ...prev, cover }));
              setErrors((prev) => ({ ...prev, cover: cover.length > MAX_COVER_CHARS ? MESSAGES.cover : "" }));
            }}
          />
          <span className="hint" id={id("cover") + "-count"}>
            {values.cover.length} / {MAX_COVER_CHARS} characters
          </span>
          {errorText("cover")}
        </div>

        {/* spam honeypot: hidden from people, usually filled in by bots */}
        <div className="form__hp" aria-hidden="true">
          <label htmlFor={id("company")}>Company</label>
          <input
            type="text"
            id={id("company")}
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </div>

        {/* Turnstile draws here; it stays empty unless Cloudflare asks for a click */}
        <div className="form__captcha" ref={captchaMount} />

        <button className="btn1" type="submit" disabled={sending}>
          <span className="bl">{sending ? "Sending..." : "Submit application"}</span>
          <span className="bi" aria-hidden="true">
            <Arrow />
          </span>
        </button>
        <p className="form__msg" role="alert">
          {formMsg}
        </p>

        <p className="check form__legal">
          <span>All fields marked * are required. All applications are treated confidentially.</span>
        </p>
        <p className="check form__legal">
          <span>
            By submitting this form, you agree that D.L. Certify Services Ltd, DBA Kai, will process the
            personal details and documents you provide (name, email, phone, CV and any note) for the sole
            purpose of assessing your application for this and similar roles. Your information is accessed
            only by the people involved in recruitment and is kept for up to 180 days after the hiring
            process ends, unless you ask us to delete it earlier. To access, correct or delete your
            information, contact <a href="mailto:info@kai.xyz">info@kai.xyz</a>.
          </span>
        </p>
      </form>

      <div className="done" hidden={!done} ref={doneBox} role="status">
        <span className="done__ico">
          <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 31l10 10 22-23" />
          </svg>
        </span>
        <h2 tabIndex={-1} ref={doneHeading}>
          Thank you for applying.
        </h2>
        <p>We have received your application and will be in touch if there is a match.</p>
      </div>
    </div>
  );
}

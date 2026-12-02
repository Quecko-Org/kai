"use client";

import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/icons/Arrow";
import CountrySelect from "@/components/waitlist/CountrySelect";
import {
  CONSENT_TEXT,
  EMAIL_RE,
  WEBSITE_RE,
  sendWaitlist,
  sourcePageFor,
} from "@/components/waitlist/submit";

// The waitlist form in the handover's markup (.form, .fld, .err, .check,
// .form__msg, .done) with the live site's fields, checks and submission.
// The handover's own form (assets/site/kai.js) only validated and then showed
// the "done" panel; it never sent anything. Validation timing follows it:
// a field is checked when it loses focus with something in it, re-checked on
// every keystroke once it has been marked wrong, and all of them on submit.
//
// Used twice: on /waitlist, and in the header dialog on every inner page.
// `idPrefix` keeps the two sets of ids apart when both are on one page.

type Field = "firstName" | "lastName" | "email" | "country" | "businessName" | "businessWebsite";

const MESSAGES: Record<Field, string> = {
  firstName: "Please enter your first name.",
  lastName: "Please enter your last name.",
  email: "Please enter a valid email address.",
  country: "Please select your country of origin.",
  businessName: "Please enter the official business name.",
  businessWebsite: "Please enter a valid website address, for example https://example.com",
};

const ORDER: Field[] = ["firstName", "lastName", "email", "country", "businessName", "businessWebsite"];

type Values = Record<Field, string> & { company: string };

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  country: "",
  businessName: "",
  businessWebsite: "",
  company: "",
};

function isValid(field: Field, value: string): boolean {
  const v = value.trim();
  if (field === "email") return EMAIL_RE.test(v);
  if (field === "businessWebsite") return WEBSITE_RE.test(v);
  return v.length > 0;
}

type Props = {
  idPrefix: string;
  /** Where the form sits, which decides what is sent as the source page. */
  where: "page" | "dialog";
  onDone?: () => void;
};

export default function WaitlistForm({ idPrefix, where, onDone }: Props) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [isBusiness, setIsBusiness] = useState(false);
  const [consent, setConsent] = useState(false);
  const [invalid, setInvalid] = useState<Partial<Record<Field, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [formMsg, setFormMsg] = useState("");
  const controls = useRef<Partial<Record<Field, HTMLInputElement | HTMLButtonElement | null>>>({});
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const source = useRef("");

  const id = (name: string) => idPrefix + "-" + name;
  const fields: Field[] = isBusiness ? ORDER : ORDER.slice(0, 4);

  useEffect(() => {
    // As on the live page: the referrer is read (and remembered for the
    // session) when the page opens, not when the form is sent.
    if (where === "page") source.current = sourcePageFor("page");
    // For design review only: /waitlist?state=success shows the done panel.
    if (where === "page" && new URLSearchParams(location.search).get("state") === "success") {
      setDone(true);
    }
  }, [where]);

  useEffect(() => {
    if (done) doneHeading.current?.focus();
  }, [done]);

  function check(field: Field, value = values[field]) {
    const ok = isValid(field, value);
    setInvalid((prev) => ({ ...prev, [field]: !ok }));
    return ok;
  }

  function update(field: Field, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (invalid[field]) check(field, value);
  }

  function blur(field: Field) {
    if (values[field]) check(field);
  }

  function setBusiness(on: boolean) {
    setIsBusiness(on);
    if (on) {
      // focus once the two fields exist
      setTimeout(() => controls.current.businessName?.focus(), 0);
    } else {
      // leaving business mode must not keep stale errors or stale answers
      setValues((prev) => ({ ...prev, businessName: "", businessWebsite: "" }));
      setInvalid((prev) => ({ ...prev, businessName: false, businessWebsite: false }));
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setFormMsg("");

    // honeypot: a bot filled the hidden field, so drop it without saying so
    if (values.company !== "") {
      setDone(true);
      onDone?.();
      return;
    }

    const results = fields.map((field) => [field, isValid(field, values[field])] as const);
    setInvalid(Object.fromEntries(results.map(([field, ok]) => [field, !ok])));
    const firstBad = results.find(([, ok]) => !ok);
    if (firstBad) {
      controls.current[firstBad[0]]?.focus();
      return;
    }

    const now = new Date().toISOString();
    setSending(true);
    try {
      await sendWaitlist({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        country: values.country,
        isBusiness,
        businessName: isBusiness ? values.businessName.trim() : null,
        businessWebsite: isBusiness ? values.businessWebsite.trim() : null,
        company: values.company,
        marketingConsent: consent,
        consentTextShown: consent ? CONSENT_TEXT : null,
        consentGivenAtUtc: consent ? now : null,
        sourcePage: where === "dialog" ? sourcePageFor("dialog") : source.current,
        submittedAtUtc: now,
      });
      setDone(true);
      onDone?.();
    } catch {
      setFormMsg("Something went wrong and we could not add you to the list. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function textField(field: Field, label: string, opts: { full?: boolean; type?: string; autoComplete?: string; inputMode?: "url"; placeholder?: string }) {
    const bad = !!invalid[field];
    return (
      // aria-invalid on the wrapper is what the handover stylesheet keys the
      // red border on (.fld[aria-invalid="true"] input); the input gets it too.
      <div className={opts.full ? "fld fld--full" : "fld"} aria-invalid={bad || undefined}>
        <label htmlFor={id(field)}>{label}</label>
        <input
          ref={(el) => {
            controls.current[field] = el;
          }}
          id={id(field)}
          name={field}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete}
          inputMode={opts.inputMode}
          placeholder={opts.placeholder}
          required
          aria-invalid={bad}
          aria-describedby={id(field) + "-err"}
          value={values[field]}
          onChange={(event) => update(field, event.target.value)}
          onBlur={() => blur(field)}
        />
        <span className="err" id={id(field) + "-err"} aria-live="polite">
          {bad ? MESSAGES[field] : ""}
        </span>
      </div>
    );
  }

  return (
    <div data-form>
      <form className="form" noValidate hidden={done} onSubmit={submit}>
        {textField("firstName", "First name", { autoComplete: "given-name" })}
        {textField("lastName", "Last name", { autoComplete: "family-name" })}
        {textField("email", "Email address", { full: true, type: "email", autoComplete: "email" })}

        <div className="fld fld--full" aria-invalid={invalid.country || undefined}>
          <label id={id("country-label")} htmlFor={id("country")}>
            Country of origin
          </label>
          <CountrySelect
            id={id("country")}
            labelId={id("country-label")}
            value={values.country}
            onChange={(country) => {
              setValues((prev) => ({ ...prev, country }));
              setInvalid((prev) => ({ ...prev, country: false }));
            }}
            invalid={!!invalid.country}
            describedBy={id("country") + "-err"}
            triggerRef={(el) => {
              controls.current.country = el;
            }}
          />
          <span className="err" id={id("country") + "-err"} aria-live="polite">
            {invalid.country ? MESSAGES.country : ""}
          </span>
        </div>

        <label className="check">
          <input
            type="checkbox"
            name="isBusiness"
            checked={isBusiness}
            onChange={(event) => setBusiness(event.target.checked)}
          />
          <span>Are you a business?</span>
        </label>

        {/* Switched on, the two business fields appear and both become required. */}
        {isBusiness && (
          <>
            {textField("businessName", "Official business name", { full: true, autoComplete: "organization" })}
            {textField("businessWebsite", "Business website", {
              full: true,
              type: "url",
              inputMode: "url",
              autoComplete: "url",
              placeholder: "https://example.com",
            })}
          </>
        )}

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
            onChange={(event) => setValues((prev) => ({ ...prev, company: event.target.value }))}
          />
        </div>

        <label className="check">
          <input
            type="checkbox"
            name="marketingConsent"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          {/* Must read exactly as CONSENT_TEXT, which is stored with the lead. */}
          <span>
            I agree to receive marketing emails from Kai. I can unsubscribe at any time. Read our{" "}
            <a href="/privacy-notice">Privacy Notice</a>.
          </span>
        </label>

        <p className="check form__legal">
          <span>
            <strong>Important:</strong> The Kai platform is currently under development and is not
            live. The waitlist is for people who want to be notified when Kai launches. Availability
            will depend on your country of residence and on Kai holding the required licence in that
            country. Submitting this form does not create any obligation to provide you with access to
            the Kai platform or its services.
          </span>
        </p>

        <button className="btn1" type="submit" disabled={sending}>
          <span className="bl">{sending ? "Sending..." : "Become the First"}</span>
          <span className="bi" aria-hidden="true">
            <Arrow />
          </span>
        </button>
        <p className="form__msg" role="alert">
          {formMsg}
        </p>
      </form>

      <div className="done" hidden={!done}>
        <span className="done__ico">
          <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 31l10 10 22-23" />
          </svg>
        </span>
        <h2 tabIndex={-1} ref={doneHeading}>
          You&apos;re on the list
        </h2>
        <p>We&apos;ll let you know by email when Kai platform opens in your country.</p>
        <a className="lnk" href="/#platform">
          See how Kai works{" "}
          <svg className="ar" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M9.35 11.42l2.89-2.89a1.2 1.2 0 0 0 0-1.7L9.35 3.94" fill="none" stroke="currentColor" strokeWidth="1.17" />
            <path d="M12.65 7.3H1.1" stroke="currentColor" strokeWidth="1.17" />
          </svg>
        </a>
      </div>
    </div>
  );
}

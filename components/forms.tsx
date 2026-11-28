"use client";
import {
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import type { PublicViewing } from "@/lib/vitec/mappers";
import { dateTime } from "./property-cards";
type Kind =
  | "contact"
  | "valuation"
  | "sell"
  | "underhand"
  | "interest"
  | "viewing";
const titles: Record<Kind, string> = {
  contact: "Skicka ett meddelande",
  valuation: "Boka en värdering",
  sell: "Jag vill sälja bostad",
  underhand: "Underhand",
  interest: "Anmäl intresse.",
  viewing: "Boka din visning.",
};
type Recaptcha = {
  ready: (cb: () => void) => void;
  execute: (key: string, options: { action: string }) => Promise<string>;
};
declare global {
  interface Window {
    grecaptcha?: Recaptcha;
  }
}
let captchaPromise: Promise<Recaptcha> | null = null;
async function captcha() {
  const key = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (!key) throw new Error("Verifieringen är tillfälligt otillgänglig.");
  if (!captchaPromise) {
    const pending = new Promise<Recaptcha>((resolve, reject) => {
      let script: HTMLScriptElement | undefined;
      const timeout = setTimeout(fail, 12000);
      function fail() {
        clearTimeout(timeout);
        script?.remove();
        reject(
          new Error(
            "Verifieringen kunde inte laddas. Kontrollera din anslutning.",
          ),
        );
      }
      const ready = () => {
        if (!window.grecaptcha) return fail();
        window.grecaptcha.ready(() => {
          clearTimeout(timeout);
          resolve(window.grecaptcha!);
        });
      };
      if (window.grecaptcha) return ready();
      script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;
      script.async = true;
      script.onload = ready;
      script.onerror = fail;
      document.head.appendChild(script);
    });
    captchaPromise = pending.catch((error) => {
      captchaPromise = null;
      throw error;
    });
  }
  const api = await captchaPromise;
  let timeout: ReturnType<typeof setTimeout>;
  try {
    return await Promise.race([
      api.execute(key, { action: "enquiry" }),
      new Promise<never>((_, reject) => {
        timeout = setTimeout(
          () =>
            reject(new Error("Verifieringen tog för lång tid. Försök igen.")),
          12000,
        );
      }),
    ]);
  } finally {
    clearTimeout(timeout!);
  }
}
export function EnquiryForm({
  kind,
  inline = false,
  estateId,
  address,
  viewing,
  onClose,
}: {
  kind: Kind;
  inline?: boolean;
  estateId?: string;
  address?: string;
  viewing?: PublicViewing;
  onClose?: () => void;
}) {
  const [busy, setBusy] = useState(false),
    [done, setDone] = useState(false),
    [error, setError] = useState("");
  const person = kind === "interest" || kind === "viewing";
  const root = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const shell = root.current?.closest(".dialog,.booking-modal");
    if (!done || !shell) return;
    const classes = person
      ? ["booking-preview-complete"]
      : ["sell-inquiry-complete", `${kind}-confirmation`];
    shell.classList.add(...classes);
    root.current?.querySelector<HTMLElement>("h2")?.focus();
    return () => shell.classList.remove(...classes);
  }, [done, kind, person]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    setBusy(true);
    setError("");
    try {
      const values = Object.fromEntries(new FormData(form));
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          kind,
          estateId,
          viewingId: viewing?.id,
          reminderTime: Number(values.reminderTime || 0),
          token: await captcha(),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(data.error || "Förfrågan kunde inte skickas.");
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Något gick fel. Försök igen.");
    } finally {
      setBusy(false);
    }
  }
  if (done)
    return (
      <div
        ref={(element) => {
          root.current = element;
        }}
        className="sell-inquiry-confirmation"
        role="status"
      >
        <div className="sell-inquiry-confirmation__icon" aria-hidden="true">
          <svg viewBox="0 0 72 72">
            <circle cx="36" cy="36" r="31" />
            <path d="m23 36 9 9 18-19" />
          </svg>
        </div>
        <h2 tabIndex={-1}>
          {kind === "viewing"
            ? "Du är bokad på visning."
            : "Tack för din förfrågan!"}
        </h2>
        <p className="sell-inquiry-confirmation__message">
          {kind === "viewing"
            ? "Vi ser fram emot att träffa dig."
            : "Vi återkommer till dig så snart som möjligt."}
        </p>
        <button
          className="btn btn-navy sell-inquiry-confirmation__button"
          onClick={onClose || (() => setDone(false))}
        >
          {inline ? "Skicka ett nytt meddelande" : "Stäng"}
        </button>
      </div>
    );
  const FieldsContainer = person || inline ? "div" : Fragment;
  return (
    <div
      ref={(element) => {
        root.current = element;
      }}
      className={person ? "booking-form-stage" : undefined}
    >
      {!inline && <h2>{titles[kind]}</h2>}
      {person && (
        <div className="booking-selected">
          <b>{address}</b>
          <span>
            {viewing ? dateTime(viewing.start) : "Intresseanmälan för bostaden"}
          </span>
        </div>
      )}
      {kind === "valuation" && (
        <p id="valuation-description">
          Fyll i dina uppgifter så kontaktar vi dig för att boka in en värdering
          av din bostad.
        </p>
      )}
      {kind === "underhand" && (
        <p id="underhand-description">
          Berätta kort vad du söker eller om du funderar på en diskret
          försäljning. Vi hjälper dig vidare.
        </p>
      )}
      {kind === "sell" && (
        <p id="sell-inquiry-description">
          Fyll i dina uppgifter så kontaktar vi dig för att gå igenom dina
          önskemål inför en försäljning.
        </p>
      )}
      <form
        id={
          inline
            ? "contact-page-form"
            : person
              ? kind === "viewing"
                ? "v198-booking-form"
                : "v202-interest-form"
              : kind === "sell"
                ? "sell-inquiry-form"
                : `${kind}-form`
        }
        onSubmit={submit}
        className={inline ? "contact-form" : ""}
      >
        <FieldsContainer
          {...(person || inline
            ? { className: person ? "booking-fields" : "contact-form-fields" }
            : {})}
        >
          {person ? (
            <>
              <Field
                booking
                name="firstName"
                label="Förnamn"
                autoComplete="given-name"
                required
              />
              <Field
                booking
                name="lastName"
                label="Efternamn"
                autoComplete="family-name"
                required
              />
            </>
          ) : (
            <Field
              inline={inline}
              name="name"
              label="Namn"
              autoComplete="name"
              required
            />
          )}
          {(["valuation", "sell"].includes(kind)
            ? ["email", "phone"]
            : ["phone", "email"]
          ).map((name) => (
            <Field
              key={name}
              booking={person}
              inline={inline}
              name={name}
              label={name === "email" ? "E-post" : "Telefonnummer"}
              type={name === "email" ? "email" : "tel"}
              autoComplete={name === "email" ? "email" : "tel"}
              required
            />
          ))}
          {["valuation", "sell"].includes(kind) && (
            <>
              <Field
                name="address"
                label="Bostadens adress"
                autoComplete="street-address"
              />
              <Field name="zip" label="Postnummer" autoComplete="postal-code" />
            </>
          )}
          {!person && (
            <div className={inline ? "contact-form-field full" : "field"}>
              <label htmlFor={`${kind}-message`}>
                Meddelande{["contact", "underhand"].includes(kind) ? " *" : ""}
              </label>
              <textarea
                id={`${kind}-message`}
                name="message"
                rows={4}
                maxLength={4000}
                required={["contact", "underhand"].includes(kind)}
                placeholder="Berätta gärna hur vi kan hjälpa dig."
              />
            </div>
          )}
          {viewing && (
            <>
              <div className="booking-field wide">
                <label htmlFor="timeSlotId">Visningstid *</label>
                <select name="timeSlotId" id="timeSlotId" required>
                  {viewing.slots.map((s) => (
                    <option value={s.id} key={s.id}>
                      {dateTime(s.start)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="booking-field wide">
                <label htmlFor="reminderTime">Påminnelse via SMS</label>
                <select name="reminderTime" id="reminderTime">
                  <option value="0">Ingen påminnelse</option>
                  <option value="60">1 timme före</option>
                  <option value="120">2 timmar före</option>
                  <option value="1440">1 dag före</option>
                </select>
              </div>
            </>
          )}
        </FieldsContainer>
        <p
          className={inline ? "contact-form-privacy" : "booking-privacy-notice"}
        >
          Genom att skicka bekräftar du att du tagit del av vår{" "}
          <Link href="/integritetspolicy" target="_blank">
            information om behandling av personuppgifter
          </Link>
          . Vi använder uppgifterna för att hantera din förfrågan.
        </p>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <button
          className={
            person ? "booking-submit" : inline ? "contact-send" : "btn btn-navy"
          }
          disabled={busy}
          type="submit"
        >
          {busy
            ? "Skickar…"
            : kind === "viewing"
              ? "Boka visning"
              : kind === "interest"
                ? "Anmäl intresse"
                : "Skicka"}{" "}
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </button>
      </form>
    </div>
  );
}
function Field({
  name,
  label,
  type = "text",
  autoComplete,
  required = false,
  booking = false,
  inline = false,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  booking?: boolean;
  inline?: boolean;
}) {
  const id = useId();
  const limits: Record<string, number> = {
    name: 100,
    firstName: 80,
    lastName: 80,
    phone: 35,
    email: 150,
    address: 200,
    zip: 15,
  };
  return (
    <div
      className={
        booking
          ? `booking-field${["phone", "email"].includes(name) ? " wide" : ""}`
          : inline
            ? `contact-form-field${name === "email" ? " full" : ""}`
            : "field"
      }
    >
      <label htmlFor={id}>
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        maxLength={limits[name] || 150}
        placeholder={label}
      />
    </div>
  );
}

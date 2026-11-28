"use client";
import { useState, type FormEvent } from "react";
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
  if (!captchaPromise)
    captchaPromise = new Promise((resolve, reject) => {
      if (window.grecaptcha) {
        window.grecaptcha.ready(() => resolve(window.grecaptcha!));
        return;
      }
      const script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;
      script.async = true;
      script.onload = () =>
        window.grecaptcha?.ready(() => resolve(window.grecaptcha!));
      script.onerror = () => {
        captchaPromise = null;
        script.remove();
        reject(
          new Error(
            "Verifieringen kunde inte laddas. Kontrollera din anslutning.",
          ),
        );
      };
      document.head.appendChild(script);
    });
  const api = await captchaPromise;
  return api.execute(key, { action: "enquiry" });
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
      <div className="sell-inquiry-confirmation" role="status">
        <div className="sell-inquiry-confirmation__icon">✓</div>
        <h2>
          {kind === "viewing"
            ? "Du är bokad på visning."
            : "Tack för din förfrågan!"}
        </h2>
        <p>
          {kind === "viewing"
            ? "Vi ser fram emot att träffa dig."
            : "Vi återkommer till dig så snart som möjligt."}
        </p>
        <button
          className="btn btn-navy"
          onClick={onClose || (() => setDone(false))}
        >
          Stäng
        </button>
      </div>
    );
  return (
    <form
      id={inline ? "contact-page-form" : undefined}
      onSubmit={submit}
      className={inline ? "contact-form" : ""}
    >
      <h2>{titles[kind]}</h2>
      {address && <p>{address}</p>}
      {viewing && <p>{dateTime(viewing.start)}</p>}
      <div className={person ? "booking-fields" : ""}>
        {person ? (
          <>
            <Field
              name="firstName"
              label="Förnamn"
              autoComplete="given-name"
              required
            />
            <Field
              name="lastName"
              label="Efternamn"
              autoComplete="family-name"
              required
            />
          </>
        ) : (
          <Field name="name" label="Namn" autoComplete="name" required />
        )}
        <Field
          name="phone"
          label="Telefonnummer"
          type="tel"
          autoComplete="tel"
          required
        />
        <Field
          name="email"
          label="E-post"
          type="email"
          autoComplete="email"
          required
        />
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
          <div className="field">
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
            <div className="field">
              <label htmlFor="timeSlotId">Visningstid *</label>
              <select name="timeSlotId" id="timeSlotId" required>
                {viewing.slots.map((s) => (
                  <option value={s.id} key={s.id}>
                    {dateTime(s.start)}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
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
      </div>
      <p className="booking-privacy-notice">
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
      <button className="btn btn-navy" disabled={busy} type="submit">
        {busy ? "Skickar…" : kind === "viewing" ? "Boka visning" : "Skicka"}{" "}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
function Field({
  name,
  label,
  type = "text",
  autoComplete,
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="field">
      <label htmlFor={`field-${name}`}>
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={`field-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        maxLength={name === "phone" ? 35 : 150}
        placeholder={label}
      />
    </div>
  );
}

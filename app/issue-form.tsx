"use client";

import { useEffect, useState } from "react";
import { ageInYears, emptyInput, type PidInput, presets, validate } from "@/lib/pid";

type Offer = { session: string; uri: string; qr: string; expiresAt: string };
type Status = "active" | "fetched" | "completed" | "failed" | "expired";

const fields: { key: keyof PidInput; label: string; type?: string; placeholder?: string }[] = [
  { key: "givenName", label: "Given name" },
  { key: "familyName", label: "Family name" },
  { key: "birthdate", label: "Birth date", type: "date" },
  { key: "nationality", label: "Nationality", placeholder: "DE" },
  { key: "streetAddress", label: "Street and number" },
  { key: "postalCode", label: "Postal code" },
  { key: "locality", label: "City" },
  { key: "country", label: "Country", placeholder: "DE" },
];

const statusText: Record<Status, string> = {
  active: "Waiting for the wallet to scan…",
  fetched: "Issued: the PID is in the wallet ✓",
  completed: "Issued and accepted by the wallet ✓",
  failed: "The wallet reported an error",
  expired: "The offer expired before it was scanned",
};

export default function IssueForm() {
  const [input, setInput] = useState<PidInput>(presets.adult.value);
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string>();
  const [offer, setOffer] = useState<Offer>();
  const [status, setStatus] = useState<Status>("active");

  const errors = validate(input);
  const age = !errors.birthdate && input.birthdate ? ageInYears(input.birthdate) : undefined;

  // Follow the session until the wallet has the credential or the offer expires.
  useEffect(() => {
    if (!offer) return;
    let stopped = false;
    const poll = async () => {
      if (stopped) return;
      try {
        const res = await fetch(`/api/offers/${offer.session}`, { cache: "no-store" });
        if (res.ok) {
          const body = (await res.json()) as { status: Status };
          setStatus(body.status);
          if (body.status !== "active") return;
        }
      } catch {
        // Network hiccup: try again on the next tick.
      }
      if (Date.now() > Date.parse(offer.expiresAt)) {
        setStatus("expired");
        return;
      }
      setTimeout(poll, 2000);
    };
    void poll();
    return () => {
      stopped = true;
    };
  }, [offer]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (Object.keys(errors).length > 0) return;
    setSubmitting(true);
    setError(undefined);
    try {
      const res = await fetch("/api/offers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body.error ?? "Something went wrong");
        return;
      }
      setStatus("active");
      setOffer(body as Offer);
    } catch {
      setError("Could not reach this app's server.");
    } finally {
      setSubmitting(false);
    }
  }

  function fill(value: PidInput) {
    setInput(value);
    setTouched(false);
    setError(undefined);
  }

  if (offer) {
    const done = status === "fetched" || status === "completed";
    return (
      <section className="card offer" aria-live="polite">
        <h2>
          Scan with your wallet: {input.givenName} {input.familyName}
        </h2>
        {!done && status !== "expired" && (
          // eslint-disable-next-line @next/next/no-img-element -- data URL from the server
          <img src={offer.qr} alt="QR code with the credential offer" />
        )}
        <p className={`status ${done ? "ok" : status === "failed" || status === "expired" ? "bad" : ""}`}>
          {statusText[status]}
        </p>
        {!done && status === "active" && (
          <p className="small">
            The code works for one scan and expires at {new Date(offer.expiresAt).toLocaleTimeString()}.{" "}
            <a href={offer.uri}>Open in a wallet on this device</a>
          </p>
        )}
        <div className="actions">
          <button type="button" className="primary" onClick={() => setOffer(undefined)}>
            Issue another PID
          </button>
        </div>
      </section>
    );
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>Personal data</h2>
      <div className="presets">
        {Object.values(presets).map((preset) => (
          <button key={preset.label} type="button" onClick={() => fill(preset.value)}>
            Fill {preset.label}
          </button>
        ))}
        <button type="button" onClick={() => fill(emptyInput)}>
          Clear
        </button>
      </div>
      <div className="grid">
        {fields.map(({ key, label, type, placeholder }) => {
          const fieldError = touched ? errors[key] : undefined;
          return (
            <label key={key}>
              {label}
              <input
                name={key}
                type={type ?? "text"}
                value={input[key]}
                placeholder={placeholder}
                aria-invalid={fieldError ? true : undefined}
                aria-describedby={fieldError ? `${key}-error` : undefined}
                onChange={(e) => setInput({ ...input, [key]: e.target.value })}
              />
              {fieldError && (
                <span id={`${key}-error`} className="field-error">
                  {fieldError}
                </span>
              )}
            </label>
          );
        })}
      </div>
      <p className="derived">
        {age === undefined
          ? "Age flags are derived from the birth date."
          : `Age ${age}: the PID will say 18 or over = ${age >= 18 ? "yes" : "no"}.`}
      </p>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <button type="submit" className="primary" disabled={submitting}>
          {submitting ? "Creating offer…" : "Issue PID"}
        </button>
      </div>
    </form>
  );
}

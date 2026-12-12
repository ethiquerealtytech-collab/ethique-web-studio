"use client";

import { FormEvent, useState } from "react";
import { SESSION } from "@/lib/session";

const SUCCESS_MESSAGE =
  "You are registered! We have sent your Zoom link on WhatsApp. We will remind you 12 hours before the session starts.";

export function WebinarRegisterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const consent = data.get("consent") === "on";
    const company = String(data.get("company") || "");

    if (name.length < 2 || name.length > 80) {
      setError("Please enter your full name (2 to 80 characters).");
      return;
    }

    if (!phone) {
      setError("Please enter your WhatsApp number.");
      return;
    }

    if (!consent) {
      setError(
        "Please agree to receive WhatsApp messages about this session.",
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, consent, company }),
      });

      const payload = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!res.ok || !payload?.ok) {
        setError(
          payload?.error ||
            "Something went wrong. Please try again in a moment.",
        );
        return;
      }

      setSuccess(true);
      form.reset();
    } catch {
      setError("Something went wrong. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <p
        role="status"
        className="border border-cognac/40 bg-forest-mid/40 px-4 py-4 text-sm leading-relaxed text-cream/90"
      >
        {SUCCESS_MESSAGE}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
        {SESSION.displayDateTime}
      </p>
      <h3 className="font-display text-2xl leading-snug text-cream md:text-3xl">
        {SESSION.title}
      </h3>

      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          Full name
        </span>
        <input
          required
          name="name"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          className="w-full border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-cognac-soft"
          placeholder="Your full name"
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          WhatsApp number
        </span>
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className="w-full border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-cognac-soft"
          placeholder="10-digit mobile or with country code"
        />
      </label>

      {/* Honeypot: leave empty. Bots that fill it are silently accepted. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            name="company"
            type="text"
          />
        </label>
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          required
          name="consent"
          type="checkbox"
          className="mt-1 size-4 shrink-0 accent-cognac"
        />
        <span className="text-sm leading-relaxed text-cream/75">
          I agree to receive WhatsApp messages from Ethique Realty about this
          session (confirmation and reminder). I can opt out at any time.
        </span>
      </label>

      {error ? (
        <p role="alert" className="text-sm text-gold-soft">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer bg-cognac px-5 py-3.5 font-sans text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:bg-cognac-soft disabled:cursor-wait disabled:opacity-70"
      >
        {loading ? "Registering..." : "Register for webinar"}
      </button>
    </form>
  );
}

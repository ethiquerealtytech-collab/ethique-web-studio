"use client";

import { FormEvent, useState } from "react";

export function EnquireForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const text = encodeURIComponent(
      `Hello Ethique Realty,\nName: ${name}\nPhone: ${phone}\n${message}`,
    );
    window.open(`https://wa.me/918595111222?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          Full name
        </span>
        <input
          required
          name="name"
          className="w-full border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-gold"
          placeholder="Your name"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          Phone
        </span>
        <input
          required
          name="phone"
          type="tel"
          className="w-full border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-gold"
          placeholder="WhatsApp number"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          Message
        </span>
        <textarea
          name="message"
          rows={4}
          className="w-full resize-y border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-gold"
          placeholder="Plot size, budget, or site-visit preference"
        />
      </label>
      <button
        type="submit"
        className="w-full bg-gold px-5 py-3.5 font-sans text-sm font-semibold tracking-[0.08em] text-forest uppercase transition hover:bg-gold-soft"
      >
        {sent ? "Opening WhatsApp…" : "Send enquiry"}
      </button>
    </form>
  );
}

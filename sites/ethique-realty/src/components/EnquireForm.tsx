"use client";

import { FormEvent, useState } from "react";

type Props = {
  locale?: "en" | "hi";
};

const labels = {
  en: {
    name: "Full name",
    namePh: "Your name",
    phone: "Phone",
    phonePh: "WhatsApp number",
    message: "Message",
    messagePh: "Plot size, budget, or site-visit preference",
    send: "Send enquiry",
    opening: "Opening WhatsApp…",
    greeting: "Hello Ethique Realty,",
  },
  hi: {
    name: "पूरा नाम",
    namePh: "आपका नाम",
    phone: "फ़ोन",
    phonePh: "WhatsApp नंबर",
    message: "संदेश",
    messagePh: "प्लॉट साइज़, बजट, या साइट-विज़िट प्राथमिकता",
    send: "पूछताछ भेजें",
    opening: "WhatsApp खुल रहा है…",
    greeting: "नमस्ते Ethique Realty,",
  },
};

export function EnquireForm({ locale = "en" }: Props) {
  const [sent, setSent] = useState(false);
  const t = labels[locale];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const text = encodeURIComponent(
      `${t.greeting}\nName: ${name}\nPhone: ${phone}\n${message}`,
    );
    window.open(`https://wa.me/918595111222?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          {t.name}
        </span>
        <input
          required
          name="name"
          className="w-full border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-cognac-soft"
          placeholder={t.namePh}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          {t.phone}
        </span>
        <input
          required
          name="phone"
          type="tel"
          className="w-full border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-cognac-soft"
          placeholder={t.phonePh}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
          {t.message}
        </span>
        <textarea
          name="message"
          rows={4}
          className="w-full resize-y border border-cream/20 bg-forest-mid/40 px-4 py-3 text-cream outline-none transition focus:border-cognac-soft"
          placeholder={t.messagePh}
        />
      </label>
      <button
        type="submit"
        className="w-full cursor-pointer bg-cognac px-5 py-3.5 font-sans text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:bg-cognac-soft"
      >
        {sent ? t.opening : t.send}
      </button>
    </form>
  );
}

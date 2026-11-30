"use client";

import { FormEvent, useState } from "react";

const WA = "918595111222";

export function EnquireForm() {
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("Live session");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello — Dholera SIR Gyan enquire\nName: ${name || "—"}\nInterest: ${interest}`,
    );
    window.open(`https://wa.me/${WA}?text=${text}`, "_blank");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/55">
          Name
        </span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full border border-paper/20 bg-transparent px-4 py-3 text-paper outline-none transition focus:border-signal"
          placeholder="Your name"
          autoComplete="name"
        />
      </label>
      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/55">
          Interest
        </span>
        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="mt-2 w-full border border-paper/20 bg-ink px-4 py-3 text-paper outline-none transition focus:border-signal"
        >
          <option>Live session</option>
          <option>SIR basics</option>
          <option>Site visit guidance</option>
          <option>General enquire</option>
        </select>
      </label>
      <button
        type="submit"
        className="w-full bg-signal px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-paper uppercase transition hover:bg-signal-soft"
      >
        Continue on WhatsApp
      </button>
    </form>
  );
}

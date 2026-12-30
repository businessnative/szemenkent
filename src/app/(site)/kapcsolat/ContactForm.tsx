"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@/components/Icons";

const topics = ["Rendelés", "Termék", "Együttműködés", "Egyéb"];

export function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (sent) {
    return (
      <div className="mt-8 flex items-start gap-4 rounded-2xl bg-paper p-6" role="status">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-paper">
          <Check width={18} height={18} />
        </span>
        <div>
          <p className="font-display text-2xl">Megkaptuk, köszönjük!</p>
          <p className="mt-1 text-ink/65">Hamarosan válaszolunk a megadott e-mail-címen.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="mt-8 grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        setBusy(true);
        setError("");
        try {
          const res = await fetch("/api/kapcsolat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          if (res.ok) setSent(true);
          else {
            const json = await res.json();
            setError(json.error ?? Object.values(json.errors ?? {}).join(" ") ?? "Nem sikerült elküldeni.");
          }
        } catch {
          setError("Nem sikerült elérni a szervert. Próbáld újra.");
        }
        setBusy(false);
      }}
    >
      <div className="sm:col-span-2">
        <p className="label" id="topic-label">
          Miben segíthetünk?
        </p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="topic-label">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={topic === t}
              className="chip"
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <input type="hidden" name="topic" value={topic} />
      </div>
      <div>
        <label htmlFor="c-name" className="label">
          Név
        </label>
        <input id="c-name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="c-email" className="label">
          E-mail-cím
        </label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="label">
          Üzenet
        </label>
        <textarea id="c-message" name="message" required rows={6} className="field resize-y" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={busy} className="btn btn-primary !px-8 !py-[1.15rem] disabled:opacity-60">
          {busy ? "Küldjük…" : "Elküldöm"} <ArrowRight className="arrow" width={18} height={18} />
        </button>
        {error && (
          <p role="alert" className="mt-3 text-[0.9rem] text-clay-dark">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

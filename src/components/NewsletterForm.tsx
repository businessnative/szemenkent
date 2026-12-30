"use client";

import { useState } from "react";
import { ArrowRight, Check } from "./Icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (done) {
    return (
      <p className="flex items-center gap-3 rounded-full border border-paper/25 px-5 py-4 text-sm" role="status">
        <Check className="text-honey" /> Köszönjük! Hamarosan jelentkezünk.
      </p>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
          const res = await fetch("/api/hirlevel", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          if (res.ok) setDone(true);
          else setError((await res.json()).error ?? "Nem sikerült a feliratkozás.");
        } catch {
          setError("Nem sikerült elérni a szervert. Próbáld újra.");
        }
        setBusy(false);
      }}
      aria-describedby={error ? "newsletter-error" : undefined}
      className="relative flex items-center rounded-full border border-paper/25 p-1.5 pl-5 transition-colors focus-within:border-paper/70"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        E-mail-cím
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail-címed"
        autoComplete="email"
        className="min-w-0 flex-1 bg-transparent text-[0.95rem] placeholder:text-paper/45 focus:outline-none"
      />
      <button type="submit" disabled={busy} className="btn btn-light !px-5 !py-3.5 disabled:opacity-60" aria-label="Feliratkozás">
        <span className="hidden sm:inline">Feliratkozom</span>
        <ArrowRight className="arrow" width={18} height={18} />
      </button>
      {error && (
        <span id="newsletter-error" role="alert" className="absolute -bottom-7 left-5 text-xs text-honey">
          {error}
        </span>
      )}
    </form>
  );
}

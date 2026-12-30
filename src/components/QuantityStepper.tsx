"use client";

import { useState } from "react";
import { Minus, Plus } from "./Icons";
import { qty } from "@/lib/format";
import type { Product } from "@/lib/products";

export function QuantityStepper({
  product,
  value,
  onChange,
  size = "md",
  allowRemove = false,
}: {
  product: Product;
  value: number;
  onChange: (v: number) => void;
  size?: "sm" | "md";
  /** Ha igaz, a minimum alá léptetve 0-t ad vissza (kosárból törlés). */
  allowRemove?: boolean;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const dim = size === "sm" ? "h-9 w-9" : "h-12 w-12";
  const atMin = value <= product.min;
  const unitWord = product.unit === "g" ? "gramm" : product.unit === "ml" ? "milliliter" : "darab";

  const commit = () => {
    if (draft === null) return;
    const n = Number(draft.replace(",", ".").replace(/[^\d.]/g, ""));
    setDraft(null);
    if (!Number.isFinite(n) || n <= 0) return;
    const stepped = Math.round(n / product.step) * product.step;
    onChange(Math.min(product.max, Math.max(product.min, stepped)));
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border border-ink/15 bg-white/50 ${
        size === "sm" ? "text-sm" : ""
      }`}
    >
      <button
        type="button"
        className={`${dim} grid place-items-center rounded-full transition-colors hover:bg-ink/5 active:scale-90 disabled:opacity-30`}
        onClick={() => onChange(atMin ? 0 : value - product.step)}
        disabled={atMin && !allowRemove}
        aria-label="Kevesebb"
      >
        <Minus width={16} height={16} />
      </button>

      {draft === null ? (
        <button
          type="button"
          onClick={() => setDraft(String(value))}
          className={`${size === "sm" ? "min-w-16" : "min-w-24"} rounded-full px-1 py-1 text-center font-medium tabular-nums hover:bg-ink/5`}
          aria-label={`Mennyiség: ${qty(value, product.unit)}. Koppints a beíráshoz.`}
          title="Koppints, és írd be a mennyiséget"
        >
          {qty(value, product.unit)}
        </button>
      ) : (
        <input
          autoFocus
          onFocus={(e) => e.currentTarget.select()}
          inputMode="numeric"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commit();
            if (e.key === "Escape") setDraft(null);
          }}
          aria-label={`Mennyiség, ${unitWord}`}
          className={`${size === "sm" ? "w-16" : "w-24"} rounded-full bg-white px-2 py-1 text-center font-medium tabular-nums outline-none ring-2 ring-forest`}
        />
      )}

      <button
        type="button"
        className={`${dim} grid place-items-center rounded-full transition-colors hover:bg-ink/5 active:scale-90 disabled:opacity-30`}
        onClick={() => onChange(Math.min(product.max, value + product.step))}
        disabled={value >= product.max}
        aria-label="Több"
      >
        <Plus width={16} height={16} />
      </button>
    </div>
  );
}

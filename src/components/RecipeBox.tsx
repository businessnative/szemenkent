"use client";

import Link from "next/link";
import { useState } from "react";
import { ft, linePrice, qty } from "@/lib/format";
import { getProduct, type Packaging } from "@/lib/products";
import { useCart } from "./CartProvider";
import { Check, Plus } from "./Icons";

/** Recept hozzávalói – a webshopból rendelhető tételek egy gombbal a kosárba kerülnek. */
export function RecipeBox({
  title,
  ingredients,
  extras,
  serves,
  portions,
}: {
  title: string;
  ingredients: { slug: string; amount: number; packaging: Packaging; used?: number }[];
  extras?: string[];
  serves?: string;
  portions?: number;
}) {
  const { addMany, open } = useCart();
  const [added, setAdded] = useState(false);
  const total = ingredients.reduce((s, i) => {
    const p = getProduct(i.slug);
    return p ? s + linePrice(p, i.amount) : s;
  }, 0);

  // Adagár: nem a megvett, hanem a recepthez tényleg felhasznált mennyiséggel számolunk.
  const usedCost = ingredients.reduce((s, i) => {
    const p = getProduct(i.slug);
    return p ? s + Math.round((p.price * (i.used ?? i.amount)) / 1000) : s;
  }, 0);
  const perPortion = portions ? Math.round(usedCost / portions / 10) * 10 : null;

  return (
    <aside className="rounded-[1.75rem] bg-oat/70 p-6 sm:p-8" aria-label="Hozzávalók">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[1.8rem]">Hozzávalók</h2>
        {serves && <p className="text-[0.9rem] text-ink/70">{serves}</p>}
      </div>

      <p className="eyebrow mt-6 text-moss">Nálunk kimérve</p>
      <ul className="mt-3 divide-y divide-ink/10 border-y rule">
        {ingredients.map((i) => {
          const p = getProduct(i.slug);
          if (!p) return null;
          return (
            <li key={i.slug} className="flex items-baseline justify-between gap-4 py-2.5">
              <Link href={`/webshop/${p.slug}`} className="link">
                {p.name}
              </Link>
              <span className="shrink-0 text-[0.92rem] tabular-nums text-ink/70">
                {qty(i.amount, p.unit)} · {ft(linePrice(p, i.amount))}
                {i.used && i.used < i.amount && (
                  <span className="ml-auto block max-w-[9.5rem] text-right text-[0.8rem] leading-snug text-ink/60 sm:max-w-none">ebből {qty(i.used, p.unit)} kell, a többi megmarad</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      {extras && extras.length > 0 && (
        <>
          <p className="eyebrow mt-6 text-moss">Otthonról vagy a piacról</p>
          <ul className="mt-3 space-y-1.5 text-[0.98rem] text-ink/80">
            {extras.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[0.92rem] text-ink/70">
          {perPortion !== null && (
            <>
              <strong className="font-medium text-ink">Kb. {ft(perPortion)} egy adag</strong> a kimért
              hozzávalókból.
              <br />
            </>
          )}
          A kosárba kerülő mennyiség együtt: <strong className="font-medium text-ink">{ft(total)}</strong>
        </p>
        <button
          type="button"
          className={`btn ${added ? "btn-clay" : "btn-primary"}`}
          onClick={() => {
            addMany(ingredients, title);
            setAdded(true);
            open();
            window.setTimeout(() => setAdded(false), 2000);
          }}
        >
          {added ? <Check width={17} height={17} /> : <Plus width={17} height={17} />} Hozzávalók a kosárba
        </button>
      </div>
    </aside>
  );
}

"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ft, linePrice, qty, tierPercent, unitPriceLabel } from "@/lib/format";
import { packagingOptions, type Product } from "@/lib/products";
import { useCart } from "./CartProvider";
import { Check, Plus } from "./Icons";

/**
 * Tömör, kép nélküli listanézet nagybevásárláshoz. Billentyűzettel is végigjárható:
 * a mennyiségmezőben az Enter kosárba tesz és a következő sorra ugrik.
 */
export function QuickOrderList({ products }: { products: Product[] }) {
  const { add } = useCart();
  const [values, setValues] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Record<string, boolean>>({});
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});

  const parse = (p: Product, raw: string): number | null => {
    const n = Number(raw.replace(",", ".").trim());
    if (!raw.trim() || !Number.isFinite(n) || n <= 0) return null;
    // Kimért árunál kilóban / literben írunk (0,5 = fél kiló), darabosnál darabban.
    const amount = p.unit === "db" ? Math.round(n) : Math.round((n * 1000) / p.step) * p.step;
    return Math.min(p.max, Math.max(p.min, amount));
  };

  const commit = (p: Product, index: number, moveOn: boolean) => {
    const amount = parse(p, values[p.slug] ?? "") ?? p.defaultQty;
    add(p.slug, amount, packagingOptions(p)[0]);
    setValues((v) => ({ ...v, [p.slug]: "" }));
    setDone((d) => ({ ...d, [p.slug]: true }));
    window.setTimeout(() => setDone((d) => ({ ...d, [p.slug]: false })), 1500);
    if (moveOn) inputs.current[products[index + 1]?.slug ?? ""]?.focus();
  };

  return (
    <div className="mt-8">
      <p className="mb-3 hidden text-[0.84rem] text-ink/65 md:block">
        <kbd className="rounded border border-ink/20 px-1.5 py-0.5 font-sans text-[0.78rem]">/</kbd> kereső ·{" "}
        <kbd className="rounded border border-ink/20 px-1.5 py-0.5 font-sans text-[0.78rem]">Tab</kbd> következő sor ·{" "}
        <kbd className="rounded border border-ink/20 px-1.5 py-0.5 font-sans text-[0.78rem]">Enter</kbd> kosárba. A
        mennyiséget kilóban, literben vagy darabban írd; üresen hagyva a szokásos adag kerül be.
      </p>
      <ul className="divide-y divide-ink/10 border-y rule">
        {products.map((p, i) => {
          const amount = parse(p, values[p.slug] ?? "");
          const tier = amount ? tierPercent(p, amount) : 0;
          return (
            <li key={p.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 md:grid-cols-[1fr_9rem_8.5rem_7rem_auto]">
              <div className="min-w-0">
                <Link href={`/webshop/${p.slug}`} className="font-display text-[1.2rem] leading-tight hover:text-clay">
                  {p.name}
                </Link>
                <span className="ml-2 text-[0.8rem] text-ink/60">{p.badges.slice(0, 2).join(" · ")}</span>
              </div>
              <p className="hidden text-[0.92rem] tabular-nums md:block">{unitPriceLabel(p)}</p>
              <div className="col-start-1 flex items-center gap-2 md:col-start-auto">
                <label htmlFor={`q-${p.slug}`} className="sr-only">
                  {p.name} mennyisége
                </label>
                <input
                  id={`q-${p.slug}`}
                  ref={(el) => {
                    inputs.current[p.slug] = el;
                  }}
                  data-quick-input
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[p.slug] ?? ""}
                  placeholder={p.unit === "db" ? String(p.defaultQty) : String(p.defaultQty / 1000).replace(".", ",")}
                  onChange={(e) => setValues((v) => ({ ...v, [p.slug]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      commit(p, i, true);
                    }
                  }}
                  className="field !w-20 !rounded-full !px-3 !py-2 text-center tabular-nums"
                />
                <span className="text-[0.88rem] text-ink/65">{p.unit === "g" ? "kg" : p.unit === "ml" ? "l" : "db"}</span>
                <span className="text-[0.88rem] tabular-nums text-ink/65 md:hidden">· {unitPriceLabel(p)}</span>
              </div>
              <p className="hidden text-right text-[0.92rem] tabular-nums md:block">
                {amount ? (
                  <>
                    {ft(linePrice(p, amount))}
                    {tier > 0 && <span className="block text-[0.78rem] text-moss">−{tier}%</span>}
                  </>
                ) : (
                  <span className="text-ink/45">{qty(p.defaultQty, p.unit)}</span>
                )}
              </p>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => commit(p, i, false)}
                aria-label={`${p.name} a kosárba`}
                className={`col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full transition-colors md:col-start-auto md:row-span-1 md:row-start-auto ${
                  done[p.slug] ? "bg-clay text-paper" : "bg-forest text-paper hover:bg-clay"
                }`}
              >
                {done[p.slug] ? <Check width={18} height={18} /> : <Plus width={18} height={18} />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

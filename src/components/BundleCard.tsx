"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { itemsPrice, scaleItems, type Bundle } from "@/lib/bundles";
import { flyToCart } from "@/lib/fly";
import { ft, qty } from "@/lib/format";
import { getProduct } from "@/lib/products";
import { AnimatedNumber } from "./AnimatedNumber";
import { useCart } from "./CartProvider";
import { Check, Minus, Plus } from "./Icons";

export function BundleCard({ bundle }: { bundle: Bundle }) {
  const { addMany } = useCart();
  const [added, setAdded] = useState(false);
  const [people, setPeople] = useState(bundle.scale?.people ?? 1);
  const [weeks, setWeeks] = useState(bundle.scale?.weeks ?? 2);
  const frame = useRef<HTMLDivElement>(null);

  const items = useMemo(() => scaleItems(bundle, people, weeks), [bundle, people, weeks]);
  const price = itemsPrice(items);

  const addAll = () => {
    addMany(items, bundle.name);
    flyToCart(frame.current);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-oat/70">
      <div ref={frame} className="relative aspect-[5/4] overflow-hidden bg-sand">
        <Image
          src={bundle.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]"
          style={{ objectPosition: bundle.imagePosition ?? "center" }}
        />
        <span className="badge absolute left-4 top-4">{bundle.kind === "ajandek" ? "Ajándékcsomag" : "Kezdőcsomag"}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[1.75rem]">{bundle.name}</h3>
        <p className="mt-2 text-[0.95rem] text-ink/70">{bundle.lead}</p>

        {bundle.scale && (
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-paper px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="text-[0.86rem] text-ink/70">Hányan?</span>
              <div className="inline-flex items-center rounded-full border border-ink/15">
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30"
                  onClick={() => setPeople((n) => Math.max(1, n - 1))}
                  disabled={people <= 1}
                  aria-label="Kevesebb fő"
                >
                  <Minus width={14} height={14} />
                </button>
                <span className="min-w-12 text-center text-[0.92rem] font-medium tabular-nums" aria-live="polite">
                  {people} fő
                </span>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30"
                  onClick={() => setPeople((n) => Math.min(8, n + 1))}
                  disabled={people >= 8}
                  aria-label="Több fő"
                >
                  <Plus width={14} height={14} />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2" role="group" aria-label="Időtartam">
              {[2, 4].map((w) => (
                <button key={w} type="button" className="chip !py-2 !text-[0.84rem]" aria-pressed={weeks === w} onClick={() => setWeeks(w)}>
                  {w} hétre
                </button>
              ))}
            </div>
          </div>
        )}

        <ul className="mt-5 space-y-1.5 border-t rule pt-4 text-[0.92rem]">
          {items.map((i) => {
            const p = getProduct(i.slug);
            if (!p) return null;
            return (
              <li key={i.slug} className="flex justify-between gap-4">
                <Link href={`/webshop/${p.slug}`} className="hover:text-clay">
                  {p.name}
                </Link>
                <span className="shrink-0 tabular-nums text-ink/65">{qty(i.amount, p.unit)}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-6">
          <div>
            <p className="font-display text-[1.7rem] leading-none tabular-nums">
              <AnimatedNumber value={price} format={ft} />
            </p>
            <p className="mt-1.5 text-[0.82rem] text-ink/65">a kosárban tételenként módosíthatod</p>
          </div>
          <button type="button" onClick={addAll} className={`btn shrink-0 ${added ? "btn-clay" : "btn-primary"}`}>
            {added ? (
              <>
                <Check width={17} height={17} /> Kosárban
              </>
            ) : (
              <>
                <Plus width={17} height={17} /> Kosárba
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

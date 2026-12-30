"use client";

import Image from "next/image";
import Link from "next/link";
import { ft, linePrice, qty } from "@/lib/format";
import { getProduct } from "@/lib/products";
import { useCart, type CartItem } from "./CartProvider";
import { Heart, Repeat } from "./Icons";
import { useLists } from "./ListsProvider";

const total = (items: CartItem[]) =>
  items.reduce((s, i) => {
    const p = getProduct(i.slug);
    return p ? s + linePrice(p, i.amount) : s;
  }, 0);

function Thumbs({ items }: { items: CartItem[] }) {
  return (
    <span className="flex -space-x-2.5">
      {items.slice(0, 5).map((i) => {
        const p = getProduct(i.slug);
        if (!p) return null;
        return (
          <span key={i.slug + i.packaging} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-paper bg-oat">
            <Image src={p.image} alt="" fill sizes="44px" className="object-cover" style={{ objectPosition: p.imagePosition ?? "center" }} />
          </span>
        );
      })}
      {items.length > 5 && (
        <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-paper bg-sand text-xs font-medium">
          +{items.length - 5}
        </span>
      )}
    </span>
  );
}

/**
 * „Alaplistám” és „Rendeld újra”: fiók nélkül, az eszközön tárolt adatokból.
 * Csak akkor jelenik meg, ha van mit mutatnia.
 */
export function QuickLists({ className = "" }: { className?: string }) {
  const { ready, favourites, orders, toggleFavourite } = useLists();
  const { addMany, open } = useCart();
  const last = orders[0];

  if (!ready || (!favourites.length && !last)) return null;

  return (
    <div className={`grid gap-4 ${favourites.length && last ? "lg:grid-cols-2" : ""} ${className}`}>
      {last && (
        <section className="flex flex-col gap-4 rounded-[1.5rem] bg-forest p-5 text-paper sm:flex-row sm:items-center sm:p-6" aria-label="Legutóbbi rendelésed">
          <div className="min-w-0 flex-1">
            <p className="eyebrow flex items-center gap-2 text-sage">
              <Repeat width={15} height={15} /> Rendeld újra
            </p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight">A múltkori kosarad</p>
            <p className="mt-1 text-[0.88rem] text-paper/70">
              {last.items.length} tétel · {ft(total(last.items))} mai áron ·{" "}
              <Link href="/haladasom" className="underline underline-offset-2 hover:text-paper">
                haladásom
              </Link>
            </p>
            <div className="mt-3">
              <Thumbs items={last.items} />
            </div>
          </div>
          <button
            type="button"
            className="btn btn-light shrink-0"
            onClick={() => {
              addMany(last.items, "A múltkori kosarad");
              open();
            }}
          >
            Mind a kosárba
          </button>
        </section>
      )}

      {favourites.length > 0 && (
        <section id="alaplista" className="rounded-[1.5rem] bg-oat/80 p-5 sm:p-6" aria-label="Alaplistám">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow flex items-center gap-2 text-moss">
                <Heart width={15} height={15} /> Alaplistám
              </p>
              <p className="mt-1 text-[0.88rem] text-ink/70">
                {favourites.length} állandó tétel · {ft(total(favourites))}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary shrink-0 !py-3"
              onClick={() => {
                addMany(favourites, "Az alaplistád");
                open();
              }}
            >
              Mind a kosárba
            </button>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {favourites.map((f) => {
              const p = getProduct(f.slug);
              if (!p) return null;
              return (
                <li key={f.slug} className="flex items-center gap-2 rounded-full bg-paper py-1 pl-1 pr-1.5 text-[0.88rem]">
                  <span className="relative h-8 w-8 overflow-hidden rounded-full bg-sand">
                    <Image src={p.image} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                  <Link href={`/webshop/${p.slug}`} className="hover:text-clay">
                    {p.name}
                  </Link>
                  <span className="text-ink/60">{qty(f.amount, p.unit)}</span>
                  <button
                    type="button"
                    onClick={() => toggleFavourite(f.slug)}
                    className="grid h-6 w-6 place-items-center rounded-full text-ink/50 hover:bg-ink/10 hover:text-clay"
                    aria-label={`${p.name} törlése az alaplistáról`}
                  >
                    ×
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

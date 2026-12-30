"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Plus, Search } from "@/components/Icons";
import { categories, products, type Product } from "@/lib/products";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Terméklista kereséssel: kamrába, listára vagy üveghez választunk belőle. */
export function ProductPicker({
  onPick,
  exclude = [],
  action = "Hozzáadom",
  filter,
}: {
  onPick: (p: Product) => void;
  exclude?: string[];
  action?: string;
  filter?: (p: Product) => boolean;
}) {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const n = norm(q.trim());
    return products.filter((p) => !exclude.includes(p.slug) && (!filter || filter(p)) && (!n || norm(p.name).includes(n)));
  }, [q, exclude, filter]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/45" width={17} height={17} />
        <label htmlFor="picker-search" className="sr-only">
          Keresés a termékek között
        </label>
        <input
          id="picker-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Mit keresel?"
          className="field !rounded-full !py-2.5 !pl-10"
        />
      </div>
      <div className="mt-3 max-h-[46vh] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10">
        {categories.map((c) => {
          const items = list.filter((p) => p.category === c.id);
          if (!items.length) return null;
          return (
            <div key={c.id}>
              <p className="sticky top-0 bg-oat px-4 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink/65">{c.name}</p>
              <ul>
                {items.map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => onPick(p)}
                      aria-label={`${p.name} – ${action}`}
                      className="flex w-full items-center gap-3 border-b border-ink/8 px-4 py-2.5 text-left active:bg-mist/60"
                    >
                      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-oat">
                        <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">{p.name}</span>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-paper">
                        <Plus width={15} height={15} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        {list.length === 0 && <p className="px-4 py-6 text-center text-ink/60">Nincs ilyen termék.</p>}
      </div>
    </div>
  );
}

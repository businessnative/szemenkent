"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Gift, Search } from "@/components/Icons";
import { QuickLists } from "@/components/QuickLists";
import { QuickOrderList } from "@/components/QuickOrderList";
import { ProductCard } from "@/components/ProductCard";
import { CROSS_CONTACT, categories, filterTags, matchesTag, products, type CategoryId, type FilterTag } from "@/lib/products";

type Sort = "ajanlott" | "ar-novekvo" | "ar-csokkeno" | "nev";

const sortLabels: Record<Sort, string> = {
  ajanlott: "Ajánlott sorrend",
  "ar-novekvo": "Ár szerint növekvő",
  "ar-csokkeno": "Ár szerint csökkenő",
  nev: "Név szerint",
};

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export function ShopClient() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const raw = params.get("kategoria");
  const active = categories.some((c) => c.id === raw) ? (raw as CategoryId) : null;
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("ajanlott");
  const [tags, setTags] = useState<FilterTag[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const [view, setView] = useState<"racs" | "lista">("racs");

  // A választott nézetet megjegyezzük, és a „/” bárhonnan a keresőbe visz.
  useEffect(() => {
    try {
      if (window.localStorage.getItem("szemenkent-nezet") === "lista") setView("lista");
    } catch {
      /* marad a rács */
    }
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t?.closest("input, textarea, select")) return;
      e.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const changeView = (v: "racs" | "lista") => {
    setView(v);
    try {
      window.localStorage.setItem("szemenkent-nezet", v);
    } catch {
      /* csak erre a látogatásra szól */
    }
  };

  // A fejléc nagyítója ide navigál ?keres=1 paraméterrel: ilyenkor rögtön a keresőbe állunk.
  useEffect(() => {
    if (params.get("keres")) searchRef.current?.focus();
  }, [params]);

  const toggleTag = (t: FilterTag) =>
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const setCategory = (id: CategoryId | null) => {
    const next = new URLSearchParams(params.toString());
    if (id) next.set("kategoria", id);
    else next.delete("kategoria");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const list = useMemo(() => {
    const q = normalise(query.trim());
    let out = products.filter((p) => !active || p.category === active);
    out = out.filter((p) => tags.every((t) => matchesTag(p, t)));
    if (q) {
      out = out.filter((p) => {
        const free = [
          p.contains && !p.contains.includes("glutén") ? "gluténmentes glutén nélkül" : "",
          p.contains && !p.contains.includes("diófélék") ? "diómentes" : "",
        ].join(" ");
        return normalise(`${p.name} ${p.short} ${p.badges.join(" ")} ${p.origin} ${free}`).includes(q);
      });
    }
    switch (sort) {
      case "ar-novekvo":
        return [...out].sort((a, b) => a.price - b.price);
      case "ar-csokkeno":
        return [...out].sort((a, b) => b.price - a.price);
      case "nev":
        return [...out].sort((a, b) => a.name.localeCompare(b.name, "hu"));
      default:
        return out;
    }
  }, [active, query, sort, tags]);

  const activeCategory = categories.find((c) => c.id === active);

  return (
    <section className="wrap pb-24 md:pb-36">
      <QuickLists className="mb-8" />

      <div className="sticky top-[4.5rem] z-30 -mx-[clamp(1.25rem,4vw,3.5rem)] border-y rule bg-paper/90 px-[clamp(1.25rem,4vw,3.5rem)] py-3.5 backdrop-blur-md">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar -mx-[clamp(1.25rem,4vw,3.5rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] lg:mx-0 lg:px-0"
            role="group"
            aria-label="Kategóriák"
          >
            <button type="button" className="chip shrink-0" aria-pressed={!active} onClick={() => setCategory(null)}>
              Mind <span className="text-xs opacity-60">{products.length}</span>
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className="chip shrink-0"
                aria-pressed={active === c.id}
                onClick={() => setCategory(c.id)}
              >
                {c.name}{" "}
                <span className="text-xs opacity-60">{products.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 lg:w-60 lg:flex-none">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/45" width={17} height={17} />
              <label htmlFor="shop-search" className="sr-only">
                Keresés a termékek között
              </label>
              <input
                id="shop-search"
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  // Listanézetben az Enter a találatok első mennyiségmezőjébe lép.
                  if (e.key === "Enter" && view === "lista") {
                    e.preventDefault();
                    document.querySelector<HTMLInputElement>("[data-quick-input]")?.focus();
                  }
                }}
                placeholder="Keresés…"
                className="field !rounded-full !py-[0.55rem] !pl-10 !text-sm"
              />
            </div>
            <label htmlFor="shop-sort" className="sr-only">
              Rendezés
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="field !w-auto !rounded-full !py-[0.55rem] !pr-8 !text-sm"
            >
              {Object.entries(sortLabels).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Szűrés tulajdonság szerint">
        <span className="mr-1 text-[0.86rem] text-ink/65">Szűrés:</span>
        {filterTags.map((t) => (
          <button
            key={t}
            type="button"
            className="chip !py-2 !text-[0.84rem]"
            aria-pressed={tags.includes(t)}
            onClick={() => toggleTag(t)}
          >
            {t}
          </button>
        ))}
        <div className="ml-auto flex overflow-hidden rounded-full border border-ink/15" role="group" aria-label="Nézet">
          {(
            [
              ["racs", "Képes"],
              ["lista", "Gyorsrendelő"],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => changeView(v)}
              className={`px-4 py-2 text-[0.84rem] transition-colors ${view === v ? "bg-forest text-paper" : "hover:bg-ink/5"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <Link href="/csomagok" className="chip !border-clay/50 !py-2 !text-[0.84rem] text-clay-dark hover:!border-clay">
          <Gift width={15} height={15} /> Kezdő- és ajándékcsomagok
        </Link>
      </div>
      {tags.some((t) => t.includes("nem tartalmaz")) && (
        <p className="mt-3 rounded-xl bg-mist/60 px-4 py-3 text-[0.86rem] text-ink/80">{CROSS_CONTACT}</p>
      )}

      <div className="mt-8 flex items-baseline justify-between gap-6">
        <p className="max-w-xl text-ink/70">
          {activeCategory
            ? activeCategory.lead
            : "A bolti kínálat legkeresettebb része – a boltban több mint háromszázféle kimért terméket találsz."}
        </p>
        <p className="shrink-0 text-sm tabular-nums text-ink/60" aria-live="polite">
          {list.length} termék
        </p>
      </div>

      {list.length === 0 ? (
        <div className="py-28 text-center">
          <p className="display text-4xl">
            Erre most <em className="text-clay">nincs találat.</em>
          </p>
          <p className="mt-4 text-ink/65">Próbáld más szóval, vagy nézz szét az összes termék között.</p>
          <button
            type="button"
            className="btn btn-ghost mt-8"
            onClick={() => {
              setQuery("");
              setTags([]);
              setCategory(null);
            }}
          >
            Szűrők törlése
          </button>
        </div>
      ) : view === "lista" ? (
        <QuickOrderList products={list} />
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--d" as string]: `${(i % 4) * 70}ms` }}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

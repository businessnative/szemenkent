"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { useCart } from "@/components/CartProvider";
import { GIFT_PREFS_KEY, GiftCardPreview, giftWraps } from "@/components/GiftCardPreview";
import { ArrowRight, Check, Plus } from "@/components/Icons";
import { ft, linePrice, qty } from "@/lib/format";
import { depositFor, getProduct, type Packaging } from "@/lib/products";

const MIN = 3;
const MAX = 6;

/** Ajándékba adható tételek, ajándékhoz illő mennyiséggel. */
const giftable: { slug: string; amount: number; packaging: Packaging }[] = [
  { slug: "szemes-kave", amount: 250, packaging: "uveg" },
  { slug: "gyogytea", amount: 50, packaging: "papir" },
  { slug: "mandula", amount: 200, packaging: "papir" },
  { slug: "kesudio", amount: 200, packaging: "papir" },
  { slug: "aszalt-sargabarack", amount: 200, packaging: "papir" },
  { slug: "olivaolaj", amount: 500, packaging: "uveg" },
  { slug: "kezmuves-szappan", amount: 1, packaging: "nincs" },
  { slug: "szilard-sampon", amount: 1, packaging: "nincs" },
  { slug: "dezodor", amount: 1, packaging: "nincs" },
  { slug: "luffa", amount: 1, packaging: "nincs" },
  { slug: "mosogatokefe", amount: 1, packaging: "nincs" },
  { slug: "kulacs", amount: 1, packaging: "nincs" },
  { slug: "vaszontaska", amount: 1, packaging: "nincs" },
  { slug: "halos-szatyor", amount: 1, packaging: "nincs" },
];

export function GiftBoxBuilder() {
  const { addMany } = useCart();
  const [picked, setPicked] = useState<string[]>([]);
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");
  const [wrap, setWrap] = useState<string>(giftWraps[0].id);
  const [added, setAdded] = useState(false);

  const items = giftable.filter((g) => picked.includes(g.slug));
  const total = items.reduce((s, i) => {
    const p = getProduct(i.slug)!;
    return s + linePrice(p, i.amount) + depositFor(p, i.amount, i.packaging);
  }, 0);
  const ready = items.length >= MIN;

  const toggle = (slug: string) =>
    setPicked((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < MAX ? [...prev, slug] : prev));

  const addBox = () => {
    addMany(items, "Az ajándékdobozod");
    try {
      window.localStorage.setItem(GIFT_PREFS_KEY, JSON.stringify({ to, message, wrap }));
    } catch {
      /* a pénztárnál újra megadható */
    }
    setAdded(true);
  };

  return (
    <section className="wrap grid gap-12 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-14">
      <div className="min-w-0 lg:col-span-7">
        <div className="flex items-baseline justify-between gap-4 border-b rule pb-4">
          <h2 className="text-[1.45rem] sm:text-[1.8rem]">
            <span className="mr-2 font-display text-base italic text-clay sm:mr-3">01</span>Mi kerüljön bele?
          </h2>
          <p className="shrink-0 text-[0.9rem] tabular-nums text-ink/70" aria-live="polite">
            {items.length} / {MAX}
          </p>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {giftable.map((g) => {
            const p = getProduct(g.slug)!;
            const on = picked.includes(g.slug);
            const full = !on && picked.length >= MAX;
            return (
              <li key={g.slug} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={on}
                  disabled={full}
                  onClick={() => toggle(g.slug)}
                  className={`group relative block w-full overflow-hidden rounded-2xl border text-left transition-all disabled:opacity-40 ${
                    on ? "border-forest bg-mist/60" : "border-ink/12 hover:border-ink/40"
                  }`}
                >
                  <span className="relative block aspect-[4/3] bg-oat">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 20vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      style={{ objectPosition: p.imagePosition ?? "center" }}
                    />
                    <span
                      className={`absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full transition-colors ${
                        on ? "bg-forest text-paper" : "bg-paper/90 text-ink"
                      }`}
                    >
                      {on ? <Check width={15} height={15} strokeWidth={2.2} /> : <Plus width={15} height={15} />}
                    </span>
                  </span>
                  <span className="block px-3.5 py-3">
                    <span className="block break-words font-display text-[1.05rem] leading-tight">{p.name}</span>
                    <span className="mt-1 block text-[0.82rem] tabular-nums text-ink/65">
                      {qty(g.amount, p.unit)} · {ft(linePrice(p, g.amount))}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <h2 className="mt-14 border-b rule pb-4 text-[1.45rem] sm:text-[1.8rem]">
          <span className="mr-2 font-display text-base italic text-clay sm:mr-3">02</span>Hogyan csomagoljuk?
        </h2>
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Csomagolás">
          {giftWraps.map((w) => {
            const on = wrap === w.id;
            return (
              <button
                key={w.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setWrap(w.id)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  on ? "border-forest bg-mist/60" : "border-ink/12 hover:border-ink/40"
                }`}
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                    on ? "border-forest bg-forest text-paper" : "border-ink/30"
                  }`}
                >
                  {on && <Check width={12} height={12} strokeWidth={2.5} />}
                </span>
                <span>
                  <span className="block font-medium leading-tight">{w.name}</span>
                  <span className="mt-1 block text-[0.86rem] text-ink/65">{w.detail} · ingyenes</span>
                </span>
              </button>
            );
          })}
        </div>

        <h2 className="mt-14 border-b rule pb-4 text-[1.45rem] sm:text-[1.8rem]">
          <span className="mr-2 font-display text-base italic text-clay sm:mr-3">03</span>Mi álljon a kártyán?
        </h2>
        <div className="mt-6 grid gap-5">
          <div>
            <label htmlFor="box-to" className="label">
              Megszólítás
            </label>
            <input id="box-to" className="field" value={to} onChange={(e) => setTo(e.target.value)} placeholder="pl. Drága Zsuzsa" maxLength={40} />
          </div>
          <div>
            <label htmlFor="box-message" className="label">
              Üzenet <span className="font-normal text-ink/60">(legfeljebb 180 karakter)</span>
            </label>
            <textarea
              id="box-message"
              rows={3}
              maxLength={180}
              className="field resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Boldog névnapot! Remélem, minden reggel eszedbe jutok a kávé mellett."
            />
          </div>
        </div>
      </div>

      <aside className="min-w-0 lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-oat/80 p-6 sm:p-8">
            <p className="eyebrow text-moss">A dobozod</p>

            {/* A „tálca”: ide esnek be a kiválasztott tételek */}
            <div className="mt-5 rounded-[1.25rem] border-2 border-dashed border-ink/15 bg-[#e6dcc6] p-4">
              <ul className="grid min-h-[9.5rem] grid-cols-3 gap-3">
                {items.map((i) => {
                  const p = getProduct(i.slug)!;
                  return (
                    <li key={i.slug} className="box-item relative aspect-square overflow-hidden rounded-xl bg-paper shadow-[0_8px_18px_-10px_rgba(31,37,30,.6)]">
                      <Image src={p.image} alt={p.name} fill sizes="110px" className="object-cover" style={{ objectPosition: p.imagePosition ?? "center" }} />
                    </li>
                  );
                })}
                {Array.from({ length: Math.max(0, MIN - items.length) }, (_, k) => (
                  <li key={`empty-${k}`} className="grid aspect-square place-items-center rounded-xl border border-dashed border-ink/20 text-ink/35">
                    <Plus width={18} height={18} />
                  </li>
                ))}
              </ul>
            </div>

            <GiftCardPreview to={to} message={message} className="-mt-6 translate-x-6" />

            <div className="mt-8 flex items-end justify-between gap-4 border-t rule pt-6">
              <div>
                <p className="font-display text-[2rem] leading-none tabular-nums">
                  <AnimatedNumber value={total} format={ft} />
                </p>
                <p className="mt-1.5 text-[0.84rem] text-ink/65">
                  {ready ? "csomagolással, kártyával" : `még ${MIN - items.length} tételt válassz`}
                </p>
              </div>
              {added ? (
                <Link href="/penztar" className="btn btn-clay shrink-0">
                  Tovább a pénztárhoz <ArrowRight className="arrow" width={17} height={17} />
                </Link>
              ) : (
                <button type="button" disabled={!ready} onClick={addBox} className="btn btn-primary shrink-0 disabled:opacity-40">
                  <Plus width={17} height={17} /> Kosárba a dobozt
                </button>
              )}
            </div>
            {added && (
              <p className="mt-4 text-[0.88rem] text-ink/70" role="status">
                A doboz a kosárban van, a kártya szövegét megjegyeztük – a pénztárnál már ki lesz töltve.
              </p>
            )}
          </div>

          <div className="relative mt-5 aspect-[3/2] overflow-hidden rounded-[1.5rem] bg-oat">
            <Image src="/images/sets/gift-wrapped.jpg" alt="Kézzel becsomagolt ajándék zsineggel" fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover" style={{ objectPosition: "62% center" }} />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-5 pb-4 pt-10 text-[0.9rem] text-paper">
              Így érkezik: árcédula és műanyag nélkül, kézzel írt kártyával.
            </p>
          </div>
        </div>
      </aside>
    </section>
  );
}

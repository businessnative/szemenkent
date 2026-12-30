"use client";

import Link from "next/link";
import { useState } from "react";
import { Counter } from "@/components/Counter";
import { ArrowRight, Check, Seed } from "@/components/Icons";
import { useLists } from "@/components/ListsProvider";
import { decimal } from "@/lib/format";
import { getProduct } from "@/lib/products";

const GRAMS_PER_PACK = 15;

const levels = [
  { from: 0, name: "Mag", text: "Minden itt kezdődik." },
  { from: 5, name: "Csíra", text: "Már látszik, hogy lesz belőle valami." },
  { from: 15, name: "Hajtás", text: "Ez már szokás, nem kísérlet." },
  { from: 40, name: "Bokor", text: "A kukád is észrevette." },
  { from: 100, name: "Fa", text: "Árnyékot vetsz – mások is követnek." },
];

export function Progress() {
  const { orders, ready } = useLists();
  const [copied, setCopied] = useState(false);

  if (!ready) return <div className="wrap min-h-[60vh]" />;

  const lines = orders.flatMap((o) => o.items);
  // Becslés: kimért árunál fél kilónként (fél literenként) egy csomagolás, darabosnál tételenként egy.
  const packs = lines.reduce((s, i) => {
    const p = getProduct(i.slug);
    if (!p) return s;
    return s + (p.unit === "db" ? i.amount : Math.max(1, Math.round(i.amount / 500)));
  }, 0);
  const kg = (packs * GRAMS_PER_PACK) / 1000;
  const level = [...levels].reverse().find((l) => packs >= l.from)!;
  const next = levels.find((l) => l.from > packs);
  const cats = new Set(lines.map((i) => getProduct(i.slug)?.category));

  const badges = [
    { name: "Első rendelés", got: orders.length >= 1, hint: "Add le az első rendelésed" },
    { name: "Visszatérő", got: orders.length >= 3, hint: "Három rendelés után" },
    { name: "Üvegforgató", got: lines.some((i) => i.packaging === "uveg"), hint: "Kérj valamit betétdíjas üvegben" },
    { name: "Saját edényes", got: lines.some((i) => i.packaging === "sajat"), hint: "Vidd a saját üveged a boltba" },
    { name: "Kamratöltő", got: lines.filter((i) => getProduct(i.slug)?.category === "kamra").length >= 5, hint: "Öt kamratétel" },
    { name: "Mindenhol kezdő", got: cats.size >= 3, hint: "Rendelj három különböző polcról" },
  ];

  const share = async () => {
    const text = `Eddig ${packs} csomagolást spóroltam meg a Szemenkénttel – ez a(z) „${level.name}” szint. Szemenként kevesebb szemét.`;
    try {
      if (navigator.share) await navigator.share({ text, url: window.location.origin });
      else {
        await navigator.clipboard.writeText(`${text} ${window.location.origin}`);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* a megosztás megszakítása nem hiba */
    }
  };

  return (
    <section className="wrap pb-24 pt-12 md:pb-36 md:pt-20">
      <p className="eyebrow flex items-center gap-3 text-moss">
        <span className="h-px w-10 bg-current" />
        Haladásom
      </p>

      {orders.length === 0 ? (
        <div className="mt-6 max-w-2xl">
          <h1 className="display text-[clamp(2.8rem,7vw,5.5rem)]">
            Itt fog <em className="text-clay">nőni valami.</em>
          </h1>
          <p className="mt-6 text-[1.1rem] text-ink/75">
            Az első rendelésed után itt látod, mennyi csomagolást spóroltál meg, hol tartasz, és milyen jelvényeket
            gyűjtöttél. Fiók nem kell hozzá: ezen az eszközön számoljuk.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/elso-cserem" className="btn btn-primary">
              Mivel kezdjem? <ArrowRight className="arrow" width={18} height={18} />
            </Link>
            <Link href="/webshop" className="btn btn-ghost">
              Irány a webshop
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h1 className="display text-[clamp(2.8rem,7vw,5.5rem)]">
              <span className="text-clay">
                <Counter to={packs} />
              </span>{" "}
              csomagolás <em>nem lett szemét.</em>
            </h1>
            <p className="mt-6 max-w-xl text-[1.1rem] text-ink/75">
              Ez nagyjából {decimal(kg, 1)} kg csomagolóanyag, {orders.length} rendelésből. Becslés: kimért árunál fél
              kilónként egy csomagolással, darabonként {GRAMS_PER_PACK} grammal számolunk.
            </p>

            <h2 className="mt-14 border-b rule pb-4 text-[1.8rem]">Jelvényeid</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {badges.map((b) => (
                <li
                  key={b.name}
                  className={`rounded-2xl border p-4 ${b.got ? "border-forest bg-mist/60" : "border-dashed border-ink/20 text-ink/55"}`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full ${b.got ? "bg-forest text-paper" : "bg-ink/8"}`}
                  >
                    {b.got ? <Check width={16} height={16} strokeWidth={2.2} /> : <Seed className="h-4 w-4 opacity-40" />}
                  </span>
                  <span className="mt-3 block font-display text-[1.15rem] leading-tight">{b.name}</span>
                  {!b.got && <span className="mt-1 block text-[0.8rem]">{b.hint}</span>}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[1.75rem] bg-forest p-8 text-paper lg:sticky lg:top-28">
              <p className="eyebrow text-sage">Jelenlegi szinted</p>
              <p className="display mt-4 text-[4.5rem] leading-none text-honey">{level.name}</p>
              <p className="mt-4 text-paper/75">{level.text}</p>
              {next && (
                <div className="mt-8">
                  <div className="h-1.5 overflow-hidden rounded-full bg-paper/15">
                    <div
                      className="h-full rounded-full bg-honey transition-[width] duration-1000 ease-out-expo"
                      style={{ width: `${Math.min(100, ((packs - level.from) / (next.from - level.from)) * 100)}%` }}
                    />
                  </div>
                  <p className="mt-3 text-[0.9rem] text-paper/70">
                    Még {next.from - packs} csomagolás a(z) „{next.name}” szintig.
                  </p>
                </div>
              )}
              <button type="button" onClick={share} className="btn btn-light mt-9 w-full">
                {copied ? "Kimásolva – beillesztheted" : "Megosztom az eredményem"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { useCart } from "@/components/CartProvider";
import { ArrowRight, Check, Minus, Plus } from "@/components/Icons";
import { ft, qty } from "@/lib/format";
import { buildPlan } from "@/lib/planner";
import { categories, getProduct, type CategoryId } from "@/lib/products";

const AREAS = categories.filter((c) => c.id !== "utkozben");

export function BudgetPlanner() {
  const { addMany, open } = useCart();
  const [budget, setBudget] = useState(8000);
  const [people, setPeople] = useState(1);
  const [areas, setAreas] = useState<CategoryId[]>(["kamra", "furdo", "haztartas"]);
  const [added, setAdded] = useState(false);

  const plan = useMemo(() => buildPlan(budget, people, areas), [budget, people, areas]);
  const left = budget - plan.total;

  const toggle = (id: CategoryId) =>
    setAreas((prev) => (prev.includes(id) ? (prev.length > 1 ? prev.filter((a) => a !== id) : prev) : [...prev, id]));

  return (
    <section className="wrap grid gap-10 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="rounded-[1.75rem] bg-forest p-7 text-paper sm:p-9 lg:sticky lg:top-28">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="budget" className="text-[0.95rem] text-paper/80">
              Ennyit költenék most
            </label>
            <output htmlFor="budget" className="font-display text-[2.4rem] leading-none tabular-nums text-honey">
              {ft(budget)}
            </output>
          </div>
          <input
            id="budget"
            type="range"
            min={3000}
            max={40000}
            step={500}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="mt-5 w-full"
          />
          <div className="mt-2 flex justify-between text-xs text-paper/55">
            <span>3 000 Ft</span>
            <span>40 000 Ft</span>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-paper/15 pt-7">
            <span className="text-[0.95rem] text-paper/80">Ennyien vagyunk</span>
            <div className="inline-flex items-center rounded-full border border-paper/25">
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-paper/10 disabled:opacity-30"
                onClick={() => setPeople((n) => Math.max(1, n - 1))}
                disabled={people <= 1}
                aria-label="Kevesebb fő"
              >
                <Minus width={16} height={16} />
              </button>
              <span className="min-w-14 text-center font-medium tabular-nums" aria-live="polite">
                {people} fő
              </span>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-paper/10 disabled:opacity-30"
                onClick={() => setPeople((n) => Math.min(6, n + 1))}
                disabled={people >= 6}
                aria-label="Több fő"
              >
                <Plus width={16} height={16} />
              </button>
            </div>
          </div>

          <div className="mt-7 border-t border-paper/15 pt-7">
            <p className="text-[0.95rem] text-paper/80">Mivel kezdenénk?</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Területek">
              {AREAS.map((a) => {
                const on = areas.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(a.id)}
                    className={`rounded-full border px-4 py-2.5 text-[0.9rem] transition-colors ${
                      on ? "border-paper bg-paper text-forest" : "border-paper/30 text-paper/80 hover:border-paper"
                    }`}
                  >
                    {a.name}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-8 text-[0.84rem] leading-relaxed text-paper/60">
            Bolti átvétellel számolunk, ami mindig ingyenes. Az üvegben kért tételeknél a visszajáró betét is benne
            van az összegben.
          </p>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b rule pb-6">
          <div>
            <p className="eyebrow text-moss">A te kosarad</p>
            <p className="mt-2 font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-none tabular-nums">
              <AnimatedNumber value={plan.total} format={ft} />
            </p>
            <p className="mt-2 text-[0.92rem] text-ink/70">
              {plan.items.length} tétel · {people > 1 ? `${ft(Math.round(plan.total / people))} fejenként · ` : ""}
              {ft(left)} marad a keretből
            </p>
          </div>
          <button
            type="button"
            disabled={!plan.items.length}
            className={`btn !px-7 !py-[1.05rem] disabled:opacity-40 ${added ? "btn-clay" : "btn-primary"}`}
            onClick={() => {
              addMany(plan.items, "A megtervezett kosarad");
              setAdded(true);
              open();
              window.setTimeout(() => setAdded(false), 2000);
            }}
          >
            {added ? <Check width={18} height={18} /> : <Plus width={18} height={18} />} Mind a kosárba
          </button>
        </div>

        {plan.items.length === 0 ? (
          <p className="py-16 text-center text-ink/70">Ebből a keretből még nem jön ki semmi – húzd feljebb a csúszkát.</p>
        ) : (
          <ul className="divide-y divide-ink/10">
            {plan.items.map((i) => {
              const p = getProduct(i.slug)!;
              return (
                <li key={i.slug} className="flex items-center gap-4 py-4">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-oat">
                    <Image src={p.image} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: p.imagePosition ?? "center" }} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <Link href={`/webshop/${p.slug}`} className="font-display text-[1.25rem] leading-tight hover:text-clay">
                      {p.name}
                    </Link>
                    <span className="mt-0.5 block text-[0.86rem] text-ink/65">
                      {qty(i.amount, p.unit)}
                      {p.portion && <> · kb. {Math.floor(i.amount / p.portion.amount)} {p.portion.label}</>}
                      {i.packaging === "uveg" && <> · betétdíjas üvegben</>}
                    </span>
                  </span>
                  <span className="shrink-0 tabular-nums">{ft(i.cost)}</span>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-8 rounded-2xl bg-oat/70 px-5 py-4 text-[0.92rem] text-ink/75">
          Nem tudod, mivel érdemes kezdeni?{" "}
          <Link href="/elso-cserem" className="underline underline-offset-4 hover:text-clay">
            Négy kérdésből megmondjuk az első három cserédet
          </Link>
          <ArrowRight className="ml-1 inline" width={15} height={15} />
        </p>
      </div>
    </section>
  );
}

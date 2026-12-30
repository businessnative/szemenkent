"use client";

import Link from "next/link";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { recipesFromPantry } from "@/lib/app";
import { ft, qty } from "@/lib/format";
import { getProduct } from "@/lib/products";

export default function RecipesPage() {
  const { ready, data, toList, inList } = useApp();
  if (!ready) return <div className="min-h-[60vh]" />;
  const list = recipesFromPantry(data.pantry, data.people);

  return (
    <Screen title="Mit főzzek ebből?" lead="A kamrád tartalma szerint rendezve: elöl az, amihez minden megvan." back>
      {list.map(({ article: a, missing, ready: ok, owned }) => {
        const cost = a.portions
          ? Math.round(a.ingredients!.reduce((s, i) => s + ((getProduct(i.slug)?.price ?? 0) * (i.used ?? i.amount)) / 1000, 0) / a.portions / 10) * 10
          : null;
        return (
          <Card key={a.slug} tone={ok ? "mist" : "plain"}>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-moss">
              {ok ? "Minden megvan hozzá" : `${owned} / ${a.ingredients!.length} megvan`}
            </p>
            <h2 className="mt-1.5 font-display text-[1.45rem] leading-tight">{a.title}</h2>
            <p className="mt-1 text-[0.92rem] text-ink/70">
              {a.readingTime} · {a.serves}
              {cost ? ` · kb. ${ft(cost)} egy adag` : ""}
            </p>
            {missing.length > 0 && (
              <div className="mt-3 rounded-2xl bg-oat/70 px-4 py-3">
                <p className="text-[0.9rem] text-ink/70">Hiányzik:</p>
                <ul className="mt-1 text-[0.95rem]">
                  {missing.map((m) => {
                    const p = getProduct(m.slug)!;
                    return (
                      <li key={m.slug} className="flex items-center justify-between gap-3 py-1">
                        <span>
                          {p.name} · {qty(m.used ?? m.amount, p.unit)}
                        </span>
                        <button
                          type="button"
                          disabled={inList(m.slug)}
                          onClick={() => toList(m.slug, m.amount)}
                          className="shrink-0 rounded-full bg-forest px-3.5 py-1.5 text-[0.84rem] text-paper disabled:bg-mist disabled:text-forest"
                        >
                          {inList(m.slug) ? "Listán" : "Listára"}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <Link href={`/naplo/${a.slug}`} className="mt-4 inline-block text-[0.95rem] underline underline-offset-4">
              Megnyitom a receptet
            </Link>
          </Card>
        );
      })}
    </Screen>
  );
}

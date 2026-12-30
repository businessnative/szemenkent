"use client";

import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { useLists } from "@/components/ListsProvider";
import { MONTHS_LONG } from "@/lib/app";
import { decimal, ft, linePrice } from "@/lib/format";
import { getProduct } from "@/lib/products";

const GRAMS_PER_PACK = 15;

export default function SpendingPage() {
  const { ready } = useApp();
  const { orders, ready: listsReady } = useLists();
  if (!ready || !listsReady) return <div className="min-h-[60vh]" />;

  const packsOf = (items: { slug: string; amount: number }[]) =>
    items.reduce((s, i) => {
      const p = getProduct(i.slug);
      return p ? s + (p.unit === "db" ? i.amount : Math.max(1, Math.round(i.amount / 500))) : s;
    }, 0);

  const months = new Map<string, { total: number; orders: number; packs: number }>();
  for (const o of orders) {
    const d = new Date(o.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const m = months.get(key) ?? { total: 0, orders: 0, packs: 0 };
    months.set(key, { total: m.total + o.total, orders: m.orders + 1, packs: m.packs + packsOf(o.items) });
  }
  const rows = [...months.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  const total = orders.reduce((s, o) => s + o.total, 0);
  const packs = orders.reduce((s, o) => s + packsOf(o.items), 0);

  const csv = () => {
    const lines = [["rendelés", "dátum", "termék", "mennyiség", "egység", "ár (Ft)"].join(";")];
    for (const o of orders)
      for (const i of o.items) {
        const p = getProduct(i.slug);
        if (p) lines.push([o.number, o.date.slice(0, 10), p.name, i.amount, p.unit, linePrice(p, i.amount)].join(";"));
      }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = "szemenkent-rendeleseim.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <Screen title="Kiadásaim" lead="A telefonodon tárolt rendelésekből számolva – számokban, kommentár nélkül." back>
      {orders.length === 0 ? (
        <p className="py-8 text-center text-ink/65">Az első rendelésed után itt látod a havi bontást.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Card tone="oat">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-moss">Összes költés</p>
              <p className="mt-2 font-display text-[1.7rem] leading-none tabular-nums">{ft(total)}</p>
              <p className="mt-1.5 text-[0.86rem] text-ink/65">{orders.length} rendelés</p>
            </Card>
            <Card tone="oat">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-moss">Kiváltott csomagolás</p>
              <p className="mt-2 font-display text-[1.7rem] leading-none tabular-nums">{packs} db</p>
              <p className="mt-1.5 text-[0.86rem] text-ink/65">kb. {decimal((packs * GRAMS_PER_PACK) / 1000, 1)} kg</p>
            </Card>
          </div>

          <Card>
            <h2 className="font-display text-[1.4rem]">Havi bontás</h2>
            <table className="mt-3 w-full text-[0.95rem]">
              <thead className="text-left text-[0.8rem] text-ink/60">
                <tr>
                  <th className="pb-2 font-normal">Hónap</th>
                  <th className="pb-2 text-right font-normal">Rendelés</th>
                  <th className="pb-2 text-right font-normal">Csomagolás</th>
                  <th className="pb-2 text-right font-normal">Összeg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {rows.map(([key, m]) => (
                  <tr key={key}>
                    <td className="py-2.5">
                      {key.slice(0, 4)}. {MONTHS_LONG[Number(key.slice(5)) - 1]}
                    </td>
                    <td className="py-2.5 text-right tabular-nums">{m.orders}</td>
                    <td className="py-2.5 text-right tabular-nums">{m.packs} db</td>
                    <td className="py-2.5 text-right tabular-nums">{ft(m.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button type="button" className="btn btn-ghost mt-4 w-full" onClick={csv}>
              Letöltöm táblázatként (CSV)
            </button>
          </Card>
          <p className="text-[0.86rem] text-ink/60">
            A csomagolás becslés: kimért árunál fél kilónként egy darab, darabos terméknél tételenként egy, {GRAMS_PER_PACK} grammal
            számolva. Az utolsó öt rendelést tároljuk ezen az eszközön.
          </p>
        </>
      )}
    </Screen>
  );
}

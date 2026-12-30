"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { ProductPicker } from "@/components/app/ProductPicker";
import { Check, Plus } from "@/components/Icons";
import { useLists } from "@/components/ListsProvider";
import { daysLabel, pantryStatus, type Pace } from "@/lib/app";
import { qty } from "@/lib/format";

const paces: { v: Pace; label: string }[] = [
  { v: "lassan", label: "Lassan fogy" },
  { v: "atlagosan", label: "Átlagosan" },
  { v: "gyorsan", label: "Gyorsan fogy" },
];

export function Pantry() {
  const params = useSearchParams();
  const { ready, data, update, fill, ranOut, toList, inList } = useApp();
  const { orders } = useLists();
  const [adding, setAdding] = useState(Boolean(params.get("uj")));
  const [open, setOpen] = useState<string | null>(null);

  if (!ready) return <div className="min-h-[60vh]" />;

  const statuses = data.pantry
    .flatMap((i) => pantryStatus(i, data.people) ?? [])
    .sort((a, b) => (a.daysLeft ?? 9999) - (b.daysLeft ?? 9999));
  const flagged = data.allergens;

  return (
    <Screen title="Kamrám" lead={`${data.people} főre számolva. A becslés a háztartás méretéből és az átlagos fogyásból indul – tételenként finomíthatod.`}>
      <div className="flex gap-2">
        <button type="button" className="btn btn-primary flex-1" onClick={() => setAdding((v) => !v)}>
          <Plus width={17} height={17} /> {adding ? "Kész" : "Új tétel"}
        </button>
        {orders.length > 0 && (
          <button
            type="button"
            className="btn btn-ghost flex-1"
            onClick={() => {
              const seen = new Set(data.pantry.map((i) => i.slug));
              for (const o of orders) for (const i of o.items) if (!seen.has(i.slug)) { seen.add(i.slug); fill(i.slug, i.amount); }
            }}
          >
            Rendeléseimből
          </button>
        )}
      </div>

      {adding && (
        <Card tone="oat">
          <p className="mb-3 font-medium">Mi van még otthon?</p>
          <ProductPicker exclude={data.pantry.map((i) => i.slug)} onPick={(p) => fill(p.slug)} />
        </Card>
      )}

      {statuses.length === 0 ? (
        <p className="py-10 text-center text-ink/65">Még üres a kamrád. Vegyél fel pár dolgot, ami otthon van.</p>
      ) : (
        <ul className="space-y-3">
          {statuses.map((s) => {
            const p = s.product;
            const expanded = open === p.slug;
            const tone = s.daysLeft === null ? "bg-moss" : s.daysLeft <= 3 ? "bg-clay" : s.daysLeft <= 14 ? "bg-honey" : "bg-moss";
            const warn = p.contains?.filter((a) => flagged.includes(a)) ?? [];
            return (
              <li key={p.slug} className="rounded-[1.4rem] border border-ink/12 p-4">
                <button type="button" className="flex w-full items-center gap-3.5 text-left" onClick={() => setOpen(expanded ? null : p.slug)} aria-expanded={expanded}>
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-oat">
                    <Image src={p.image} alt="" fill sizes="56px" className="object-cover" style={{ objectPosition: p.imagePosition ?? "center" }} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.25rem] leading-tight">{p.name}</span>
                    <span className={`mt-0.5 block text-[0.92rem] ${s.daysLeft !== null && s.daysLeft <= 3 ? "text-clay-dark" : "text-ink/65"}`}>
                      {qty(Math.round(s.remaining / (p.unit === "db" ? 1 : 10)) * (p.unit === "db" ? 1 : 10), p.unit)} · {daysLabel(s.daysLeft)}
                    </span>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-ink/10">
                      <span className={`block h-full rounded-full ${tone}`} style={{ width: `${Math.max(3, s.level * 100)}%` }} />
                    </span>
                  </span>
                </button>
                {warn.length > 0 && (
                  <p className="mt-3 rounded-xl bg-clay/10 px-3 py-2 text-[0.88rem] text-clay-dark">Figyelem: {warn.join(", ")} – a családi allergénprofil szerint.</p>
                )}

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => ranOut(p.slug)}
                    className="rounded-full border border-ink/15 py-3 text-[0.95rem] active:bg-ink/5"
                  >
                    Elfogyott
                  </button>
                  <button
                    type="button"
                    disabled={inList(p.slug)}
                    onClick={() => toList(p.slug)}
                    className={`flex items-center justify-center gap-1.5 rounded-full py-3 text-[0.95rem] ${inList(p.slug) ? "bg-mist text-forest" : "bg-forest text-paper"}`}
                  >
                    {inList(p.slug) ? <Check width={15} height={15} /> : <Plus width={15} height={15} />}
                    {inList(p.slug) ? "Listán van" : "Listára"}
                  </button>
                </div>

                {expanded && (
                  <div className="mt-4 space-y-4 border-t border-ink/10 pt-4">
                    <div>
                      <p className="label">Mennyi van belőle most?</p>
                      <div className="flex flex-wrap gap-2">
                        {[
                          ["Tele", 1],
                          ["Fele", 0.5],
                          ["Az alja", 0.15],
                        ].map(([label, f]) => (
                          <button
                            key={label as string}
                            type="button"
                            className="chip"
                            onClick={() =>
                              update((d) => ({
                                ...d,
                                pantry: d.pantry.map((i) =>
                                  i.slug === p.slug ? { ...i, amount: Math.round(i.full * (f as number)), updatedAt: new Date().toISOString() } : i,
                                ),
                              }))
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="label">Nálatok milyen gyorsan fogy?</p>
                      <div className="flex flex-wrap gap-2" role="radiogroup">
                        {paces.map((x) => (
                          <button
                            key={x.v}
                            type="button"
                            role="radio"
                            aria-checked={s.item.pace === x.v}
                            className="chip"
                            onClick={() => update((d) => ({ ...d, pantry: d.pantry.map((i) => (i.slug === p.slug ? { ...i, pace: x.v } : i)) }))}
                          >
                            {x.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <button type="button" className="btn btn-ghost !py-3" onClick={() => fill(p.slug)}>
                        Most töltöttem fel
                      </button>
                      <button
                        type="button"
                        className="text-[0.9rem] text-ink/60 underline underline-offset-4"
                        onClick={() => update((d) => ({ ...d, pantry: d.pantry.filter((i) => i.slug !== p.slug) }))}
                      >
                        Törlés a kamrából
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Screen>
  );
}

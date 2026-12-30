"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { useCart } from "@/components/CartProvider";
import { Plus, Trash } from "@/components/Icons";
import { MONTHS_LONG, dateLabel, daysUntil, uid } from "@/lib/app";
import { bundlePrice, bundles } from "@/lib/bundles";
import { ft } from "@/lib/format";

export default function GiftCalendarPage() {
  const { ready, data, update } = useApp();
  const { addMany } = useCart();
  const [form, setForm] = useState({ name: "", month: "1", day: "1", budget: "6000" });
  const [note, setNote] = useState<Record<string, string>>({});
  const [added, setAdded] = useState<string | null>(null);

  if (!ready) return <div className="min-h-[60vh]" />;

  const gifts = bundles.filter((b) => b.kind === "ajandek").map((b) => ({ b, price: bundlePrice(b) }));
  const sorted = [...data.occasions].sort((a, b) => daysUntil(a.date) - daysUntil(b.date));
  const year = new Date().getFullYear();

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const date = `${form.month.padStart(2, "0")}-${form.day.padStart(2, "0")}`;
    update((d) => ({ ...d, occasions: [...d.occasions, { id: uid(), name: form.name.trim(), date, budget: Number(form.budget) || 0, given: [] }] }));
    setForm({ ...form, name: "" });
  };

  return (
    <Screen title="Ajándéknaptár" lead="Írd fel egyszer a névnapokat és alkalmakat – megnyitáskor mindig látod, mi közeleg, és mit adtál legutóbb." back>
      {sorted.length === 0 && <p className="py-4 text-center text-ink/65">Még nincs felírva alkalom.</p>}

      {sorted.map((o) => {
        const days = daysUntil(o.date);
        const soon = days <= 14;
        const fits = gifts.filter((g) => !o.budget || g.price <= o.budget).sort((a, b) => b.price - a.price);
        const pick = fits[0];
        return (
          <Card key={o.id} tone={soon ? "forest" : "plain"}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className={`text-[0.72rem] font-medium uppercase tracking-[0.14em] ${soon ? "text-sage" : "text-moss"}`}>
                  {days === 0 ? "Ma" : `${days} nap múlva`} · {dateLabel(o.date)}
                </p>
                <h2 className="mt-1.5 font-display text-[1.5rem] leading-tight">{o.name}</h2>
                {o.budget > 0 && <p className={`mt-0.5 text-[0.9rem] ${soon ? "text-paper/70" : "text-ink/65"}`}>keret: {ft(o.budget)}</p>}
              </div>
              <button
                type="button"
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${soon ? "text-paper/60" : "text-ink/45"}`}
                aria-label={`${o.name} törlése`}
                onClick={() => update((d) => ({ ...d, occasions: d.occasions.filter((x) => x.id !== o.id) }))}
              >
                <Trash width={16} height={16} />
              </button>
            </div>

            {o.given.length > 0 && (
              <p className={`mt-3 text-[0.9rem] ${soon ? "text-paper/75" : "text-ink/70"}`}>
                Korábban: {o.given.map((g) => `${g.year}: ${g.text}`).join(" · ")}
              </p>
            )}

            <div className={`mt-4 rounded-2xl p-4 ${soon ? "bg-paper/10" : "bg-oat/70"}`}>
              {pick ? (
                <>
                  <p className={`text-[0.86rem] ${soon ? "text-paper/70" : "text-ink/65"}`}>Ötlet a keretedhez</p>
                  <p className="mt-0.5 font-display text-[1.2rem]">
                    {pick.b.name} · {ft(pick.price)}
                  </p>
                  <p className={`mt-0.5 text-[0.88rem] ${soon ? "text-paper/70" : "text-ink/65"}`}>{pick.b.lead}</p>
                  <button
                    type="button"
                    className={`mt-3 w-full rounded-full py-3 text-[0.95rem] ${soon ? "bg-paper text-forest" : "bg-forest text-paper"}`}
                    onClick={() => {
                      addMany(pick.b.items, pick.b.name);
                      setAdded(o.id);
                    }}
                  >
                    {added === o.id ? "A kosárban van – a pénztárnál jelöld ajándéknak" : "Kosárba teszem"}
                  </button>
                </>
              ) : (
                <p className="text-[0.95rem]">Ebbe a keretbe kész csomag nem fér, de saját dobozt összeállíthatsz.</p>
              )}
              <Link href="/ajandekdoboz" className="mt-3 block text-center text-[0.9rem] underline underline-offset-4">
                Inkább saját dobozt állítok össze
              </Link>
            </div>

            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const text = (note[o.id] ?? "").trim();
                if (!text) return;
                update((d) => ({ ...d, occasions: d.occasions.map((x) => (x.id === o.id ? { ...x, given: [...x.given.filter((g) => g.year !== year), { year, text }] } : x)) }));
                setNote({ ...note, [o.id]: "" });
              }}
            >
              <label htmlFor={`given-${o.id}`} className="sr-only">
                Mit adtam idén
              </label>
              <input
                id={`given-${o.id}`}
                className={`field !rounded-full !py-2.5 ${soon ? "!bg-paper" : ""}`}
                placeholder="Mit adtam idén?"
                value={note[o.id] ?? ""}
                onChange={(e) => setNote({ ...note, [o.id]: e.target.value })}
                maxLength={60}
              />
              <button type="submit" className={`shrink-0 rounded-full px-4 text-[0.9rem] ${soon ? "bg-paper/15 text-paper" : "border border-ink/15"}`}>
                Felírom
              </button>
            </form>
          </Card>
        );
      })}

      <Card tone="oat">
        <h2 className="font-display text-[1.45rem]">Új alkalom</h2>
        <form onSubmit={add} className="mt-4 grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label htmlFor="occ-name" className="label">
              Kinek, milyen alkalom?
            </label>
            <input id="occ-name" className="field" placeholder="pl. Zsuzsa névnapja" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={40} />
          </div>
          <div>
            <label htmlFor="occ-month" className="label">
              Hónap
            </label>
            <select id="occ-month" className="field" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })}>
              {MONTHS_LONG.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="occ-day" className="label">
              Nap
            </label>
            <select id="occ-day" className="field" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
              {Array.from({ length: 31 }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}.
                </option>
              ))}
            </select>
          </div>
          <div className="col-span-2">
            <label htmlFor="occ-budget" className="label">
              Mennyit szánsz rá? (Ft)
            </label>
            <input id="occ-budget" className="field" inputMode="numeric" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary col-span-2">
            <Plus width={17} height={17} /> Felírom
          </button>
        </form>
      </Card>
    </Screen>
  );
}

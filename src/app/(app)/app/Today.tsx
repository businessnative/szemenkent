"use client";

import Link from "next/link";
import { useApp } from "@/components/app/AppData";
import { Card } from "@/components/app/AppShell";
import { ArrowRight, Check, Minus, Plus } from "@/components/Icons";
import { useLists } from "@/components/ListsProvider";
import { dateLabel, daysLabel, daysUntil, jarsFromOrders, pantryStatus, tastingOfMonth } from "@/lib/app";
import { ft, linePrice, qty } from "@/lib/format";
import { getProduct } from "@/lib/products";
import { shop } from "@/lib/site";

const greeting = () => {
  const h = new Date().getHours();
  return h < 10 ? "Jó reggelt!" : h < 18 ? "Szia!" : "Jó estét!";
};

export function Today() {
  const { ready, data, update, toList, inList, fill } = useApp();
  const { orders, ready: listsReady } = useLists();

  if (!ready || !listsReady) return <div className="min-h-[60vh]" />;

  const statuses = data.pantry.flatMap((i) => pantryStatus(i, data.people) ?? []);
  const low = statuses.filter((s) => s.daysLeft !== null && s.daysLeft <= 14).sort((a, b) => a.daysLeft! - b.daysLeft!);
  const listTotal = data.list.reduce((s, l) => {
    const p = getProduct(l.slug);
    return p ? s + linePrice(p, l.amount) : s;
  }, 0);
  const jars = jarsFromOrders(orders);
  const jarsOut = Math.max(0, jars.count - data.jarsReturned);
  const last = orders[0];
  const pickup = last && last.slot && Date.now() - new Date(last.date).getTime() < 8 * 86_400_000 ? last : null;
  const nextOccasion = [...data.occasions].sort((a, b) => daysUntil(a.date) - daysUntil(b.date))[0];
  const tasting = tastingOfMonth().flatMap((s) => getProduct(s) ?? []);
  const left = Math.max(0, shop.freeShippingFrom - listTotal);

  // ── Első indítás: nincs még kamra
  if (data.pantry.length === 0) {
    return (
      <div className="space-y-5">
        <h1 className="font-display text-[2.3rem] leading-[1.02] tracking-[-0.02em]">
          {greeting()} <span className="serif-italic text-clay">Kezdjük a kamráddal.</span>
        </h1>
        <p className="text-ink/75">
          Mondd meg, mi van otthon – innentől jelezzük, mi fogy ki, és egy koppintással összeáll a következő kosarad.
          Nem kell regisztrálnod: minden a telefonodon marad.
        </p>

        <Card tone="oat">
          <div className="flex items-center justify-between gap-4">
            <p>Hányan vagytok otthon?</p>
            <div className="inline-flex items-center rounded-full border border-ink/15 bg-paper">
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30"
                disabled={data.people <= 1}
                onClick={() => update((d) => ({ ...d, people: Math.max(1, d.people - 1) }))}
                aria-label="Kevesebb fő"
              >
                <Minus width={16} height={16} />
              </button>
              <span className="min-w-12 text-center font-medium tabular-nums">{data.people} fő</span>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30"
                disabled={data.people >= 8}
                onClick={() => update((d) => ({ ...d, people: Math.min(8, d.people + 1) }))}
                aria-label="Több fő"
              >
                <Plus width={16} height={16} />
              </button>
            </div>
          </div>
        </Card>

        {orders.length > 0 && (
          <button
            type="button"
            className="btn btn-primary w-full !py-4"
            onClick={() => {
              const seen = new Set<string>();
              for (const o of orders) for (const i of o.items) if (!seen.has(i.slug)) { seen.add(i.slug); fill(i.slug, i.amount); }
            }}
          >
            Betöltöm a korábbi rendeléseimből
          </button>
        )}
        <Link href="/app/kamra?uj=1" className={`btn w-full !py-4 ${orders.length ? "btn-ghost" : "btn-primary"}`}>
          Kiválasztom, mi van otthon <ArrowRight className="arrow" width={18} height={18} />
        </Link>
        <p className="text-center text-[0.9rem] text-ink/60">
          Most kezdenéd az egészet?{" "}
          <Link href="/elso-cserem" className="underline underline-offset-4">
            Négy kérdésből megmondjuk, mivel
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="font-display text-[2.1rem] leading-[1.05] tracking-[-0.02em]">{greeting()}</h1>

      {pickup && (
        <Card tone="forest">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-sage">Következő átvétel</p>
          <p className="mt-2 font-display text-[1.5rem] leading-tight">{pickup.slot}</p>
          <p className="mt-1 text-[0.92rem] text-paper/75">
            {pickup.shipping} · {pickup.number}
          </p>
          <Link href="/app/uvegek#pultkod" className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-[0.92rem] text-forest">
            Átvételi kártya <ArrowRight width={16} height={16} />
          </Link>
        </Card>
      )}

      <Card>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[1.5rem]">Fogyóban</h2>
          <Link href="/app/kamra" className="text-[0.9rem] text-ink/65 underline underline-offset-4">
            Teljes kamra
          </Link>
        </div>
        {low.length === 0 ? (
          <p className="mt-3 text-ink/70">A következő két hétben semmi nem fogy ki. Minden rendben.</p>
        ) : (
          <>
            <ul className="mt-3 divide-y divide-ink/10">
              {low.map((s) => {
                const listed = inList(s.product.slug);
                return (
                  <li key={s.product.slug} className="flex items-center gap-3 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-tight">{s.product.name}</span>
                      <span className={`mt-0.5 block text-[0.9rem] ${s.daysLeft! <= 3 ? "text-clay-dark" : "text-ink/65"}`}>
                        {daysLabel(s.daysLeft)}
                      </span>
                    </span>
                    <button
                      type="button"
                      disabled={listed}
                      onClick={() => toList(s.product.slug)}
                      className={`flex h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[0.9rem] ${
                        listed ? "bg-mist text-forest" : "bg-forest text-paper"
                      }`}
                    >
                      {listed ? <Check width={15} height={15} /> : <Plus width={15} height={15} />}
                      {listed ? "Listán" : "Listára"}
                    </button>
                  </li>
                );
              })}
            </ul>
            {low.some((s) => !inList(s.product.slug)) && (
              <button type="button" className="btn btn-ghost mt-3 w-full" onClick={() => low.forEach((s) => toList(s.product.slug))}>
                Mind a listára
              </button>
            )}
          </>
        )}
      </Card>

      <Card tone="oat">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[1.5rem]">Következő kosár</h2>
          <p className="font-display text-[1.4rem] tabular-nums">{ft(listTotal)}</p>
        </div>
        {data.list.length === 0 ? (
          <p className="mt-2 text-ink/70">Még üres. Ami elfogy, ide kerül.</p>
        ) : (
          <>
            <p className="mt-1 text-[0.92rem] text-ink/70">
              {data.list.length} tétel ·{" "}
              {left > 0 ? `még ${ft(left)} az ingyenes szállításig` : "a szállítás már ingyenes"}
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-clay" style={{ width: `${Math.min(100, (listTotal / shop.freeShippingFrom) * 100)}%` }} />
            </div>
          </>
        )}
        <Link href="/app/lista" className="btn btn-primary mt-4 w-full">
          Átnézem és megrendelem <ArrowRight className="arrow" width={18} height={18} />
        </Link>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/app/uvegek" className="rounded-[1.4rem] border border-ink/12 p-4">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-moss">Üvegek nálam</p>
          <p className="mt-2 font-display text-[2rem] leading-none tabular-nums">{jarsOut} db</p>
          <p className="mt-1.5 text-[0.86rem] text-ink/65">
            {jarsOut > 0 ? `${ft(Math.round((jars.deposit / Math.max(1, jars.count)) * jarsOut))} betét` : "nincs kint betét"}
          </p>
        </Link>
        <Link href="/app/ajandeknaptar" className="rounded-[1.4rem] border border-ink/12 p-4">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-moss">Következő alkalom</p>
          {nextOccasion ? (
            <>
              <p className="mt-2 font-display text-[1.3rem] leading-tight">{nextOccasion.name}</p>
              <p className="mt-1.5 text-[0.86rem] text-ink/65">
                {daysUntil(nextOccasion.date) === 0 ? "ma" : `${daysUntil(nextOccasion.date)} nap múlva`} · {dateLabel(nextOccasion.date)}
              </p>
            </>
          ) : (
            <p className="mt-2 text-[0.95rem] text-ink/70">Írd fel a névnapokat, és időben szólunk.</p>
          )}
        </Link>
      </div>

      <Card>
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-moss">E havi kóstoló · 50 g</p>
        <h2 className="mt-1.5 font-display text-[1.4rem] leading-tight">Három dolog, amit talán még nem próbáltál</h2>
        <ul className="mt-3 space-y-1.5 text-[0.95rem]">
          {tasting.map((p) => (
            <li key={p.slug} className="flex justify-between gap-4">
              <span>{p.name}</span>
              <span className="tabular-nums text-ink/65">
                {qty(50, p.unit)} · {ft(linePrice(p, 50))}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn btn-ghost mt-4 w-full"
          disabled={tasting.every((p) => inList(p.slug))}
          onClick={() => tasting.forEach((p) => toList(p.slug, 50))}
        >
          {tasting.every((p) => inList(p.slug)) ? "A listádon vannak" : `Hozzáadom a következő kosárhoz · ${ft(tasting.reduce((s, p) => s + linePrice(p, 50), 0))}`}
        </button>
      </Card>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { Qr, encodePayload } from "@/components/app/Qr";
import { Check, Minus, Plus, Trash } from "@/components/Icons";
import { useLists } from "@/components/ListsProvider";
import { STAMPS_FOR_REWARD, jarsFromOrders, uid } from "@/lib/app";
import { ft } from "@/lib/format";
import { getProduct, products } from "@/lib/products";
import { shop } from "@/lib/site";

export function Jars() {
  const { ready, data, update } = useApp();
  const { orders } = useLists();
  const [origin, setOrigin] = useState("");
  const [form, setForm] = useState({ name: "", capacity: "1000", tare: "", slug: "" });

  useEffect(() => setOrigin(window.location.origin), []);

  if (!ready) return <div className="min-h-[60vh]" />;

  const jars = jarsFromOrders(orders);
  const out = Math.max(0, jars.count - data.jarsReturned);
  const each = jars.count ? jars.deposit / jars.count : shop.jarDeposit;
  const last = orders[0];
  const payload = {
    o: last?.number ?? null,
    s: last?.slot ?? null,
    j: data.ownJars.map((j) => ({ n: j.name, t: j.tare, c: j.capacity, p: j.slug ?? "" })),
  };
  const code = `${origin}/pult#d=${encodePayload(payload)}`;

  const addJar = (e: React.FormEvent) => {
    e.preventDefault();
    const tare = Number(form.tare);
    if (!form.name.trim() || !Number.isFinite(tare) || tare <= 0) return;
    update((d) => ({
      ...d,
      ownJars: [...d.ownJars, { id: uid(), name: form.name.trim(), capacity: Number(form.capacity) || 1000, tare, slug: form.slug || undefined }],
    }));
    setForm({ name: "", capacity: "1000", tare: "", slug: "" });
  };

  return (
    <Screen title="Üvegeim" lead="A betétdíjas üvegek, amik nálad vannak – és a saját edényeid, amikbe a boltban töltünk.">
      <Card tone="forest">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-sage">Betétdíjas üveg nálam</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p className="font-display text-[3rem] leading-none tabular-nums">{out} db</p>
          <p className="pb-1 text-right text-paper/80">
            <span className="block font-display text-[1.5rem] leading-none tabular-nums text-honey">{ft(Math.round(out * each))}</span>
            <span className="text-[0.86rem]">betét jár vissza</span>
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-paper/15 pt-4">
          <span className="text-[0.95rem] text-paper/80">Visszaadtam</span>
          <div className="inline-flex items-center rounded-full border border-paper/25">
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30"
              disabled={data.jarsReturned <= 0}
              onClick={() => update((d) => ({ ...d, jarsReturned: Math.max(0, d.jarsReturned - 1) }))}
              aria-label="Eggyel kevesebb visszaadott üveg"
            >
              <Minus width={16} height={16} />
            </button>
            <span className="min-w-12 text-center font-medium tabular-nums">{data.jarsReturned} db</span>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30"
              disabled={out <= 0}
              onClick={() => update((d) => ({ ...d, jarsReturned: d.jarsReturned + 1 }))}
              aria-label="Eggyel több visszaadott üveg"
            >
              <Plus width={16} height={16} />
            </button>
          </div>
        </div>
        <p className="mt-4 text-[0.86rem] leading-relaxed text-paper/65">{shop.jarPolicy}</p>
      </Card>

      <Card>
        <h2 className="font-display text-[1.5rem]">Saját edényeim</h2>
        <p className="mt-1 text-[0.92rem] text-ink/65">
          Egyszer lemérjük az üres súlyukat a boltban, utána a pultnál elég megmutatnod a kódot.
        </p>
        {data.ownJars.length > 0 && (
          <ul className="mt-4 divide-y divide-ink/10">
            {data.ownJars.map((j) => (
              <li key={j.id} className="flex items-center justify-between gap-3 py-3">
                <span className="min-w-0">
                  <span className="block font-medium leading-tight">{j.name}</span>
                  <span className="mt-0.5 block text-[0.88rem] text-ink/65">
                    {j.capacity >= 1000 ? `${j.capacity / 1000} l` : `${j.capacity} ml`} · üresen {j.tare} g
                    {j.slug && getProduct(j.slug) ? ` · ${getProduct(j.slug)!.name}` : ""}
                  </span>
                </span>
                <button
                  type="button"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/45"
                  aria-label={`${j.name} törlése`}
                  onClick={() => update((d) => ({ ...d, ownJars: d.ownJars.filter((x) => x.id !== j.id) }))}
                >
                  <Trash width={16} height={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={addJar} className="mt-4 grid grid-cols-2 gap-3 border-t border-ink/10 pt-4">
          <div className="col-span-2">
            <label htmlFor="jar-name" className="label">
              Név
            </label>
            <input id="jar-name" className="field" placeholder="pl. Nagy csatos" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={24} />
          </div>
          <div>
            <label htmlFor="jar-cap" className="label">
              Űrtartalom (ml)
            </label>
            <input id="jar-cap" className="field" inputMode="numeric" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
          </div>
          <div>
            <label htmlFor="jar-tare" className="label">
              Üres súly (g)
            </label>
            <input id="jar-tare" className="field" inputMode="numeric" placeholder="pl. 340" value={form.tare} onChange={(e) => setForm({ ...form, tare: e.target.value })} />
          </div>
          <div className="col-span-2">
            <label htmlFor="jar-product" className="label">
              Mit tartasz benne? <span className="font-normal text-ink/60">(nem kötelező)</span>
            </label>
            <select id="jar-product" className="field" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })}>
              <option value="">–</option>
              {products
                .filter((p) => p.unit !== "db")
                .map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary col-span-2">
            <Plus width={17} height={17} /> Felveszem
          </button>
        </form>
        {data.ownJars.length > 0 && (
          <Link href="/app/cimkek" className="mt-4 block text-center text-[0.92rem] underline underline-offset-4">
            Egységes címkék nyomtatása az üvegeimhez
          </Link>
        )}
      </Card>

      <Card tone="oat">
        <div id="pultkod" className="scroll-mt-20">
          <h2 className="font-display text-[1.5rem]">Pultkód</h2>
          <p className="mt-1 text-[0.92rem] text-ink/70">
            Mutasd meg a pultnál: ebből látjuk az üvegeid üres súlyát{last ? " és a rendelésedet" : ""}. Net nélkül is működik.
          </p>
          {origin && <Qr value={code} className="mx-auto mt-4 h-56 w-56" />}
          {last && (
            <p className="mt-4 text-center text-[0.95rem]">
              <strong className="font-medium">{last.number}</strong>
              {last.slot ? ` · ${last.slot}` : ""}
            </p>
          )}
        </div>
      </Card>

      <Card>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[1.5rem]">Utántöltő-kártya</h2>
          <p className="text-[0.9rem] tabular-nums text-ink/65">
            {data.stamps % STAMPS_FOR_REWARD} / {STAMPS_FOR_REWARD}
          </p>
        </div>
        <p className="mt-1 text-[0.92rem] text-ink/65">
          Minden saját edénybe töltött bolti vásárlás egy pecsét. Tíz után egy töltés (legfeljebb 1 kg száraz áru) a mi ajándékunk.
        </p>
        <ul className="mt-4 grid grid-cols-5 gap-2.5">
          {Array.from({ length: STAMPS_FOR_REWARD }, (_, i) => {
            const got = i < data.stamps % STAMPS_FOR_REWARD || (data.stamps > 0 && data.stamps % STAMPS_FOR_REWARD === 0);
            return (
              <li
                key={i}
                className={`grid aspect-square place-items-center rounded-full border ${got ? "border-forest bg-forest text-paper" : "border-dashed border-ink/25 text-ink/30"}`}
              >
                {got ? <Check width={18} height={18} strokeWidth={2.2} /> : i + 1}
              </li>
            );
          })}
        </ul>
        {data.stamps > 0 && data.stamps % STAMPS_FOR_REWARD === 0 && (
          <p className="mt-4 rounded-2xl bg-honey/25 px-4 py-3 text-[0.95rem]">Megvan a tíz! A következő töltésed ajándék – szólj a pultnál.</p>
        )}
        <p className="mt-4 text-[0.86rem] text-ink/60">A pecsétet a pultnál kapod: fizetés után beolvasod a kasszánál mutatott kódot.</p>
      </Card>
    </Screen>
  );
}

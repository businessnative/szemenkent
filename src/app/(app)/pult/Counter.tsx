"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Qr, decodePayload } from "@/components/app/Qr";
import { Plus, Seed, Trash } from "@/components/Icons";
import { ft, linePrice, tierPercent, unitPriceLabel } from "@/lib/format";
import { getProduct, products } from "@/lib/products";

interface Payload {
  o: string | null;
  s: string | null;
  j: { n: string; t: number; c: number; p: string }[];
}

interface Row {
  id: number;
  name: string;
  tare: string;
  gross: string;
  slug: string;
}

const measured = products.filter((p) => p.unit !== "db");

/**
 * Bolti pult-nézet. A vásárló „Pultkód” QR-je ide hoz: betöltjük az üvegei
 * üres súlyát, az eladó beírja a mérleg állását, mi kiszámoljuk a nettót és az árat.
 * Minden a böngészőben történik – a kasszát nem helyettesíti, csak a fejszámolást.
 */
export function Counter() {
  const [payload, setPayload] = useState<Payload | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [origin, setOrigin] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
    const raw = new URLSearchParams(window.location.hash.slice(1)).get("d");
    const data = raw ? decodePayload<Payload>(raw) : null;
    if (data && Array.isArray(data.j)) {
      setPayload(data);
      setRows(data.j.slice(0, 20).map((j, i) => ({ id: i + 1, name: String(j.n).slice(0, 30), tare: String(Number(j.t) || 0), gross: "", slug: getProduct(j.p) ? j.p : "" })));
    } else {
      setRows([{ id: 1, name: "Edény", tare: "", gross: "", slug: "" }]);
    }
  }, []);

  const calc = useMemo(
    () =>
      rows.map((r) => {
        const p = getProduct(r.slug);
        const net = Math.max(0, Math.round(Number(r.gross) - Number(r.tare)));
        const valid = Boolean(p) && Number(r.gross) > 0 && net > 0;
        return { ...r, product: p, net, price: valid ? linePrice(p!, net) : 0, valid };
      }),
    [rows],
  );
  const total = calc.reduce((s, r) => s + r.price, 0);
  const filled = calc.filter((r) => r.valid).length;

  const set = (id: number, patch: Partial<Row>) => setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const finish = () => {
    const d = new Date();
    const day = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    setToken(`${day}-${Math.random().toString(36).slice(2, 9)}`);
  };

  return (
    <div className="min-h-dvh bg-paper">
      <header className="bg-forest text-paper">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <p className="flex items-center gap-2 font-display text-[1.3rem]">
            <Seed className="text-honey" style={{ ["--seed-line" as string]: "#2b382a" }} /> Pult
          </p>
          <Link href="/" className="text-[0.9rem] text-paper/75 underline underline-offset-4">
            szemenkent
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-8 lg:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="font-display text-[2.2rem] leading-tight">Mérés saját edénybe</h1>
          <p className="mt-2 max-w-xl text-ink/70">
            {payload
              ? `A vásárló kódjából ${payload.j.length} edény üres súlya betöltve${payload.o ? ` · rendelés: ${payload.o}${payload.s ? `, ${payload.s}` : ""}` : ""}.`
              : "Nincs beolvasott pultkód – kézzel is megadhatod az edény üres súlyát. A vásárló az alkalmazás Üvegek fülén találja a kódját."}
          </p>

          <ul className="mt-6 space-y-3">
            {calc.map((r) => (
              <li key={r.id} className="rounded-[1.25rem] border border-ink/12 p-4">
                <div className="grid gap-3 sm:grid-cols-[1.2fr_1.6fr_6.5rem_7rem_auto] sm:items-end">
                  <div>
                    <label htmlFor={`n-${r.id}`} className="label">
                      Edény
                    </label>
                    <input id={`n-${r.id}`} className="field" value={r.name} onChange={(e) => set(r.id, { name: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor={`p-${r.id}`} className="label">
                      Termék
                    </label>
                    <select id={`p-${r.id}`} className="field" value={r.slug} onChange={(e) => set(r.id, { slug: e.target.value })}>
                      <option value="">Válassz…</option>
                      {measured.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name} · {unitPriceLabel(p)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`t-${r.id}`} className="label">
                      Üres (g)
                    </label>
                    <input id={`t-${r.id}`} className="field tabular-nums" inputMode="numeric" value={r.tare} onChange={(e) => set(r.id, { tare: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor={`g-${r.id}`} className="label">
                      Mérleg (g)
                    </label>
                    <input id={`g-${r.id}`} className="field tabular-nums" inputMode="numeric" value={r.gross} onChange={(e) => set(r.id, { gross: e.target.value })} />
                  </div>
                  <button
                    type="button"
                    className="grid h-11 w-11 place-items-center rounded-full text-ink/45 hover:bg-ink/5"
                    aria-label="Sor törlése"
                    onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
                  >
                    <Trash width={17} height={17} />
                  </button>
                </div>
                <p className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-t border-ink/10 pt-3 text-[0.95rem]">
                  <span className="text-ink/70">
                    {r.valid ? (
                      <>
                        Nettó <strong className="font-medium text-ink">{r.net} {r.product!.unit}</strong>
                        {tierPercent(r.product!, r.net) > 0 && <span className="text-moss"> · −{tierPercent(r.product!, r.net)}% mennyiségi kedvezmény</span>}
                      </>
                    ) : (
                      "Válassz terméket, és írd be a mérleg állását."
                    )}
                  </span>
                  <span className="font-display text-[1.5rem] tabular-nums">{ft(r.price)}</span>
                </p>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-ghost mt-4"
            onClick={() => setRows((prev) => [...prev, { id: Math.max(0, ...prev.map((r) => r.id)) + 1, name: "Edény", tare: "", gross: "", slug: "" }])}
          >
            <Plus width={17} height={17} /> Új edény
          </button>
        </div>

        <aside>
          <div className="rounded-[1.5rem] bg-oat/80 p-6 lg:sticky lg:top-6">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-moss">Fizetendő</p>
            <p className="mt-2 font-display text-[2.8rem] leading-none tabular-nums">{ft(total)}</p>
            <p className="mt-2 text-[0.92rem] text-ink/70">{filled} edény kimérve · betét nélkül, saját edénybe</p>

            {!token ? (
              <button type="button" className="btn btn-primary mt-6 w-full" disabled={filled === 0} onClick={finish}>
                Kész – pecsét a vásárlónak
              </button>
            ) : (
              <div className="mt-6 border-t border-ink/10 pt-5 text-center">
                <p className="font-medium">A vásárló olvassa be a telefonjával:</p>
                <Qr value={`${origin}/app/pecset#t=${token}`} className="mx-auto mt-3 h-48 w-48" />
                <p className="mt-3 text-[0.86rem] text-ink/65">Ma érvényes, egyszer használható. Tíz pecsét után egy töltés ajándék.</p>
                <button
                  type="button"
                  className="mt-4 text-[0.92rem] underline underline-offset-4"
                  onClick={() => {
                    setToken("");
                    setRows((prev) => prev.map((r) => ({ ...r, gross: "" })));
                  }}
                >
                  Következő vásárló
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

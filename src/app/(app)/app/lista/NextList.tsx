"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { ProductPicker } from "@/components/app/ProductPicker";
import { useCart } from "@/components/CartProvider";
import { ArrowRight, Plus, Trash } from "@/components/Icons";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ft, linePrice, qty, tierPercent } from "@/lib/format";
import { getProduct } from "@/lib/products";
import { shop } from "@/lib/site";

export function NextList() {
  const router = useRouter();
  const { ready, data, update, toList, removeFromList } = useApp();
  const { addMany } = useCart();
  const [adding, setAdding] = useState(false);
  const [split, setSplit] = useState(false);
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);

  if (!ready) return <div className="min-h-[60vh]" />;

  const lines = data.list.flatMap((l) => {
    const p = getProduct(l.slug);
    return p ? [{ ...l, product: p, price: linePrice(p, l.amount) }] : [];
  });
  const total = lines.reduce((s, l) => s + l.price, 0);
  const left = Math.max(0, shop.freeShippingFrom - total);
  const allergenHits = lines.filter((l) => l.product.contains?.some((a) => data.allergens.includes(a)));

  // Lakáskassza: a névhez rendelt tételek az illetőé, a közösek egyenlően oszlanak.
  const mates = data.flatmates;
  const shared = lines.filter((l) => !l.who || !mates.includes(l.who)).reduce((s, l) => s + l.price, 0);
  const perMate = mates.map((m) => ({
    name: m,
    sum: Math.round(lines.filter((l) => l.who === m).reduce((s, l) => s + l.price, 0) + (mates.length ? shared / mates.length : 0)),
  }));

  const asText = () => {
    const rows = lines.map((l) => `• ${l.product.name} – ${qty(l.amount, l.product.unit)} (${ft(l.price)})${split && l.who ? ` · ${l.who}` : ""}`);
    const tail = split && mates.length ? ["", ...perMate.map((m) => `${m.name}: ${ft(m.sum)}`)] : [];
    return ["Szemenként – következő rendelés", ...rows, "", `Összesen: ${ft(total)}`, ...tail].join("\n");
  };

  const share = async () => {
    const text = asText();
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* megszakított megosztás */
    }
  };

  const reminder = () => {
    // Naptárbejegyzés (ICS) holnaputánra, este 8-ra: push-értesítés helyett.
    const d = new Date(Date.now() + 2 * 86_400_000);
    const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Szemenkent//Kamram//HU", "BEGIN:VEVENT", `UID:${Date.now()}@szemenkent`, `DTSTART:${stamp}T200000`, `DTEND:${stamp}T201500`, "SUMMARY:Szemenként rendelés leadása", `DESCRIPTION:${lines.length} tétel vár a listádon – ${window.location.origin}/app/lista`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "szemenkent-rendeles.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const order = () => {
    addMany(lines.map(({ slug, amount, packaging }) => ({ slug, amount, packaging })), "A következő kosarad");
    update((d) => ({ ...d, list: [] }));
    router.push("/penztar");
  };

  return (
    <Screen title="Következő kosár" lead="Ide gyűlik, ami elfogyott. Ha összeállt, egy koppintással megrendelheted.">
      <button type="button" className="btn btn-ghost w-full" onClick={() => setAdding((v) => !v)}>
        <Plus width={17} height={17} /> {adding ? "Kész" : "Hozzáadok valamit"}
      </button>
      {adding && (
        <Card tone="oat">
          <ProductPicker exclude={data.list.map((l) => l.slug)} onPick={(p) => toList(p.slug)} action="Listára" />
        </Card>
      )}

      {lines.length === 0 ? (
        <p className="py-10 text-center text-ink/65">A listád üres. A Kamrában az „Elfogyott” gomb ide írja fel a tételt.</p>
      ) : (
        <>
          <ul className="divide-y divide-ink/10 rounded-[1.4rem] border border-ink/12">
            {lines.map((l) => (
              <li key={l.slug} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-[1.2rem] leading-tight">{l.product.name}</p>
                    <p className="mt-0.5 text-[0.88rem] tabular-nums text-ink/65">
                      {ft(l.price)}
                      {tierPercent(l.product, l.amount) > 0 && <span className="text-moss"> · −{tierPercent(l.product, l.amount)}%</span>}
                    </p>
                  </div>
                  <button type="button" onClick={() => removeFromList(l.slug)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/45" aria-label={`${l.product.name} törlése a listáról`}>
                    <Trash width={16} height={16} />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <QuantityStepper
                    product={l.product}
                    value={l.amount}
                    size="sm"
                    onChange={(v) => update((d) => ({ ...d, list: d.list.map((x) => (x.slug === l.slug ? { ...x, amount: Math.max(l.product.min, v) } : x)) }))}
                  />
                  {split && mates.length > 0 && (
                    <select
                      aria-label={`${l.product.name} – kié`}
                      value={l.who ?? ""}
                      onChange={(e) => update((d) => ({ ...d, list: d.list.map((x) => (x.slug === l.slug ? { ...x, who: e.target.value || undefined } : x)) }))}
                      className="field !w-auto !rounded-full !py-2 !text-[0.9rem]"
                    >
                      <option value="">Közös</option>
                      {mates.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {allergenHits.length > 0 && (
            <p className="rounded-2xl bg-clay/10 px-4 py-3 text-[0.92rem] text-clay-dark">
              A családi allergénprofil szerint figyelj: {allergenHits.map((l) => l.product.name).join(", ")}.
            </p>
          )}

          <Card tone="oat">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-medium">Összesen</p>
              <p className="font-display text-[1.9rem] tabular-nums">{ft(total)}</p>
            </div>
            <p className="mt-1 text-[0.92rem] text-ink/70">
              {left > 0 ? `Még ${ft(left)}, és ingyen szállítjuk. Bolti átvétellel mindig ingyenes.` : "A szállítás már ingyenes."}
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-clay" style={{ width: `${Math.min(100, (total / shop.freeShippingFrom) * 100)}%` }} />
            </div>
            <button type="button" className="btn btn-primary mt-5 w-full !py-4" onClick={order}>
              Megrendelem <ArrowRight className="arrow" width={18} height={18} />
            </button>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className="rounded-full border border-ink/15 py-3 text-[0.92rem]" onClick={share}>
                {copied ? "Kimásolva" : "Elküldöm valakinek"}
              </button>
              <button type="button" className="rounded-full border border-ink/15 py-3 text-[0.92rem]" onClick={reminder}>
                Naptárba teszem
              </button>
            </div>
          </Card>

          <Card>
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span>
                <span className="block font-display text-[1.3rem]">Lakáskassza</span>
                <span className="mt-0.5 block text-[0.9rem] text-ink/65">Névre bontja a közös rendelést</span>
              </span>
              <input type="checkbox" checked={split} onChange={(e) => setSplit(e.target.checked)} className="h-5 w-5 accent-forest" />
            </label>
            {split && (
              <div className="mt-4 border-t border-ink/10 pt-4">
                <form
                  className="flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const n = name.trim();
                    if (n && !mates.includes(n)) update((d) => ({ ...d, flatmates: [...d.flatmates, n] }));
                    setName("");
                  }}
                >
                  <label htmlFor="mate" className="sr-only">
                    Lakótárs neve
                  </label>
                  <input id="mate" className="field !rounded-full !py-2.5" value={name} onChange={(e) => setName(e.target.value)} placeholder="Név (pl. Lili)" maxLength={20} />
                  <button type="submit" className="btn btn-primary shrink-0 !px-5">
                    Hozzáad
                  </button>
                </form>
                {mates.length > 0 && (
                  <>
                    <ul className="mt-4 space-y-2">
                      {perMate.map((m) => (
                        <li key={m.name} className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2">
                            {m.name}
                            <button
                              type="button"
                              className="text-ink/45"
                              aria-label={`${m.name} törlése`}
                              onClick={() => update((d) => ({ ...d, flatmates: d.flatmates.filter((x) => x !== m.name) }))}
                            >
                              ×
                            </button>
                          </span>
                          <span className="font-medium tabular-nums">{ft(m.sum)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[0.88rem] text-ink/65">
                      A tételeknél választhatod ki, kié; a „közös” tételek egyenlően oszlanak. Az „Elküldöm valakinek” gomb a
                      bontást is beleírja az üzenetbe.
                    </p>
                  </>
                )}
              </div>
            )}
          </Card>
        </>
      )}
    </Screen>
  );
}

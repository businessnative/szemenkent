"use client";

import { useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { useCart } from "@/components/CartProvider";
import { FavouriteButton } from "@/components/FavouriteButton";
import { ArrowRight, Check } from "@/components/Icons";
import { JarGauge } from "@/components/JarGauge";
import { QuantityStepper } from "@/components/QuantityStepper";
import { flyToCart } from "@/lib/fly";
import { ft, linePrice, qty, tierPercent } from "@/lib/format";
import { containers, getProduct, packagingLabels, packagingOptions, type Packaging } from "@/lib/products";
import { shop } from "@/lib/site";

export function PurchasePanel({ slug }: { slug: string }) {
  const product = getProduct(slug)!;
  const options = packagingOptions(product);
  const { add } = useCart();

  const [amount, setAmount] = useState(product.defaultQty);
  const [packaging, setPackaging] = useState<Packaging>(options[0]);
  const [added, setAdded] = useState(false);

  const measured = product.unit !== "db";
  const price = linePrice(product, amount);
  const box = containers(product, amount, packaging);
  const deposit = box.count * box.each;
  const tier = tierPercent(product, amount);
  const nextTier = [...shop.tiers].reverse().find((t) => amount < t.from && t.from <= product.max);
  const perJar = product.perJar ?? 1000;
  const portions = product.portion ? Math.floor(amount / product.portion.amount) : 0;

  const submit = () => {
    add(product.slug, amount, packaging);
    flyToCart(document.getElementById("termek-kep"));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const detail = (o: Packaging) => {
    if (o === "uveg") {
      const c = containers(product, amount, "uveg");
      return `${c.count} db ${c.label} · +${ft(c.count * c.each)} betét, visszajár`;
    }
    if (o === "papir" && amount >= 3000) return "Erős, visszaváltható papírzsákban – 3 kg-tól így küldjük";
    return packagingLabels[o].detail;
  };

  return (
    <div className="rounded-[1.75rem] border border-ink/10 bg-white/40 p-6 sm:p-7">
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0 flex-1">
          <p className="label">{measured ? "Mennyit kérsz?" : "Mennyiség"}</p>
          {product.presets && (
            <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Gyakori mennyiségek">
              {product.presets.map((p) => (
                <button key={p} type="button" className="chip" aria-pressed={amount === p} onClick={() => setAmount(p)}>
                  {qty(p, product.unit)}
                </button>
              ))}
            </div>
          )}
          <QuantityStepper product={product} value={amount} onChange={(v) => setAmount(Math.max(product.min, v))} />
          {measured && (
            <p className="mt-2.5 text-[0.82rem] text-ink/65">
              {qty(product.min, product.unit)}-tól kérheted, a számra koppintva be is írhatod.
              {portions > 0 && (
                <>
                  {" "}
                  <strong className="font-medium text-ink">
                    Ez kb. {portions} {product.portion!.label}.
                  </strong>
                </>
              )}
            </p>
          )}
        </div>
        {measured && (
          <JarGauge
            amount={(amount / perJar) * 1000}
            liquid={product.unit === "ml"}
            className="hidden shrink-0 sm:flex"
          />
        )}
      </div>

      {options.length > 1 && (
        <fieldset className="mt-7">
          <legend className="label">Miben adjuk?</legend>
          <div className="grid gap-2.5">
            {options.map((o) => {
              const checked = packaging === o;
              return (
                <label
                  key={o}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    checked ? "border-forest bg-mist/60" : "border-ink/12 hover:border-ink/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="packaging"
                    value={o}
                    checked={checked}
                    onChange={() => setPackaging(o)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
                      checked ? "border-forest bg-forest text-paper" : "border-ink/30"
                    }`}
                  >
                    {checked && <Check width={12} height={12} strokeWidth={2.5} />}
                  </span>
                  <span>
                    <span className="block text-[0.95rem] font-medium leading-tight">{packagingLabels[o].name}</span>
                    <span className="mt-1 block text-[0.82rem] text-ink/65">{detail(o)}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {packaging === "uveg" && <p className="mt-3 text-[0.82rem] leading-relaxed text-ink/65">{shop.jarPolicy}</p>}
        </fieldset>
      )}

      <div className="mt-7 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite">
          <p className="font-display text-[2.1rem] leading-none tabular-nums">
            <AnimatedNumber value={price} format={ft} />
          </p>
          <p className="mt-1.5 text-[0.82rem] text-ink/65">
            {qty(amount, product.unit)}
            {tier > 0 && <span className="text-moss"> · −{tier}% mennyiségi kedvezmény</span>}
            {deposit > 0 && <> · + {ft(deposit)} betét</>}
          </p>
          {measured && tier === 0 && nextTier && (
            <p className="mt-1 text-[0.82rem] text-ink/65">
              {qty(nextTier.from, product.unit)}-tól {nextTier.percent}%-kal olcsóbb az egységár.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={submit}
          className={`btn !px-8 !py-[1.15rem] ${added ? "btn-clay" : "btn-primary"}`}
        >
          {added ? (
            <>
              <Check width={18} height={18} /> A kosárban van
            </>
          ) : (
            <>
              Kosárba teszem <ArrowRight className="arrow" width={18} height={18} />
            </>
          )}
        </button>
      </div>

      <FavouriteButton
        slug={product.slug}
        name={product.name}
        amount={amount}
        packaging={packaging}
        withLabel
        className="mt-5"
      />
    </div>
  );
}

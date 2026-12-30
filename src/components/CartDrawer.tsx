"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { packagingLabels } from "@/lib/products";
import { ft, tierPercent } from "@/lib/format";
import { shop } from "@/lib/site";
import { useCart, type CartLine } from "./CartProvider";
import { ArrowRight, Close, Trash } from "./Icons";
import { QuantityStepper } from "./QuantityStepper";

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const left = Math.max(0, shop.freeShippingFrom - subtotal);
  const pct = Math.min(100, (subtotal / shop.freeShippingFrom) * 100);
  const reached = left === 0;
  const was = useRef(reached);
  const [burst, setBurst] = useState(0);

  // Csak az átlépés pillanatában ünneplünk, nem minden megjelenéskor.
  useEffect(() => {
    if (reached && !was.current) setBurst((n) => n + 1);
    was.current = reached;
  }, [reached]);

  return (
    <div>
      <p className="text-sm">
        {reached ? (
          <>
            <strong className="font-medium">Megvan!</strong> A szállítás a mi ajándékunk.
          </>
        ) : (
          <>
            Még <strong className="font-medium">{ft(left)}</strong>, és ingyen szállítjuk.
          </>
        )}
      </p>
      <div className="relative mt-2.5">
        <div className="h-1 overflow-hidden rounded-full bg-ink/10">
          <div
            className={`h-full rounded-full transition-[width,background-color] duration-700 ease-out-expo ${
              reached ? "bg-moss" : "bg-clay"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        {burst > 0 && (
          <span key={burst} className="seed-burst pointer-events-none absolute inset-0" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (-150 + i * 11) * (Math.PI / 180);
              const dist = 34 + (i % 4) * 12;
              return (
                <span
                  key={i}
                  style={{
                    ["--i" as string]: i,
                    ["--x" as string]: `${Math.cos(angle) * dist}px`,
                    ["--y" as string]: `${Math.sin(angle) * dist - 8}px`,
                    ["--r" as string]: `${i * 47}deg`,
                  }}
                />
              );
            })}
          </span>
        )}
      </div>
    </div>
  );
}

export function CartLineRow({ line, compact = false }: { line: CartLine; compact?: boolean }) {
  const { setAmount, remove, close } = useCart();
  const { product } = line;
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/webshop/${product.slug}`}
        onClick={close}
        className={`relative shrink-0 overflow-hidden rounded-2xl bg-oat ${compact ? "h-24 w-[4.75rem]" : "h-24 w-[4.75rem] sm:h-32 sm:w-[6.25rem]"}`}
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="100px"
          className="object-cover"
          style={{ objectPosition: product.imagePosition ?? "center" }}
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/webshop/${product.slug}`}
              onClick={close}
              className="font-display text-[1.15rem] leading-tight hover:text-clay"
            >
              {product.name}
            </Link>
            <p className="mt-1 text-xs leading-relaxed text-ink/65">
              {product.unit !== "db" && (
                <>
                  {ft(Math.round((line.price / line.amount) * 1000))} / {product.unit === "g" ? "kg" : "l"}
                  {tierPercent(product, line.amount) > 0 && (
                    <span className="text-moss"> · −{tierPercent(product, line.amount)}% mennyiségi kedvezmény</span>
                  )}
                  <br />
                </>
              )}
              {line.packaging !== "nincs" && <>{packagingLabels[line.packaging].name}</>}
              {line.jars > 0 && (
                <>
                  {" "}
                  · {line.jars} db {line.containerLabel}, betét {ft(line.deposit)}
                </>
              )}
              {line.packaging === "nincs" && <>{ft(product.price)} / db</>}
            </p>
          </div>
          <button
            type="button"
            onClick={() => remove(line.key)}
            className="-mr-1.5 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/45 transition-colors hover:bg-ink/5 hover:text-clay"
            aria-label={`${product.name} törlése a kosárból`}
          >
            <Trash width={16} height={16} />
          </button>
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2 pt-3">
          <QuantityStepper
            product={product}
            value={line.amount}
            onChange={(v) => setAmount(line.key, v)}
            size="sm"
            allowRemove
          />
          <p className="font-medium tabular-nums">{ft(line.price)}</p>
        </div>
      </div>
    </li>
  );
}

export function CartDrawer() {
  const { isOpen, close, lines, subtotal, deposit, ready } = useCart();
  const pathname = usePathname();

  useEffect(() => close(), [pathname, close]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={close}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Kosár"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col bg-paper transition-transform duration-700 ease-out-expo ${
          isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 pb-4 pt-6 sm:px-8">
          <h2 className="text-3xl">
            Kosár{" "}
            {ready && lines.length > 0 && (
              <span className="align-top font-sans text-sm text-ink/60">({lines.length})</span>
            )}
          </h2>
          <button
            type="button"
            onClick={close}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink"
            aria-label="Kosár bezárása"
          >
            <Close />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display text-4xl">
              Még <em>üres.</em>
            </p>
            <p className="mt-4 max-w-xs text-ink/65">
              Töltsd meg azzal, ami a kamrából hiányzik – mi csomagolás nélkül visszük.
            </p>
            <Link href="/webshop" onClick={close} className="btn btn-primary mt-8">
              Irány a webshop <ArrowRight className="arrow" width={18} height={18} />
            </Link>
          </div>
        ) : (
          <>
            <div className="px-6 sm:px-8">
              <div className="rounded-2xl bg-oat/70 p-4">
                <FreeShippingBar subtotal={subtotal} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto overscroll-contain px-6 sm:px-8">
              {lines.map((line) => (
                <CartLineRow key={line.key} line={line} compact />
              ))}
            </ul>
            <div className="border-t border-ink/10 px-6 pb-6 pt-5 sm:px-8">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink/65">Részösszeg</dt>
                  <dd className="tabular-nums">{ft(subtotal)}</dd>
                </div>
                {deposit > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-ink/65">Üvegbetét (visszajár)</dt>
                    <dd className="tabular-nums">{ft(deposit)}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-2">
                  <dt className="font-medium">Összesen</dt>
                  <dd className="font-display text-2xl tabular-nums">{ft(subtotal + deposit)}</dd>
                </div>
              </dl>
              <p className="mt-1 text-xs text-ink/60">A szállítási díjat a pénztárnál számoljuk.</p>
              <Link href="/penztar" onClick={close} className="btn btn-primary mt-5 w-full !py-4">
                Tovább a pénztárhoz <ArrowRight className="arrow" width={18} height={18} />
              </Link>
              <Link
                href="/kosar"
                onClick={close}
                className="mt-3 block text-center text-sm text-ink/65 hover:text-ink"
              >
                <span className="link">Kosár megtekintése</span>
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

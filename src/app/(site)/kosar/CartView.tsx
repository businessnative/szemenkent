"use client";

import Link from "next/link";
import { CartLineRow, FreeShippingBar } from "@/components/CartDrawer";
import { useCart } from "@/components/CartProvider";
import { ArrowRight, Box, Jar, Leaf } from "@/components/Icons";
import { QuickLists } from "@/components/QuickLists";
import { ft } from "@/lib/format";
import { shop } from "@/lib/site";

export function CartView() {
  const { lines, subtotal, deposit, ready } = useCart();

  if (!ready) return <div className="wrap min-h-[40vh]" />;

  if (lines.length === 0) {
    return (
      <section className="wrap pb-32 text-center md:pb-44">
        <p className="mx-auto max-w-md text-[1.1rem] text-ink/70">
          Még nincs benne semmi. Nézz szét a polcokon – a kimért termékeknél te mondod meg, mennyit kérsz.
        </p>
        <Link href="/webshop" className="btn btn-primary mt-9">
          Irány a webshop <ArrowRight className="arrow" width={18} height={18} />
        </Link>
        <QuickLists className="mx-auto mt-14 max-w-4xl text-left" />
      </section>
    );
  }

  return (
    <section className="wrap grid gap-x-16 gap-y-12 pb-24 md:pb-36 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ul className="divide-y divide-ink/10 border-y rule">
          {lines.map((line) => (
            <CartLineRow key={line.key} line={line} />
          ))}
        </ul>
        <Link href="/webshop" className="link mt-8 inline-block text-[0.95rem]">
          Folytatom a vásárlást
        </Link>
      </div>

      <aside className="lg:col-span-5 xl:col-span-4 xl:col-start-9">
        <div className="rounded-[1.75rem] bg-oat/70 p-7 lg:sticky lg:top-28">
          <h2 className="text-3xl">Összesítő</h2>
          <div className="mt-6">
            <FreeShippingBar subtotal={subtotal} />
          </div>
          <dl className="mt-7 space-y-2.5 border-t rule pt-6 text-[0.95rem]">
            <div className="flex justify-between">
              <dt className="text-ink/70">Részösszeg</dt>
              <dd className="tabular-nums">{ft(subtotal)}</dd>
            </div>
            {deposit > 0 && (
              <div className="flex justify-between">
                <dt className="text-ink/70">Üvegbetét (visszajár)</dt>
                <dd className="tabular-nums">{ft(deposit)}</dd>
              </div>
            )}
            <div>
              <dt className="text-ink/70">Szállítás – a pénztárnál választasz</dt>
              <dd className="mt-2">
                <ul className="space-y-1 text-[0.88rem]">
                  {shop.shippingMethods.map((m) => (
                    <li key={m.id} className="flex justify-between gap-4">
                      <span className="text-ink/70">{m.name}</span>
                      <span className="shrink-0 tabular-nums">
                        {m.price === 0 || subtotal >= shop.freeShippingFrom ? "ingyenes" : ft(m.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t rule pt-4">
              <dt className="font-medium leading-tight">
                Összesen <span className="block text-[0.82rem] font-normal text-ink/65">szállítás nélkül</span>
              </dt>
              <dd className="shrink-0 whitespace-nowrap font-display text-[2rem] tabular-nums">{ft(subtotal + deposit)}</dd>
            </div>
          </dl>
          <Link href="/penztar" className="btn btn-primary mt-7 w-full !py-[1.15rem]">
            Tovább a pénztárhoz <ArrowRight className="arrow" width={18} height={18} />
          </Link>
          <ul className="mt-7 space-y-3 text-sm text-ink/70">
            <li className="flex gap-3">
              <Box className="shrink-0 text-moss" width={18} height={18} /> Újrahasznált dobozban, műanyag nélkül
            </li>
            <li className="flex gap-3">
              <Jar className="shrink-0 text-moss" width={18} height={18} /> Az üvegbetétet visszaadjuk
            </li>
            <li className="flex gap-3">
              <Leaf className="shrink-0 text-moss" width={18} height={18} /> Utánvét felár nélkül, sérülés esetén csere
            </li>
          </ul>
        </div>
      </aside>
    </section>
  );
}

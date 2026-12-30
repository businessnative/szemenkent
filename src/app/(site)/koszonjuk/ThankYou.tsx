"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Seed } from "@/components/Icons";
import { ft } from "@/lib/format";
import { site } from "@/lib/site";

interface Order {
  number: string;
  name?: string;
  email: string;
  shipping: string;
  slot?: string | null;
  payment: string;
  gift?: boolean;
  total: number;
  deposit: number;
  depositCredit?: number;
  shippingPrice?: number;
  lines: { name: string; amount: string; price: number }[];
}

export function ThankYou() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("szemenkent-rendeles");
      if (raw) setOrder(JSON.parse(raw) as Order);
    } catch {
      /* általános köszönő szöveget mutatunk */
    }
  }, []);

  return (
    <section className="wrap pb-24 pt-14 md:pb-36 md:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <Seed className="mx-auto h-10 w-10 text-clay" />
        <h1 className="display mt-8 text-[clamp(3rem,8vw,6.5rem)]">
          Köszönjük{order?.name ? `, ${order.name}` : ""}! <em className="text-clay">Már mérjük.</em>
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-[1.1rem] text-ink/75">
          {order ? (
            <>
              A rendelésed <strong className="font-medium text-ink">{order.number}</strong> számon megérkezett
              hozzánk.{" "}
              {site.demo
                ? "Ez egy bemutató webshop, ezért fizetned nem kell, és csomag sem indul – de a folyamat pontosan így működne."
                : `A visszaigazolást a(z) ${order.email} címre küldjük.`}
            </>
          ) : (
            <>A rendelésed megérkezett hozzánk. Amint összekészítettük a csomagod, szólunk.</>
          )}
        </p>
      </div>

      {order && (
        <div className="mx-auto mt-14 max-w-xl rounded-[1.75rem] bg-oat/70 p-7 md:p-9">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl">Rendelés</h2>
            <p className="text-sm tabular-nums text-ink/70">{order.number}</p>
          </div>
          <ul className="mt-5 divide-y divide-ink/10 border-y rule text-[0.95rem]">
            {order.lines.map((l, i) => (
              <li key={i} className="flex justify-between gap-4 py-3">
                <span>
                  {l.name} <span className="text-ink/65">· {l.amount}</span>
                </span>
                <span className="shrink-0 tabular-nums">{ft(l.price)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 text-[0.95rem]">
            <div className="flex justify-between gap-4">
              <dt className="text-ink/70">Átvétel</dt>
              <dd className="text-right">
                {order.shipping}
                {order.slot && <span className="block text-ink/70">{order.slot}</span>}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/70">Fizetés</dt>
              <dd className="text-right">{order.payment}</dd>
            </div>
            {order.gift && (
              <div className="flex justify-between gap-4">
                <dt className="text-ink/70">Ajándék</dt>
                <dd className="text-right">Ajándékcsomagolással, kártyával</dd>
              </div>
            )}
            {Boolean(order.depositCredit) && (
              <div className="flex justify-between gap-4 text-moss">
                <dt>Visszaadott üvegek</dt>
                <dd className="tabular-nums">−{ft(order.depositCredit!)}</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-4 border-t rule pt-4">
              <dt className="font-medium">Összesen</dt>
              <dd className="font-display text-[1.9rem] tabular-nums">{ft(order.total)}</dd>
            </div>
          </dl>
          {order.deposit > 0 && (
            <p className="mt-4 text-[0.9rem] text-ink/70">
              Ebből {ft(order.deposit)} üvegbetét – visszakapod, amikor visszaadod az üvegeket.
            </p>
          )}
          <p className="mt-4 text-[0.9rem] text-ink/70">
            Ezt a kosarat elmentettük ezen az eszközön: legközelebb a webshop tetején egy koppintással újrarendelheted.
          </p>
        </div>
      )}

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <Link href="/webshop" className="btn btn-primary">
          Vissza a webshopba <ArrowRight className="arrow" width={18} height={18} />
        </Link>
        <Link href="/app" className="btn btn-ghost">
          Betöltöm a kamrámba
        </Link>
      </div>
    </section>
  );
}

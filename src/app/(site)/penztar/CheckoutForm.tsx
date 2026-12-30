"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { useCart } from "@/components/CartProvider";
import { GIFT_PREFS_KEY, GiftCardPreview, giftWraps, type GiftPrefs } from "@/components/GiftCardPreview";
import { ArrowRight, Bike, Check, Gift, Jar, Minus, Plus } from "@/components/Icons";
import { useLists } from "@/components/ListsProvider";
import { ft, qty } from "@/lib/format";
import { MAX_RETURNED_JARS, priceOrder, validateOrder } from "@/lib/order";
import { packagingLabels } from "@/lib/products";
import { shop, site } from "@/lib/site";

type ShippingId = (typeof shop.shippingMethods)[number]["id"];
type PaymentId = (typeof shop.paymentMethods)[number]["id"];

export const ORDER_STORAGE_KEY = "szemenkent-rendeles";

const DAYS = ["vasárnap", "hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat"];
const MONTHS = ["jan.", "febr.", "márc.", "ápr.", "máj.", "jún.", "júl.", "aug.", "szept.", "okt.", "nov.", "dec."];

interface Day {
  value: string;
  label: string;
  saturday: boolean;
}

/** A következő öt nyitvatartási nap, holnaptól (vasárnap zárva). */
function upcomingDays(): Day[] {
  const out: Day[] = [];
  const d = new Date();
  for (let i = 1; out.length < 5 && i < 12; i++) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    if (day.getDay() === 0) continue;
    const name = i === 1 ? "holnap" : DAYS[day.getDay()];
    out.push({
      value: `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`,
      label: `${name}, ${MONTHS[day.getMonth()]} ${day.getDate()}.`,
      saturday: day.getDay() === 6,
    });
  }
  return out;
}

function Radio({ checked }: { checked: boolean }) {
  return (
    <span
      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
        checked ? "border-forest bg-forest text-paper" : "border-ink/30"
      }`}
    >
      {checked && <Check width={12} height={12} strokeWidth={2.5} />}
    </span>
  );
}

export function CheckoutForm() {
  const router = useRouter();
  const { lines, ready, clear } = useCart();
  const { rememberOrder } = useLists();

  const [shipping, setShipping] = useState<ShippingId>("bolt");
  const [payment, setPayment] = useState<PaymentId>("kartya");
  const [days, setDays] = useState<Day[]>([]);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [gift, setGift] = useState(false);
  const [giftTo, setGiftTo] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [giftWrap, setGiftWrap] = useState<string>(giftWraps[0].id);
  const [company, setCompany] = useState(false);
  const [eta, setEta] = useState("");
  const [returnedJars, setReturnedJars] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  // A dátumokat csak a böngészőben számoljuk, hogy a szerver és a kliens ne térjen el.
  useEffect(() => {
    const d = upcomingDays();
    setDays(d);
    setDay(d[0]?.value ?? "");
  }, []);

  // Ha a vásárló az ajándékdoboz-összeállítóból jön, a kártya már ki van töltve.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(GIFT_PREFS_KEY);
      if (!raw) return;
      const prefs = JSON.parse(raw) as GiftPrefs;
      setGift(true);
      setGiftTo(prefs.to ?? "");
      setGiftMessage(prefs.message ?? "");
      if (giftWraps.some((w) => w.id === prefs.wrap)) setGiftWrap(prefs.wrap);
    } catch {
      /* kézzel is megadható */
    }
  }, []);

  // Várható érkezés futárnál és automatánál: 14 óráig leadott rendelés másnap indul.
  useEffect(() => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let workdays = now.getHours() < 14 ? 2 : 3;
    while (workdays > 0) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) workdays--;
    }
    setEta(`${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}.`);
  }, []);

  const ownJar = lines.some((l) => l.packaging === "sajat");
  useEffect(() => {
    if (ownJar) setShipping("bolt");
  }, [ownJar]);

  const items = useMemo(() => lines.map(({ slug, amount, packaging }) => ({ slug, amount, packaging })), [lines]);
  const priced = useMemo(() => priceOrder(items, shipping, returnedJars), [items, shipping, returnedJars]);

  const needsAddress = shipping !== "bolt";
  const hasSlots = shipping === "bolt" || shipping === "bringa";
  const selectedDay = days.find((d) => d.value === day);
  const slots = useMemo<string[]>(() => {
    if (shipping === "bolt") return selectedDay?.saturday ? ["9–12", "12–14"] : [...shop.slots.bolt];
    if (shipping === "bringa") return selectedDay?.saturday ? ["9–13"] : [...shop.slots.bringa];
    return [];
  }, [shipping, selectedDay]);

  useEffect(() => {
    setSlot((s) => (slots.includes(s) ? s : (slots[slots.length - 1] ?? "")));
  }, [slots]);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (lines.length === 0 && !busy) {
    return (
      <div className="py-24 text-center">
        <p className="mx-auto max-w-md text-[1.1rem] text-ink/70">
          A kosarad üres, így nincs mit kifizetni. Előbb válogass a polcokról.
        </p>
        <Link href="/webshop" className="btn btn-primary mt-9">
          Irány a webshop <ArrowRight className="arrow" width={18} height={18} />
        </Link>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const slotText = hasSlots && selectedDay && slot ? `${selectedDay.label} ${slot} óra között` : "";

    const payload = {
      items,
      name: data.name ?? "",
      email: data.email ?? "",
      phone: data.phone ?? "",
      shipping,
      zip: data.zip,
      city: data.city,
      street: data.street,
      slot: slotText,
      payment,
      note: data.note,
      returnedJars,
      gift,
      giftMessage: gift ? [giftTo && `Megszólítás: ${giftTo}`, giftMessage].filter(Boolean).join(" · ") : "",
      giftWrap: gift ? (giftWraps.find((w) => w.id === giftWrap)?.name ?? "") : "",
      company: company ? (data.company ?? "") : "",
      taxNumber: company ? data.taxNumber : "",
      billingAddress: company ? data.billingAddress : "",
      terms: Boolean(data.terms),
    };

    const next = validateOrder(payload);
    if (company && !data.company?.trim()) next.company = "Add meg a cégnevet.";
    if (shipping === "bringa" && !next.zip && !/^1\d{3}$/.test(data.zip ?? "")) {
      next.zip = "A bringás futár csak Budapesten jár.";
    }
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setBusy(true);
    try {
      const res = await fetch("/api/rendeles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setServerError(json.error ?? "Kérjük, ellenőrizd a megadott adatokat.");
        setBusy(false);
        return;
      }
      try {
        window.sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(json));
      } catch {
        /* a köszönőoldal enélkül is megjelenik */
      }
      rememberOrder({
        number: json.number,
        date: new Date().toISOString(),
        total: json.total,
        items,
        shipping: json.shipping,
        slot: json.slot,
      });
      try {
        window.localStorage.removeItem(GIFT_PREFS_KEY);
      } catch {
        /* nem baj, ha megmarad */
      }
      router.push("/koszonjuk");
      window.setTimeout(clear, 600);
    } catch {
      setServerError("Nem sikerült elérni a szervert. Ellenőrizd az internetkapcsolatot, és próbáld újra.");
      setBusy(false);
    }
  };

  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-[0.82rem] text-clay-dark">
        {errors[name]}
      </p>
    ) : null;
  const aria = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      onSubmit={onSubmit}
      onChange={(e) => {
        // Amint a vásárló javít egy mezőt, a hozzá tartozó hibaüzenet eltűnik.
        const name = (e.target as unknown as HTMLInputElement).name;
        if (!name || !errors[name]) return;
        setErrors((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
      }}
      noValidate
      className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-12"
    >
      <div className="min-w-0 space-y-12 lg:col-span-7">
        {site.demo && (
          <p className="rounded-2xl border border-honey/60 bg-honey/15 px-5 py-4 text-[0.92rem]">
            <strong className="font-medium">Bemutató webshop.</strong> A rendelést rögzítjük, de nem jár fizetéssel,
            és nem szállítunk ki – nyugodtan próbáld végig.
          </p>
        )}

        <fieldset>
          <legend className="font-display text-[1.9rem]">
            <span className="mr-3 text-base italic text-clay">01</span>Elérhetőség
          </legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="label">
                Név
              </label>
              <input id="name" name="name" autoComplete="name" className="field" {...aria("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="email" className="label">
                E-mail-cím
              </label>
              <input id="email" name="email" type="email" autoComplete="email" className="field" {...aria("email")} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="phone" className="label">
                Telefonszám <span className="font-normal text-ink/60">(SMS-értesítéshez)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+36 30 000 0000"
                className="field"
                {...aria("phone")}
              />
              {err("phone")}
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-center gap-3 text-[0.94rem]">
            <input
              type="checkbox"
              checked={company}
              onChange={(e) => setCompany(e.target.checked)}
              className="h-4 w-4 shrink-0 accent-forest"
            />
            Cégre kérem a számlát
          </label>
          {company && (
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className="label">
                  Cégnév
                </label>
                <input id="company" name="company" autoComplete="organization" className="field" {...aria("company")} />
                {err("company")}
              </div>
              <div>
                <label htmlFor="taxNumber" className="label">
                  Adószám
                </label>
                <input id="taxNumber" name="taxNumber" placeholder="12345678-1-12" className="field" {...aria("taxNumber")} />
                {err("taxNumber")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="billingAddress" className="label">
                  Számlázási cím
                </label>
                <input id="billingAddress" name="billingAddress" className="field" {...aria("billingAddress")} />
                {err("billingAddress")}
              </div>
            </div>
          )}
          <p className="mt-3 text-[0.84rem] text-ink/65">
            A számlát e-mailben küldjük, PDF-ben{company ? "" : " – magánszemélynek a megadott névre"}.
          </p>
        </fieldset>

        <fieldset>
          <legend className="font-display text-[1.9rem]">
            <span className="mr-3 text-base italic text-clay">02</span>Átvétel
          </legend>
          {ownJar && (
            <p className="mt-4 rounded-2xl bg-mist/70 px-5 py-4 text-[0.92rem]">
              Van a kosaradban saját edénybe kért tétel, ezért a rendelést a boltban tudod átvenni. Ha szállítást
              kérnél, a kosárban válts papírzacskóra vagy betétdíjas üvegre.
            </p>
          )}
          <div className="mt-6 space-y-2.5">
            {shop.shippingMethods.map((m) => {
              const checked = shipping === m.id;
              const disabled = ownJar && m.id !== "bolt";
              return (
                <label
                  key={m.id}
                  className={`flex items-center gap-3.5 rounded-2xl border p-4 transition-colors sm:gap-4 sm:p-5 ${
                    disabled
                      ? "cursor-not-allowed border-ink/10 opacity-45"
                      : checked
                        ? "cursor-pointer border-forest bg-mist/60"
                        : "cursor-pointer border-ink/12 hover:border-ink/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    value={m.id}
                    checked={checked}
                    disabled={disabled}
                    onChange={() => setShipping(m.id)}
                    className="sr-only"
                  />
                  <Radio checked={checked} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-medium leading-tight">
                      {m.name}
                      {m.id === "bringa" && <Bike width={17} height={17} className="shrink-0 text-moss" />}
                    </span>
                    <span className="mt-1 block text-[0.86rem] leading-snug text-ink/65">{m.detail}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-[0.95rem] tabular-nums">
                    {m.price === 0 || priced.freeShipping ? "ingyenes" : ft(m.price)}
                  </span>
                </label>
              );
            })}
          </div>

          {hasSlots && days.length > 0 && (
            <div className="mt-7 rounded-2xl bg-oat/60 p-5">
              <p className="label" id="slot-label">
                {shipping === "bolt" ? "Mikor jönnél érte?" : "Mikor vigyük?"}
              </p>
              <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5" role="radiogroup" aria-labelledby="slot-label">
                {days.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    role="radio"
                    aria-checked={day === d.value}
                    className="chip chip-on-oat shrink-0"
                    onClick={() => setDay(d.value)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Idősáv">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={slot === s}
                    className="chip chip-on-oat"
                    onClick={() => setSlot(s)}
                  >
                    {s} óra
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[0.84rem] text-ink/65">
                {shipping === "bolt"
                  ? "A csomagod a választott idősáv elejére a pulton vár. Ha közbejön valami, három napig félretesszük."
                  : "A futár az idősáv előtt fél órával SMS-t küld, így nem kell egész nap csengőre várnod."}
              </p>
            </div>
          )}

          {needsAddress && (
            <div className="mt-6 grid gap-5 sm:grid-cols-[8rem_1fr]">
              <div>
                <label htmlFor="zip" className="label">
                  Irányítószám
                </label>
                <input
                  id="zip"
                  name="zip"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={4}
                  className="field"
                  {...aria("zip")}
                />
                {err("zip")}
              </div>
              <div>
                <label htmlFor="city" className="label">
                  Település
                </label>
                <input id="city" name="city" autoComplete="address-level2" className="field" {...aria("city")} />
                {err("city")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="street" className="label">
                  {shipping === "automata" ? "Melyik automatába kéred?" : "Utca, házszám, emelet, ajtó"}
                </label>
                <input
                  id="street"
                  name="street"
                  autoComplete={shipping === "automata" ? "off" : "street-address"}
                  placeholder={shipping === "automata" ? "pl. Kecskemét, Malom Központ – Foxpost" : undefined}
                  className="field"
                  {...aria("street")}
                />
                {err("street")}
                {shipping === "automata" && (
                  <p className="mt-1.5 text-[0.84rem] text-ink/65">
                    Foxpost vagy GLS automatát adhatsz meg. A visszaigazolásban megerősítjük a pontot, a csomag
                    érkezéséről SMS-t kapsz a nyitókóddal.
                  </p>
                )}
              </div>
            </div>
          )}

          {(shipping === "futar" || shipping === "automata") && eta && (
            <p className="mt-6 rounded-2xl bg-oat/60 px-5 py-4 text-[0.92rem]">
              <strong className="font-medium">Várható érkezés: {eta}</strong>
              <span className="text-ink/70">
                {" "}
                A 14 óráig leadott rendelést másnap adjuk fel. A kimért árut legfeljebb 20 kilós dobozokba osztjuk –
                ha több csomag lesz belőle, egyszerre érkeznek, és mindegyikről SMS-t kapsz.
              </span>
            </p>
          )}

          <div className="mt-6">
            <label htmlFor="note" className="label">
              Megjegyzés <span className="font-normal text-ink/60">(nem kötelező)</span>
            </label>
            <textarea id="note" name="note" rows={3} className="field resize-y" placeholder="Pl. kapucsengő, emelet, vagy bármi, amit tudnunk kell." />
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-[1.9rem]">
            <span className="mr-3 text-base italic text-clay">03</span>Üveg és ajándék
          </legend>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/12 p-4 sm:p-5">
            <div className="flex min-w-0 items-start gap-3.5">
              <Jar className="mt-0.5 shrink-0 text-moss" />
              <div>
                <p className="font-medium leading-tight">Visszaadnék korábbi üvegeket</p>
                <p className="mt-1 text-[0.86rem] leading-snug text-ink/65">
                  Darabonként {ft(shop.jarDeposit)}-ot jóváírunk ebből a rendelésből. Átvételkor add oda a futárnak
                  vagy hozd be a boltba.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center rounded-full border border-ink/15 bg-white/50">
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30"
                onClick={() => setReturnedJars((n) => Math.max(0, n - 1))}
                disabled={returnedJars === 0}
                aria-label="Kevesebb üveg"
              >
                <Minus width={16} height={16} />
              </button>
              <span className="min-w-14 text-center font-medium tabular-nums" aria-live="polite">
                {returnedJars} db
              </span>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30"
                onClick={() => setReturnedJars((n) => Math.min(MAX_RETURNED_JARS, n + 1))}
                disabled={returnedJars >= MAX_RETURNED_JARS}
                aria-label="Több üveg"
              >
                <Plus width={16} height={16} />
              </button>
            </div>
          </div>

          <label
            className={`mt-2.5 flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-colors sm:p-5 ${
              gift ? "border-forest bg-mist/60" : "border-ink/12 hover:border-ink/40"
            }`}
          >
            <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="sr-only" />
            <Gift className={`mt-0.5 shrink-0 ${gift ? "text-forest" : "text-moss"}`} />
            <span className="min-w-0 flex-1">
              <span className="block font-medium leading-tight">Ajándékba küldöm</span>
              <span className="mt-1 block text-[0.86rem] leading-snug text-ink/65">
                Árcédula és számla nélkül, újrahasznosított papírba csomagolva, kézzel írt kártyával – ingyen.
              </span>
            </span>
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                gift ? "border-forest bg-forest text-paper" : "border-ink/30"
              }`}
            >
              {gift && <Check width={12} height={12} strokeWidth={2.5} />}
            </span>
          </label>

          {gift && (
            <div className="mt-5 grid gap-8 md:grid-cols-[1fr_17rem] md:items-start">
              <div className="grid gap-5">
                <div>
                  <label htmlFor="giftTo" className="label">
                    Megszólítás a kártyán
                  </label>
                  <input
                    id="giftTo"
                    name="giftTo"
                    className="field"
                    placeholder="pl. Drága Zsuzsa"
                    maxLength={40}
                    value={giftTo}
                    onChange={(e) => setGiftTo(e.target.value)}
                  />
                  {needsAddress && (
                    <p className="mt-1.5 text-[0.84rem] text-ink/65">
                      Ha egyenesen neki küldenéd, fent az ő címét add meg – a visszaigazolást te kapod.
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="giftMessage" className="label">
                    Üzenet <span className="font-normal text-ink/60">(legfeljebb 180 karakter)</span>
                  </label>
                  <textarea
                    id="giftMessage"
                    name="giftMessage"
                    rows={3}
                    maxLength={180}
                    className="field resize-y"
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                  />
                </div>
                <div>
                  <p className="label" id="wrap-label">
                    Csomagolás
                  </p>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="wrap-label">
                    {giftWraps.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        role="radio"
                        aria-checked={giftWrap === w.id}
                        className="chip"
                        onClick={() => setGiftWrap(w.id)}
                      >
                        {w.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="pt-2 md:pt-7">
                <GiftCardPreview to={giftTo} message={giftMessage} />
                <p className="mt-5 text-center text-[0.82rem] text-ink/60">Így néz ki a kártya – kézzel írjuk meg.</p>
              </div>
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend className="font-display text-[1.9rem]">
            <span className="mr-3 text-base italic text-clay">04</span>Fizetés
          </legend>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
            {shop.paymentMethods.map((p) => {
              const checked = payment === p.id;
              return (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    checked ? "border-forest bg-mist/60" : "border-ink/12 hover:border-ink/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={checked}
                    onChange={() => setPayment(p.id)}
                    className="sr-only"
                  />
                  <Radio checked={checked} />
                  <span className="min-w-0">
                    <span className="block font-medium leading-tight">{p.name}</span>
                    <span className="mt-1 block text-[0.84rem] leading-snug text-ink/65">{p.detail}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="min-w-0 lg:col-span-5 xl:col-span-4 xl:col-start-9">
        <div className="rounded-[1.75rem] bg-oat/70 p-6 sm:p-7 lg:sticky lg:top-28">
          <h2 className="text-3xl">Rendelésed</h2>
          <ul className="mt-6 divide-y divide-ink/10 border-y rule">
            {priced.lines.map((l) => (
              <li key={l.key} className="flex items-center gap-4 py-3.5">
                <span className="relative h-16 w-[3.25rem] shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image
                    src={l.product.image}
                    alt=""
                    fill
                    sizes="60px"
                    className="object-cover"
                    style={{ objectPosition: l.product.imagePosition ?? "center" }}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.95rem] font-medium">{l.product.name}</span>
                  <span className="block text-[0.82rem] text-ink/65">
                    {qty(l.amount, l.product.unit)}
                    {l.packaging !== "nincs" && <> · {packagingLabels[l.packaging].name.toLowerCase()}</>}
                  </span>
                </span>
                <span className="shrink-0 text-[0.95rem] tabular-nums">{ft(l.price)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 text-[0.95rem]">
            <div className="flex justify-between gap-4">
              <dt className="text-ink/70">Részösszeg</dt>
              <dd className="tabular-nums">{ft(priced.subtotal)}</dd>
            </div>
            {priced.deposit > 0 && (
              <div className="flex justify-between gap-4">
                <dt className="text-ink/70">Üvegbetét (visszajár)</dt>
                <dd className="tabular-nums">{ft(priced.deposit)}</dd>
              </div>
            )}
            {priced.depositCredit > 0 && (
              <div className="flex justify-between gap-4 text-moss">
                <dt>Visszaadott üvegek</dt>
                <dd className="tabular-nums">−{ft(priced.depositCredit)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-ink/70">Szállítás</dt>
              <dd className="tabular-nums">{priced.shipping === 0 ? "ingyenes" : ft(priced.shipping)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t rule pt-4">
              <dt className="font-medium">Fizetendő</dt>
              <dd className="font-display text-[2rem] tabular-nums" aria-live="polite">
                <AnimatedNumber value={priced.total} format={ft} />
              </dd>
            </div>
          </dl>

          <label className="mt-6 flex cursor-pointer items-start gap-3 text-[0.9rem] text-ink/80">
            <input type="checkbox" name="terms" className="mt-1 h-4 w-4 shrink-0 accent-forest" {...aria("terms")} />
            <span>
              Elolvastam és elfogadom az{" "}
              <Link href="/aszf" className="underline underline-offset-2" target="_blank">
                ÁSZF-et
              </Link>{" "}
              és az{" "}
              <Link href="/adatkezeles" className="underline underline-offset-2" target="_blank">
                adatkezelési tájékoztatót
              </Link>
              .
            </span>
          </label>
          {err("terms")}

          {serverError && (
            <p role="alert" className="mt-4 rounded-xl bg-clay/10 px-4 py-3 text-[0.9rem] text-clay-dark">
              {serverError}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn btn-primary mt-6 w-full !py-[1.15rem] disabled:opacity-60">
            {busy ? "Küldjük…" : "Megrendelem"} <ArrowRight className="arrow" width={18} height={18} />
          </button>
          <p className="mt-3 text-center text-[0.82rem] text-ink/60">
            {site.demo ? "Bemutató rendelés – nem jár fizetéssel." : "Fizetési kötelezettséggel járó megrendelés."}
          </p>
        </div>
      </aside>
    </form>
  );
}

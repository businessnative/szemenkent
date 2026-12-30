"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { ArrowRight, Check, Plus } from "@/components/Icons";
import { ft, linePrice, qty } from "@/lib/format";
import { getProduct, packagingOptions } from "@/lib/products";

type Area = "konyha" | "furdo" | "takaritas" | "utkozben";
type Pace = "egyszeru" | "kozepes" | "kiserletezo";

const questions = [
  {
    key: "area",
    title: "Hol zavar a legtöbb szemét?",
    options: [
      { v: "konyha", label: "A konyhában", hint: "zacskók, dobozok, tálcák" },
      { v: "furdo", label: "A fürdőszobában", hint: "flakonok, tubusok" },
      { v: "takaritas", label: "Takarításnál", hint: "szórófejes és utántöltős flakonok" },
      { v: "utkozben", label: "Útközben", hint: "palack, pohár, szatyor" },
    ],
  },
  {
    key: "people",
    title: "Hányan éltek együtt?",
    options: [
      { v: "1", label: "Egyedül", hint: "vagy saját polcom van" },
      { v: "2", label: "Ketten", hint: "" },
      { v: "4", label: "Hárman vagy többen", hint: "család vagy lakótársak" },
    ],
  },
  {
    key: "pace",
    title: "Mennyi kedved van újat tanulni?",
    options: [
      { v: "egyszeru", label: "Legyen a lehető legegyszerűbb", hint: "ugyanúgy használjam, mint eddig" },
      { v: "kozepes", label: "Egy kicsi belefér", hint: "ha megmutatjátok, hogyan" },
      { v: "kiserletezo", label: "Szívesen kísérletezem", hint: "jöhet a mosódió is" },
    ],
  },
  {
    key: "budget",
    title: "Mennyit szánnál az első körre?",
    options: [
      { v: "3000", label: "Legfeljebb 3 000 Ft", hint: "" },
      { v: "6000", label: "Úgy 6 000 Ft", hint: "" },
      { v: "12000", label: "10 000 Ft fölött is belefér", hint: "" },
    ],
  },
] as const;

const picks: Record<Area, Record<Pace, string[]>> = {
  konyha: {
    egyszeru: ["zabpehely", "tonkolyteszta", "basmati-rizs"],
    kozepes: ["zabpehely", "voroslencse", "tonkolyteszta"],
    kiserletezo: ["voroslencse", "csicseriborso", "tonkolyliszt"],
  },
  furdo: {
    egyszeru: ["bambusz-fogkefe", "kezmuves-szappan", "luffa"],
    kozepes: ["bambusz-fogkefe", "szilard-sampon", "kezmuves-szappan"],
    kiserletezo: ["szilard-sampon", "dezodor", "borotva"],
  },
  takaritas: {
    egyszeru: ["mosogatoszer", "mosogatokefe", "folyekony-mososzer"],
    kozepes: ["mosogatoszer", "mososzoda", "mosogatokefe"],
    kiserletezo: ["mososzoda", "citromsav", "mosodio"],
  },
  utkozben: {
    egyszeru: ["vaszontaska", "halos-szatyor", "kulacs"],
    kozepes: ["vaszontaska", "kulacs", "halos-szatyor"],
    kiserletezo: ["kulacs", "etelhordo", "halos-szatyor"],
  },
};

const why: Record<string, string> = {
  zabpehely: "Ugyanúgy használod, mint eddig – csak zacskó helyett üvegből. A legkönnyebb első lépés.",
  tonkolyteszta: "Hetente fogy, sokáig eláll, és egy kiló két műanyag zacskót vált ki.",
  "basmati-rizs": "Alapköret, amit úgyis veszel – innentől csomagolás nélkül.",
  voroslencse: "Nem kell áztatni, húsz perc alatt vacsora lesz belőle. Kezdőknek a legjobb hüvelyes.",
  csicseriborso: "Egy éjszaka áztatás, és jobb hummuszt kapsz, mint bármelyik dobozos.",
  tonkolyliszt: "Ha sütsz, ebből fogy a legtöbb – papírzsákból mérjük.",
  "bambusz-fogkefe": "Semmit nem kell másképp csinálni, mégis évente négy műanyag fogkefével kevesebb.",
  "kezmuves-szappan": "Egy darab szappan egy pumpás flakont vált ki, és tovább tart.",
  luffa: "A műanyag szivacs helyett – ha elkopott, mehet a komposztba.",
  "szilard-sampon": "Két flakonnyi sampon egy korongban. Három lépésben megmutatjuk, hogyan használd.",
  dezodor: "Borsónyi elég belőle, és a tégelyt újratöltjük.",
  borotva: "Egyszer veszed meg, utána csak a penge fogy – fillérekért.",
  mosogatoszer: "Ugyanaz a mozdulat, csak a flakont mostantól újratöltöd.",
  mosogatokefe: "A szivacs utódja: a nyél marad, csak a fejet cseréled.",
  "folyekony-mososzer": "Kupaknyi egy mosáshoz, mint a megszokott – csapról töltve.",
  mososzoda: "Egy zsákból mosáshoz, zsíroldáshoz, lefolyóhoz. A legolcsóbb csere, amit tehetsz.",
  citromsav: "Vízkőoldó és öblítő egyben – több flakont vált ki, mint bármi más.",
  mosodio: "A természet mosószere: pár héj egy zsákban, és már mos is.",
  vaszontaska: "Ha ez mindig nálad van, a szatyor kérdése megoldódott.",
  "halos-szatyor": "Egy maréknyi a zsebedben, egy heti zöldség fér bele.",
  kulacs: "Évente átlagosan 150 palackot vált ki, és a kávédat is melegen tartja.",
  etelhordo: "Az elviteles ebéd doboza helyett – a legtöbb helyen szívesen teszik bele.",
};

export function Quiz() {
  const { addMany, open } = useCart();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const done = step >= questions.length;

  const choose = (key: string, v: string) => {
    setAnswers((a) => ({ ...a, [key]: v }));
    setStep((s) => s + 1);
  };

  const result = (() => {
    if (!done) return [];
    const people = Number(answers.people);
    const budget = Number(answers.budget);
    const slugs = picks[answers.area as Area][answers.pace as Pace];
    const items = slugs.map((slug) => {
      const p = getProduct(slug)!;
      // Családnál a kimért alapokból nagyobb adagot ajánlunk, darabosból fejenként egyet (legfeljebb négyet).
      let amount = p.defaultQty;
      if (p.unit !== "db" && people >= 4) amount = Math.min(p.max, p.defaultQty * 2);
      if (slug === "bambusz-fogkefe") amount = Math.min(4, people);
      return { slug, amount, packaging: packagingOptions(p)[0] };
    });
    // Ha kilóg a keretből, a legdrágább tételt a végére tesszük „következő lépésnek”.
    const priced = items.map((i) => ({ ...i, price: linePrice(getProduct(i.slug)!, i.amount) }));
    let total = priced.reduce((s, i) => s + i.price, 0);
    const later: typeof priced = [];
    while (total > budget && priced.length > 1) {
      const idx = priced.reduce((m, i, k) => (i.price > priced[m].price ? k : m), 0);
      later.push(...priced.splice(idx, 1));
      total = priced.reduce((s, i) => s + i.price, 0);
    }
    return [{ now: priced, later, total }];
  })()[0];

  return (
    <section className="wrap pb-24 pt-12 md:pb-36 md:pt-20">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow flex items-center gap-3 text-moss">
          <span className="h-px w-10 bg-current" />
          Első cserém · {done ? "eredmény" : `${step + 1} / ${questions.length}`}
        </p>

        <div className="mt-6 h-1 overflow-hidden rounded-full bg-ink/10" aria-hidden>
          <div
            className="h-full rounded-full bg-clay transition-[width] duration-700 ease-out-expo"
            style={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }}
          />
        </div>

        {!done ? (
          <div key={step} className="quiz-step mt-10">
            <h1 className="display text-[clamp(2.4rem,6vw,4.4rem)]">{questions[step].title}</h1>
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {questions[step].options.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => choose(questions[step].key, o.v)}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/15 px-6 py-5 text-left transition-colors hover:border-forest hover:bg-mist/60"
                >
                  <span>
                    <span className="block font-display text-[1.4rem] leading-tight">{o.label}</span>
                    {o.hint && <span className="mt-1 block text-[0.88rem] text-ink/65">{o.hint}</span>}
                  </span>
                  <ArrowRight className="shrink-0 text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-forest" />
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" className="link mt-8 text-[0.92rem] text-ink/70" onClick={() => setStep((s) => s - 1)}>
                Vissza az előző kérdéshez
              </button>
            )}
          </div>
        ) : (
          <div className="quiz-step mt-10">
            <h1 className="display text-[clamp(2.4rem,6vw,4.4rem)]">
              Ezzel a hárommal <em className="text-clay">kezdd.</em>
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] text-ink/75">
              Nem kell egyszerre mindent lecserélni. Ez a sorrend a legkisebb erőfeszítéssel hozza a legtöbbet – a
              többi ráér, amikor ezek már megszokottá váltak.
            </p>

            <ol className="mt-10 space-y-4">
              {[...result.now, ...result.later].map((i, idx) => {
                const p = getProduct(i.slug)!;
                const isLater = idx >= result.now.length;
                return (
                  <li
                    key={i.slug}
                    className={`flex gap-5 rounded-[1.5rem] p-4 sm:p-5 ${isLater ? "border border-dashed border-ink/20" : "bg-oat/70"}`}
                  >
                    <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-sand sm:h-28 sm:w-24">
                      <Image src={p.image} alt="" fill sizes="96px" className="object-cover" style={{ objectPosition: p.imagePosition ?? "center" }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow text-moss">{isLater ? "Következő lépésnek" : `${idx + 1}. csere`}</span>
                      <Link href={`/webshop/${p.slug}`} className="mt-1 block font-display text-[1.5rem] leading-tight hover:text-clay">
                        {p.name}
                      </Link>
                      <span className="mt-1.5 block text-[0.94rem] text-ink/75">{why[i.slug] ?? p.short}</span>
                      <span className="mt-2 block text-[0.9rem] tabular-nums text-ink/65">
                        {qty(i.amount, p.unit)} · {ft(i.price)}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-forest p-6 text-paper">
              <div>
                <p className="text-[0.9rem] text-paper/70">Az első kör együtt</p>
                <p className="font-display text-[2rem] leading-none tabular-nums">{ft(result.total)}</p>
              </div>
              <button
                type="button"
                className="btn btn-light"
                onClick={() => {
                  addMany(
                    result.now.map(({ slug, amount, packaging }) => ({ slug, amount, packaging })),
                    "Az első cseréid",
                  );
                  open();
                }}
              >
                <Plus width={17} height={17} /> Kosárba teszem
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.94rem]">
              <button
                type="button"
                className="link"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
              >
                Újrakezdem a kvízt
              </button>
              <Link href="/tervezo" className="link">
                Inkább megtervezem a teljes keretemet
              </Link>
            </div>
            <p className="mt-10 flex items-center gap-2 text-[0.88rem] text-ink/60">
              <Check width={16} height={16} className="text-moss" /> Nincs rossz válasz: bárhol kezded, az már számít.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

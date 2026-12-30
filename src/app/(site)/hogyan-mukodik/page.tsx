import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { ft } from "@/lib/format";
import { shop } from "@/lib/site";

export const metadata: Metadata = {
  title: "Így működik",
  description:
    "Hogyan rendelj csomagolásmentesen: kimért mennyiségek, papírzacskó vagy betétdíjas üveg, műanyagmentes szállítás, üvegvisszaváltás.",
};

const online = [
  {
    title: "Válaszd ki, mennyit kérsz",
    text: "A kimért termékeknél 50 grammtól indulhatsz, és 50 grammonként léptethetsz – vagy egyszerűen beírod a mennyiséget. Nincs kötelező kiszerelés: kóstolónyit és családi adagot is kérhetsz.",
  },
  {
    title: "Döntsd el, miben utazzon",
    text: "Újrahasznosított papírzacskóban ingyen küldjük. Ha rögtön tárolót is szeretnél, kérd literes betétdíjas üvegben. Bolti átvételnél a saját edényedbe is kimérjük.",
  },
  {
    title: "Mi kimérjük és becsomagoljuk",
    text: "Minden rendelést kézzel mérünk ki a bolti adagolókból, a csomagra ráírjuk a kimérés dátumát. A doboz újrahasznált, a kitöltőanyag papír, a ragasztószalag is papír.",
  },
  {
    title: "Akkor érkezik, amikor ráérsz",
    text: "Bolti átvételnél és a budapesti bringás futárnál napot és idősávot választasz – este is. Vidékre GLS futárral vagy Foxpost és GLS csomagautomatába küldjük, SMS-értesítéssel.",
  },
  {
    title: "Az üveg visszajön",
    text: shop.jarPolicy,
  },
];

const faq = [
  {
    q: "Mennyi a szállítási díj, és melyik futár hozza?",
    a: `Budapesten bringás futárral ${ft(shop.shippingMethods[1].price)}, választható idősávban. Csomagautomatába (Foxpost, GLS) ${ft(
      shop.shippingMethods[2].price,
    )}, GLS futárral házhoz ${ft(shop.shippingMethods[3].price)} – mindkettő 1–2 munkanap, SMS-értesítéssel. ${ft(
      shop.freeShippingFrom,
    )} feletti rendelésnél a szállítás ingyenes, a bolti átvétel pedig mindig az.`,
  },
  {
    q: "Mi lesz a betétdíjas üveggel, ha vidéken lakom?",
    a: `${shop.jarPolicy} A pénztárnál azt is megadhatod, hány korábbi üveget adsz vissza: azok betétjét azonnal levonjuk a rendelésedből.`,
  },
  {
    q: "Kérhetem a saját edényembe?",
    a: "Igen, bolti átvételnél. A termékoldalon válaszd a „Saját edénybe” lehetőséget, és hozd magaddal az üvegeidet: a helyszínen lemérjük az üres súlyukat, és azokba mérünk.",
  },
  {
    q: "Van felára az utánvétnek?",
    a: "Nincs. Átvételkor készpénzzel vagy kártyával fizethetsz a futárnál, a boltban és a csomagautomatánál is, plusz költség nélkül.",
  },
  {
    q: "Tényleg nincs műanyag a csomagban?",
    a: "Tényleg. Papírzacskó, üveg, karton, papír ragasztószalag. Ha egy beszállítónktól mégis műanyagban érkezik valami, azt mi visszaküldjük neki vagy szelektíven gyűjtjük – hozzád már nem jut el.",
  },
  {
    q: "Mi a helyzet az allergénekkel?",
    a: "Minden élelmiszer adatlapján kiírjuk, mit tartalmaz összetevőként, és a webshopban szűrni is tudsz rá. Fontos azonban: a kimért áruk adagolói közös térben állnak, ezért nyomokban glutént és dióféléket bármelyik tartalmazhat. Cöliákia vagy súlyos allergia esetén a kimért termékeinket nem ajánljuk.",
  },
  {
    q: "Meddig állnak el a kimért termékek?",
    a: "A száraz áruk jól záródó üvegben, hűvös helyen jellemzően 6–18 hónapig. A pontos időt minden termék adatlapján megtalálod, a csomagon pedig rajta van a kimérés dátuma.",
  },
  {
    q: "Mi van, ha valami sérülten érkezik?",
    a: "Írj nekünk egy fotóval 48 órán belül, és kicseréljük vagy visszatérítjük – ahogy neked jobb. Nem kell semmit visszaküldened.",
  },
  {
    q: "Rendelhetek ajándékba?",
    a: "Igen. A pénztárnál jelöld be, hogy ajándékba küldöd: árcédula nélkül, újrahasznosított papírba csomagoljuk, kézzel írt kártyával, akár egyenesen a megajándékozott címére. Összeállított ajándékcsomagokat a Csomagok oldalon találsz.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Így működik"
        title={
          <>
            Csomag, <em className="text-clay">csomagolás nélkül.</em>
          </>
        }
        lead="A webshop ugyanazt tudja, mint a bolt: annyit kérsz, amennyi kell, és nem marad utána szemét. Budapesten és vidéken is – öt lépésben megmutatjuk, hogyan."
      />

      <section className="wrap grid gap-14 pb-24 md:pb-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-oat" data-reveal="clip">
              <Image
                src="/images/editorial/delivery.jpg"
                alt="Zsineggel átkötött papírcsomag"
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {online.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t rule py-9 last:border-b md:grid-cols-[5rem_1fr] md:py-11"
              data-reveal
              style={{ ["--d" as string]: `${i * 70}ms` }}
            >
              <span className="font-display text-2xl italic text-clay md:text-3xl">0{i + 1}</span>
              <div>
                <h2 className="text-[1.8rem] md:text-[2.2rem]">{s.title}</h2>
                <p className="mt-3 max-w-lg text-ink/70">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Üvegkör */}
      <section className="bg-forest text-paper">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow text-sage" data-reveal>
              A betétdíjas üveg
            </p>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.6vw,4.8rem)]" data-reveal>
              Egy üveg nálunk <em className="text-honey">átlagosan tizenkilencszer</em> fordul.
            </h2>
            <p className="mt-7 max-w-lg text-paper/70" data-reveal>
              Vastag falú, csatos vagy csavaros üvegek, amelyek bírják a mosogatógépet és a futárt is.
              A betét {ft(shop.jarDeposit)}, és mindig visszajár: a boltban, a futárnál, vagy visszaküldő címkével.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:col-start-8 lg:grid-cols-1" data-reveal>
            {[
              ["Megtöltjük", "Kimérjük bele, amit rendeltél."],
              ["Kiürül", "Otthon tárolónak is tökéletes."],
              ["Visszajön", "Mossuk, fertőtlenítjük, újratöltjük."],
            ].map(([t, d], i) => (
              <li key={t} className="flex items-center gap-5 rounded-[1.4rem] border border-paper/15 p-5">
                <span className="display text-4xl text-honey">{i + 1}</span>
                <span>
                  <span className="block font-display text-xl">{t}</span>
                  <span className="mt-0.5 block text-sm text-paper/65">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GYIK */}
      <section className="wrap grid gap-12 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-moss">Gyakori kérdések</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
            Amit a legtöbben megkérdeznek
          </h2>
          <p className="mt-6 max-w-xs text-ink/65">
            Nem találod a választ?{" "}
            <Link href="/kapcsolat" className="underline underline-offset-4 hover:text-clay">
              Írj nekünk
            </Link>
            , egy munkanapon belül válaszolunk.
          </p>
        </div>
        <div className="border-b rule lg:col-span-7 lg:col-start-6">
          {faq.map((f) => (
            <details key={f.q} className="group border-t rule">
              <summary className="flex items-center justify-between gap-6 py-6 font-display text-[1.45rem] leading-snug">
                {f.q}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0" aria-hidden>
                  <path d="M5 12h14" strokeLinecap="round" />
                  <path d="M12 5v14" strokeLinecap="round" className="plus-v origin-center transition-transform duration-300" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-7 text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap pb-24 md:pb-36">
        <div className="rounded-[2rem] bg-oat/80 px-7 py-16 text-center md:py-24">
          <h2 className="display mx-auto max-w-3xl text-[clamp(2.4rem,5.4vw,4.6rem)]">
            Kezdd egy üveggel. <em className="text-clay">A többi jön magától.</em>
          </h2>
          <Link href="/webshop" className="btn btn-primary mt-10 !px-8 !py-[1.15rem]">
            Irány a webshop <ArrowRight className="arrow" width={18} height={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

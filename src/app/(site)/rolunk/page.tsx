import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Parallax } from "@/components/Parallax";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rólunk",
  description:
    "Miért nyitottunk csomagolásmentes boltot, kiktől vásárolunk, és mit gondolunk a hulladékmentes életről: nem kell tökéletesnek lenni.",
};

const values = [
  {
    title: "Előbb a kevesebb",
    text: "A legzöldebb termék az, amit nem veszel meg. Nem beszélünk rá semmire, és szívesen megmondjuk, ha valamire nincs szükséged.",
  },
  {
    title: "Közelről, névvel",
    text: "Akitől lehet, közvetlenül vásárolunk. Tudjuk, ki vetette a zabot és ki főzte a szappant – és ezt el is mondjuk.",
  },
  {
    title: "Körben jár",
    text: "Az üveg visszajön, a zsák visszamegy a termelőhöz, a karton újra dobozzá válik. Amit nem tudunk körbe forgatni, azt nem tartjuk.",
  },
  {
    title: "Ítélkezés nélkül",
    text: "Nálunk nincs rossz kérdés és nincs elég jó vásárló. Aki egyetlen zacskót megspórol, az már csinált valamit.",
  },
];

const timeline = [
  { year: "2019", text: "Egy 28 négyzetméteres üzlethelyiség, negyven adagoló és egy kézzel festett cégtábla. Kinyitunk." },
  { year: "2020", text: "Elindul a webshop – eleinte biciklivel visszük ki a rendeléseket a kerületben." },
  { year: "2022", text: "Bevezetjük a betétdíjas üveget. Az első évben négyezer üveg tér vissza hozzánk." },
  { year: "2024", text: "Kibővülünk a szomszéd helyiséggel: jön a folyékony áruk fala és a kávépult." },
  { year: "Ma", text: "Több mint háromszáz kimért termék, negyvenkét hazai partner – és ugyanaz a mérleg a pulton." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rólunk"
        title={
          <>
            Egy bolt, ami a <em className="text-clay">kevesebbről</em> szól.
          </>
        }
        lead={`${site.founded}-ben azért nyitottunk ki, mert elegünk lett abból, hogy egy bevásárlás után több a csomagolás, mint az étel. Azóta is ugyanazt csináljuk: kimérünk, újratöltünk, és próbáljuk egyszerűvé tenni.`}
      />

      <section className="wrap grid gap-12 pb-24 md:pb-36 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="arch relative mx-auto aspect-[4/5.2] max-w-md bg-oat" data-reveal="clip">
            <Parallax speed={0.06} className="absolute inset-x-0 -inset-y-[12%]">
              <Image
                src="/images/editorial/about-hands.jpg"
                alt="Kenyér és egy üveg liszt lenvászon kötényben"
                fill
                priority
                sizes="(min-width: 1024px) 36vw, 90vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </div>
        <div className="prose-sz lg:col-span-6 lg:col-start-7">
          <h2 className="!mt-0 !text-[clamp(2.2rem,4.4vw,3.6rem)]" data-reveal>
            Nem mozgalomnak indult. <em className="serif-italic text-clay">Bevásárlásnak.</em>
          </h2>
          <p data-reveal>
            Az első ötlet egy konyhaasztalnál született, egy tele kuka mellett. Kiszámoltuk, hogy egy
            hét alatt negyvenhét darab csomagolást dobtunk ki – a nagy része egyetlen használat után
            vált szemétté. Kerestünk egy helyet, ahol enélkül is be lehet vásárolni. Nem találtunk,
            ezért csináltunk egyet.
          </p>
          <p data-reveal>
            A Szemenként nem a tökéletes hulladékmentes élet boltja. Olyan embereknek készült, akik
            dolgoznak, gyereket nevelnek, néha elfelejtik otthon a szatyrot – és mégis szeretnének
            kicsit kevesebbet kidobni. Mi abban segítünk, hogy ez ne lemondás legyen, hanem megszokás.
          </p>
          <p data-reveal>
            A nevünk is erről szól: a változás nem egy nagy döntés, hanem sok apró. Egy üveg lencse.
            Egy újratöltött flakon. Szemenként.
          </p>
          <p data-reveal className="!text-[1rem] !text-ink/70">
            <span className="serif-italic block text-[1.5rem] text-ink">Kardos Lilla és Vető Márton</span>
            alapítók – egyikünk élelmiszermérnök, a másik tíz évig logisztikával foglalkozott. A pult mögött
            többnyire minket találsz, a telefont is mi vesszük fel.
          </p>
        </div>
      </section>

      {/* Értékek */}
      <section className="bg-forest text-paper">
        <div className="wrap py-24 md:py-36">
          <p className="eyebrow text-sage" data-reveal>
            Amiben hiszünk
          </p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.6rem,5.6vw,4.8rem)]" data-reveal>
            Négy mondat, <em className="text-honey">ami a pult mögött is áll.</em>
          </h2>
          <ul className="mt-14 grid gap-x-12 md:grid-cols-2">
            {values.map((v, i) => (
              <li
                key={v.title}
                className="border-t border-paper/20 py-9"
                data-reveal
                style={{ ["--d" as string]: `${(i % 2) * 100}ms` }}
              >
                <h3 className="text-[2rem]">{v.title}</h3>
                <p className="mt-4 max-w-md text-paper/70">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Termelők */}
      <section className="wrap grid gap-12 py-24 md:py-36 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow text-moss" data-reveal>
            Akiktől vásárolunk
          </p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.4rem)]" data-reveal>
            Negyvenkét partner, akit név szerint ismerünk.
          </h2>
          <p className="mt-7 max-w-md text-ink/70" data-reveal>
            Hajdúsági zab, őrségi gyógynövény, zalai méhviasz, dunakanyari tészta. Ahol van hazai
            termelő, tőle hozzuk – nagy zsákban, visszaváltható ládában, közvetlenül. Ami itthon nem
            terem meg, azt ellenőrzött bio és fair trade forrásból szerezzük be.
          </p>
          <Link href="/termeloink" className="btn btn-primary mt-9" data-reveal>
            Ismerd meg a termelőinket <ArrowRight className="arrow" width={18} height={18} />
          </Link>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] bg-oat" data-reveal="clip">
            <Image
              src="/images/editorial/about-market.jpg"
              alt="Friss újhagyma és paprika faládában"
              fill
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Idővonal */}
      <section className="wrap pb-24 md:pb-36">
        <div className="border-t rule pt-14 md:pt-20">
          <p className="eyebrow text-moss" data-reveal>
            Eddigi utunk
          </p>
          <ol className="mt-10">
            {timeline.map((t, i) => (
              <li
                key={t.year}
                className="grid gap-x-10 gap-y-2 border-b rule py-7 md:grid-cols-[12rem_1fr] md:items-baseline md:py-9"
                data-reveal
                style={{ ["--d" as string]: `${i * 60}ms` }}
              >
                <span className="display text-[clamp(2.4rem,4.4vw,3.8rem)] text-clay">{t.year}</span>
                <p className="max-w-2xl text-[1.1rem] text-ink/75">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

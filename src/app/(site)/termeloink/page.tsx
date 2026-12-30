import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { producers } from "@/lib/producers";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Termelőink",
  description:
    "Névvel, hellyel, távolsággal: a hazai termelők és műhelyek, akiktől közvetlenül vásárolunk – és amit a távolabbról érkező árukról tudni érdemes.",
};

const imported = [
  {
    title: "Hüvelyesek, rizs, quinoa",
    text: "Európai bio nagykereskedőn keresztül, 25 kilós papírzsákban érkeznek. A tanúsító szervezet kódját a termékoldalon feltüntetjük; a zsák címkéjét a boltban bármikor megmutatjuk.",
  },
  {
    title: "Olajos magvak, aszalványok",
    text: "A kesudió Fairtrade-tanúsított vietnámi szövetkezettől, a mandula spanyol termelői csoporttól jön. Ezekből nincs hazai alternatíva, ezért itt a méltányos kereskedelem a szempontunk.",
  },
  {
    title: "Olívaolaj",
    text: "Egy krétai családi birtokról, évente kétszer, húszliteres rozsdamentes tartályokban. A tartályok visszamennek a következő szállítmánnyal.",
  },
];

export default function ProducersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Termelőink"
        title={
          <>
            Névvel, hellyel, <em className="text-clay">kilométerrel.</em>
          </>
        }
        lead="Azt ígértük, elmondjuk, ki vetette a zabot és ki főzte a szappant. Itt vannak: a hazai partnerek, akiktől közvetlenül, viszonteladó nélkül vásárolunk."
      />

      <section className="wrap pb-20 md:pb-28">
        <ul className="border-t rule">
          {producers.map((p, i) => {
            const items = products.filter((x) => x.producer === p.id);
            return (
              <li
                key={p.id}
                id={p.id}
                className="grid scroll-mt-28 gap-x-10 gap-y-5 border-b rule py-10 md:grid-cols-12 md:py-12"
                data-reveal
                style={{ ["--d" as string]: `${(i % 3) * 60}ms` }}
              >
                <div className="md:col-span-5">
                  <p className="eyebrow text-moss">{p.what}</p>
                  <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.7rem)]">{p.name}</h2>
                  <p className="mt-2 text-ink/70">{p.place}</p>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="display text-[2.6rem] text-clay">{p.distanceKm}</span>
                    <span className="text-[0.92rem] text-ink/70">km a bolttól · {p.since} óta dolgozunk együtt</span>
                  </p>
                </div>
                <div className="md:col-span-7">
                  <p className="text-[1.05rem] leading-relaxed text-ink/80">{p.story}</p>
                  {p.cert && <p className="mt-3 text-[0.92rem] text-ink/70">{p.cert}</p>}
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {items.map((x) => (
                      <li key={x.slug}>
                        <Link
                          href={`/webshop/${x.slug}`}
                          className="flex items-center gap-2.5 rounded-full border border-ink/15 py-1 pl-1 pr-4 text-[0.92rem] transition-colors hover:border-ink"
                        >
                          <span className="relative h-9 w-9 overflow-hidden rounded-full bg-oat">
                            <Image src={x.image} alt="" fill sizes="36px" className="object-cover" />
                          </span>
                          {x.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-oat/70">
        <div className="wrap py-20 md:py-28">
          <p className="eyebrow text-moss">Ami nem terem meg itthon</p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.2rem,4.4vw,3.6rem)]">
            A távolabbról jövő áruról is elmondjuk, amit tudunk.
          </h2>
          <ul className="mt-12 grid gap-x-10 md:grid-cols-3">
            {imported.map((x) => (
              <li key={x.title} className="border-t rule py-7">
                <h3 className="text-[1.6rem]">{x.title}</h3>
                <p className="mt-3 text-ink/75">{x.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-[0.95rem] text-ink/70">
            A webshop jelenlegi {products.length} termékéből{" "}
            {products.filter((x) => x.badges.includes("Hazai")).length} hazai. Ahol egy terméknek van megbízható magyar termelője, ott tőle
            vásárolunk – ahol nincs, ott ezt nem kenjük el.
          </p>
        </div>
      </section>
    </>
  );
}

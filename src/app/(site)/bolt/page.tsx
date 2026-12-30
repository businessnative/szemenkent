import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pin } from "@/components/Icons";
import { OpenStatus } from "@/components/OpenStatus";
import { PageHeader } from "@/components/PageHeader";
import { Parallax } from "@/components/Parallax";
import { openingHoursDisplay, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "A bolt",
  description:
    "Csomagolásmentes bolt Újbudán. Hozd a saját üveged, mérd le, töltsd meg – nyitvatartás, megközelítés, tudnivalók.",
};

const shelves = [
  { title: "Száraz áru", text: "Gabonák, hüvelyesek, tészták, lisztek, magvak, aszalványok – több mint százféle, adagolóból." },
  { title: "Folyékony", text: "Olívaolaj, napraforgóolaj, ecetek, szörpök és méz csapról, a te üvegedbe." },
  { title: "Kávé és tea", text: "Hetente frissen pörkölt kávé egy újbudai pörkölőtől, szálas teák és gyógynövények." },
  { title: "Tisztaság", text: "Mosószer, öblítő, mosogatószer, általános tisztító – mind utántölthető, mind lebomló." },
  { title: "Fürdőszoba", text: "Szilárd samponok, szappanok, dezodorok, fogtabletta, borotvák és minden, ami tartós." },
  { title: "Friss", text: "Csütörtökönként kovászos kenyér, szombaton termelői zöldségláda – előrendelésre." },
];

const good = [
  "Nem kell hoznod semmit – van betétdíjas üveg és papírzacskó.",
  "Kóstolni szabad, kérdezni kifejezetten kérünk.",
  "A kutyádat is szívesen látjuk, van vizestál az ajtónál.",
  "Bringával jössz? Az üzlet előtt van támasz.",
  "Kártyával, készpénzzel és SZÉP-kártyával is fizethetsz.",
  "Kávét elvitelre a saját poharadba kedvezménnyel adunk.",
];

export default function StorePage() {
  return (
    <>
      <PageHeader
        eyebrow={`A bolt · ${site.address.district}`}
        title={
          <>
            Gyere be. <em className="text-clay">Hozz üveget.</em>
          </>
        }
        lead="Egy sarok Újbudán, ahol a rizst lapáttal mérik, a mosószert csapról töltik, és senki nem néz furcsán, ha lekváros üveggel érkezel."
      />

      <section className="wrap">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-oat sm:aspect-[16/9] lg:aspect-[21/9]" data-reveal="clip">
          <Parallax speed={0.05} className="absolute inset-x-0 -inset-y-[12%]">
            <Image
              src="/images/editorial/store-counter.jpg"
              alt="Csatos üvegek és vászonzsákok fatálcán a bolt ablakánál"
              fill
              priority
              sizes="(min-width: 1536px) 1300px, 94vw"
              className="object-cover"
            />
          </Parallax>
        </div>
      </section>

      {/* Nyitvatartás + cím */}
      <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <OpenStatus />
          <h2 className="display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
            {site.address.street}
          </h2>
          <p className="mt-2 text-ink/60">
            {site.address.zip} {site.address.city}, {site.address.district}
          </p>
          <p className="mt-6 max-w-sm text-ink/70">{site.address.note}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Pin width={17} height={17} /> Útvonaltervezés
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-ghost">
              {site.phone}
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="eyebrow !font-sans text-moss">Nyitvatartás</h3>
          <ul className="mt-5 border-t rule">
            {openingHoursDisplay.map((o) => (
              <li key={o.days} className="flex items-baseline justify-between gap-6 border-b rule py-5">
                <span className="font-display text-[1.6rem]">{o.days}</span>
                <span className="text-[1.05rem] tabular-nums text-ink/75">{o.hours}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink/55">
            Ünnepnapokon zárva tartunk; a rendkívüli nyitvatartást az Instagramon jelezzük.
          </p>
        </div>
      </section>

      {/* Mit találsz */}
      <section className="bg-oat/70">
        <div className="wrap py-24 md:py-32">
          <p className="eyebrow text-moss" data-reveal>
            Mit találsz nálunk
          </p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.6rem,5.6vw,4.8rem)]" data-reveal>
            Hat polc, egy egész háztartás.
          </h2>
          <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {shelves.map((s, i) => (
              <li
                key={s.title}
                className="border-t rule py-8"
                data-reveal
                style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}
              >
                <span className="text-xs tabular-nums text-ink/45">0{i + 1}</span>
                <h3 className="mt-3 text-[1.8rem]">{s.title}</h3>
                <p className="mt-3 text-ink/70">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Jó tudni */}
      <section className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="arch relative mx-auto aspect-[4/5] max-w-md bg-oat" data-reveal="clip">
            <Image
              src="/images/editorial/hero-detail.jpg"
              alt="Mandula kimérése vászonzsákból üvegbe"
              fill
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-moss" data-reveal>
            Jó tudni, mielőtt jössz
          </p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.4rem)]" data-reveal>
            Első alkalom? <em className="text-clay">Végigvezetünk.</em>
          </h2>
          <ul className="mt-10 border-t rule">
            {good.map((g, i) => (
              <li
                key={g}
                className="flex gap-5 border-b rule py-4 text-[1.02rem]"
                data-reveal
                style={{ ["--d" as string]: `${i * 60}ms` }}
              >
                <span className="font-display italic text-clay">{String(i + 1).padStart(2, "0")}</span>
                {g}
              </li>
            ))}
          </ul>
          <Link href="/hogyan-mukodik" className="btn btn-ghost mt-10" data-reveal>
            Így működik a vásárlás <ArrowRight className="arrow" width={18} height={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

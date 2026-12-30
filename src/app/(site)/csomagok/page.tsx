import type { Metadata } from "next";
import Link from "next/link";
import { BundleCard } from "@/components/BundleCard";
import { PageHeader } from "@/components/PageHeader";
import { bundles } from "@/lib/bundles";

export const metadata: Metadata = {
  title: "Kezdő- és ajándékcsomagok",
  description:
    "Összeállított csomagok egy koppintással: családi kamra-alap, fürdőszoba-váltás, tiszta otthon – és ajándékcsomagok névnapra, pedagógusnapra, karácsonyra.",
};

export default function BundlesPage() {
  const starters = bundles.filter((b) => b.kind === "kezdo");
  const gifts = bundles.filter((b) => b.kind === "ajandek");

  return (
    <>
      <PageHeader
        eyebrow="Csomagok"
        title={
          <>
            Egy koppintás, <em className="text-clay">és megvan.</em>
          </>
        }
        lead="Ha most kezdenéd, vagy ajándékot keresel: összeraktuk helyetted. Minden tétel a kosárba kerül, ott pedig kedved szerint növelheted, csökkentheted vagy kiveheted."
      />

      <section className="wrap pb-10">
        <ul className="grid gap-3 md:grid-cols-3">
          {[
            { href: "/elso-cserem", n: "Kvíz", t: "Mi legyen az első cserém?", d: "Négy kérdés, három ajánlás" },
            { href: "/tervezo", n: "Keret-tervező", t: "Mire futja a keretemből?", d: "Beírod az összeget, kész a kosár" },
            { href: "/ajandekdoboz", n: "Ajándék", t: "Saját ajándékdoboz", d: "Te választasz, mi csomagoljuk" },
          ].map((x) => (
            <li key={x.href}>
              <Link
                href={x.href}
                className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-oat/70 px-6 py-5 transition-colors hover:bg-forest hover:text-paper"
              >
                <span>
                  <span className="eyebrow text-clay group-hover:text-honey">{x.n}</span>
                  <span className="mt-1.5 block font-display text-[1.45rem] leading-tight">{x.t}</span>
                  <span className="mt-1 block text-[0.88rem] opacity-70">{x.d}</span>
                </span>
                <span aria-hidden className="shrink-0 text-xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <div className="flex items-end justify-between gap-6 border-t rule pt-10">
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)]">
            Kezdőcsomagok az átálláshoz
          </h2>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {starters.map((b, i) => (
            <li key={b.slug} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <BundleCard bundle={b} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-forest text-paper">
        <div className="wrap py-20 md:py-28">
          <p className="eyebrow text-sage">Ajándékba</p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.2rem,4.4vw,3.6rem)]">
            Hasznos, szép, <em className="text-honey">és nem lesz belőle szemét.</em>
          </h2>
          <p className="mt-6 max-w-xl text-paper/75">
            A pénztárnál jelöld be, hogy ajándékba küldöd: árcédula nélkül, újrahasznosított papírba csomagoljuk,
            kézzel írt kártyával – akár egyenesen a megajándékozott címére.
          </p>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gifts.map((b, i) => (
            <li key={b.slug} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <BundleCard bundle={b} />
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[1.75rem] bg-oat/70 px-7 py-8 text-center md:flex-row md:text-left">
          <div>
            <h3 className="text-[1.8rem]">Egyik sem pont az?</h3>
            <p className="mt-1.5 text-ink/70">Válassz három-hat tételt, írd meg a kártyát – a többit ránk bízhatod.</p>
          </div>
          <Link href="/ajandekdoboz" className="btn btn-primary shrink-0">
            Saját doboz összeállítása
          </Link>
        </div>
        <p className="mt-10 text-center text-ink/70">
          Céges ajándékot keresel, több egyforma csomaggal?{" "}
          <Link href="/kapcsolat" className="underline underline-offset-4 hover:text-clay">
            Írj nekünk
          </Link>
          , segítünk.
        </p>
      </section>
    </>
  );
}

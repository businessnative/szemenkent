import Image from "next/image";
import Link from "next/link";
import { BundleCard } from "@/components/BundleCard";
import { Counter } from "@/components/Counter";
import { ArrowRight, ArrowUpRight, Clock, Pin } from "@/components/Icons";
import { Marquee } from "@/components/Marquee";
import { OpenStatus } from "@/components/OpenStatus";
import { Parallax } from "@/components/Parallax";
import { ProductRail } from "@/components/ProductRail";
import { QuickLists } from "@/components/QuickLists";
import { RotatingBadge } from "@/components/RotatingBadge";
import { WasteCalculator } from "@/components/WasteCalculator";
import { bundles } from "@/lib/bundles";
import { articles } from "@/lib/journal";
import { categories, products } from "@/lib/products";
import { openingHoursDisplay, site } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Hozd, ami van otthon",
    text: "Befőttesüveg, vászonzsák, régi flakon – bármi jó. Ha üres kézzel jössz, adunk betétdíjas üveget vagy papírzacskót.",
  },
  {
    n: "02",
    title: "Mérd le üresen",
    text: "A mérleg megjegyzi az edényed súlyát, így a pénztárnál csak azt fizeted ki, ami benne van.",
  },
  {
    n: "03",
    title: "Tölts annyit, amennyi kell",
    text: "Egy marék mandula vagy három kiló zab – te döntöd el. Nincs kötelező kiszerelés, nincs fölösleg.",
  },
];

export default function HomePage() {
  const bestsellers = products.filter((p) => p.bestseller);

  return (
    <>
      {/* ───────────────────────── Hős */}
      <section className="relative -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
        <div className="wrap grid items-center gap-x-10 gap-y-12 pb-16 pt-8 md:pt-10 lg:grid-cols-12 lg:pb-20">
          <div className="relative z-10 lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-moss" data-reveal="fade">
              <span className="h-px w-10 bg-current" />
              Csomagolásmentes bolt &amp; webshop · Budapest
            </p>

            <h1 className="display mt-7 text-[clamp(3.6rem,8.9vw,8.8rem)]">
              <span className="line-mask">
                <span style={{ ["--d" as string]: "80ms" }}>Tele kamra,</span>
              </span>
              <span className="line-mask">
                <span style={{ ["--d" as string]: "220ms" }}>
                  <span className="relative inline-block">
                    <em className="text-clay">üres kuka.</em>
                    <svg
                      className="squiggle pointer-events-none absolute -bottom-[0.06em] left-0 h-[0.16em] w-full text-clay/70"
                      viewBox="0 0 300 20"
                      preserveAspectRatio="none"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M3 13 C 40 3, 70 18, 110 10 S 180 3, 215 11 S 270 16, 297 7"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        pathLength={1}
                      />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>

            <p
              className="mt-8 max-w-[34rem] text-[1.12rem] leading-relaxed text-ink/75 md:text-[1.2rem]"
              data-reveal
              style={{ ["--d" as string]: "500ms" }}
            >
              Kimért alapanyagok, tartós használati tárgyak és utántölthető háztartási szerek. Annyi,
              amennyire szükséged van – és semmi, amit utána ki kellene dobni.
            </p>

            <div
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
              data-reveal
              style={{ ["--d" as string]: "620ms" }}
            >
              <Link href="/webshop" className="btn btn-primary !px-7 !py-[1.15rem]">
                Irány a webshop <ArrowRight className="arrow" width={18} height={18} />
              </Link>
              <Link href="/bolt" className="link text-[0.98rem]">
                Gyere be a boltba
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[29rem] lg:ml-auto lg:mr-0">
              <div className="arch relative aspect-[4/5] bg-oat" data-reveal="clip">
                <Parallax speed={0.07} className="absolute inset-x-0 -inset-y-[12%]">
                  <Image
                    src="/images/editorial/hero-main.jpg"
                    alt="Üvegekben sorakozó kimért alapanyagok a bolt polcán"
                    fill
                    priority
                    sizes="(min-width: 1024px) 38vw, 90vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>

              <RotatingBadge
                text="kimérve · utántöltve · helyből · műanyag nélkül ·"
                className="absolute -left-2 bottom-[9%] h-28 w-28 sm:-left-14 sm:h-36 sm:w-36"
              />

              <div
                className="absolute -bottom-8 right-4 hidden w-40 overflow-hidden rounded-[1.4rem] border-[6px] border-paper shadow-[0_20px_50px_-20px_rgba(31,37,30,.45)] sm:block lg:-right-6"
                data-reveal
                style={{ ["--d" as string]: "500ms" }}
              >
                <div className="relative aspect-square">
                  <Image
                    src="/images/editorial/hero-detail.jpg"
                    alt="Magvak kimérése üvegbe"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap">
          <dl className="grid grid-cols-2 border-t rule md:grid-cols-4">
            {[
              { v: 320, s: "+", l: "kimért termék a boltban" },
              { v: 42, s: "", l: "hazai termelő és műhely" },
              { v: 0, s: " g", l: "műanyag a csomagjainkban" },
              { v: site.founded, s: "", l: "óta Újbudán", raw: true },
            ].map((s, i) => (
              <div
                key={s.l}
                className={`py-7 md:py-9 ${i % 2 ? "pl-6" : ""} ${i > 0 ? "md:border-l md:pl-8 rule" : ""} ${
                  i % 2 ? "border-l rule" : ""
                } ${i > 1 ? "border-t md:border-t-0 rule" : ""}`}
                data-reveal
                style={{ ["--d" as string]: `${i * 90}ms` }}
              >
                <dd className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]">
                  {s.raw ? s.v : <Counter to={s.v} suffix={s.s} />}
                </dd>
                <dt className="mt-2.5 text-[0.92rem] text-ink/70">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap">
        <QuickLists className="pb-10" />
      </div>

      {/* ───────────────────────── Futó szalag */}
      <Marquee
        className="border-y rule py-6 text-[clamp(2rem,5vw,4.2rem)] text-forest md:py-8"
        items={["kimérve", "utántöltve", "helyből", "műanyag nélkül", "szemenként"]}
      />

      {/* ───────────────────────── Csomagok */}
      <section className="bg-oat/70">
        <div className="wrap py-24 md:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-moss" data-reveal>
                Ha nem tudod, hol kezdd
              </p>
              <h2 className="display mt-5 max-w-3xl text-[clamp(2.6rem,5.6vw,4.8rem)]" data-reveal>
                Összeraktuk helyetted. Egy koppintás az egész.
              </h2>
            </div>
            <Link href="/csomagok" className="btn btn-ghost shrink-0 self-start md:self-auto" data-reveal>
              Minden csomag és ajándék <ArrowRight className="arrow" width={18} height={18} />
            </Link>
          </div>

          <ul className="mt-10 grid gap-3 md:grid-cols-3" data-reveal>
            {[
              { href: "/elso-cserem", n: "Kvíz", t: "Mi legyen az első cserém?", d: "Négy kérdés, három ajánlás" },
              { href: "/tervezo", n: "Keret-tervező", t: "Mire futja a keretemből?", d: "Beírod az összeget, kész a kosár" },
              { href: "/ajandekdoboz", n: "Ajándék", t: "Saját ajándékdoboz", d: "Te választasz, mi csomagoljuk" },
            ].map((x) => (
              <li key={x.href}>
                <Link
                  href={x.href}
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl bg-paper px-6 py-5 transition-colors hover:bg-forest hover:text-paper"
                >
                  <span>
                    <span className="eyebrow text-clay group-hover:text-honey">{x.n}</span>
                    <span className="mt-1.5 block font-display text-[1.45rem] leading-tight">{x.t}</span>
                    <span className="mt-1 block text-[0.88rem] opacity-70">{x.d}</span>
                  </span>
                  <ArrowRight className="shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
                </Link>
              </li>
            ))}
          </ul>

          <ul className="no-scrollbar -mx-[clamp(1.25rem,4vw,3.5rem)] mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3.5rem)] px-[clamp(1.25rem,4vw,3.5rem)] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {bundles
              .filter((b) => b.kind === "kezdo")
              .slice(0, 3)
              .map((b, i) => (
                <li
                  key={b.slug}
                  className="w-[82vw] max-w-[22rem] shrink-0 snap-start sm:w-auto sm:max-w-none"
                  data-reveal
                  style={{ ["--d" as string]: `${i * 90}ms` }}
                >
                  <BundleCard bundle={b} />
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* ───────────────────────── Kategóriák */}
      <section className="wrap py-24 md:py-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-moss" data-reveal>
              A polcainkról
            </p>
            <h2 className="display mt-5 max-w-3xl text-[clamp(2.6rem,6vw,5.2rem)]" data-reveal>
              Minden, ami egy háztartáshoz kell. Csak csomagolás nélkül.
            </h2>
          </div>
          <Link href="/webshop" className="btn btn-ghost shrink-0 self-start md:self-auto" data-reveal>
            Minden termék <ArrowRight className="arrow" width={18} height={18} />
          </Link>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-x-8">
          {categories.map((c, i) => (
            <li
              key={c.id}
              data-reveal
              style={{ ["--d" as string]: `${i * 110}ms` }}
              className={i % 2 ? "lg:mt-16" : ""}
            >
              <Link href={`/webshop?kategoria=${c.id}`} className="group block" data-cursor="Megnézem">
                <div className="arch relative aspect-[3/4] bg-oat">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, 46vw"
                    className="object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.07]"
                    style={{ objectPosition: c.imagePosition ?? "center" }}
                  />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" />
                  <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-paper opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight />
                  </span>
                </div>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-xs tabular-nums text-ink/45">0{i + 1}</span>
                  <h3 className="text-[1.75rem] md:text-[2.1rem]">{c.name}</h3>
                </div>
                <p className="mt-2 max-w-[22ch] text-sm leading-snug text-ink/60 md:max-w-none">{c.lead}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────────────────────── Így működik */}
      <section className="bg-oat/70">
        <div className="wrap grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="arch relative mx-auto aspect-[4/5] max-w-md bg-sand lg:mx-0" data-reveal="clip">
                <Parallax speed={0.06} className="absolute inset-x-0 -inset-y-[12%]">
                  <Image
                    src="/images/editorial/store-refill.jpg"
                    alt="Vásárló saját üvegbe tölt az adagolóból"
                    fill
                    sizes="(min-width: 1024px) 36vw, 90vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-moss" data-reveal>
              Így megy ez nálunk
            </p>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.4vw,4.8rem)]" data-reveal>
              Három mozdulat, és a kukád észre fogja venni.
            </h2>

            <ol className="mt-12 md:mt-16">
              {steps.map((s, i) => (
                <li
                  key={s.n}
                  className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t rule py-8 md:grid-cols-[5rem_1fr] md:py-10"
                  data-reveal
                  style={{ ["--d" as string]: `${i * 100}ms` }}
                >
                  <span className="font-display text-2xl italic text-clay md:text-3xl">{s.n}</span>
                  <div>
                    <h3 className="text-[1.7rem] md:text-[2.1rem]">{s.title}</h3>
                    <p className="mt-3 max-w-lg text-ink/70">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-4 rounded-[1.75rem] bg-paper p-7 md:p-9" data-reveal>
              <h3 className="text-2xl">És ha online rendelnél?</h3>
              <p className="mt-3 text-ink/70">
                Papírzacskóban vagy betétdíjas üvegben küldjük, újrahasznált dobozban, papír ragasztószalaggal.
                Budapesten bringás futár viszi, választható idősávban; az üveget a boltban, a futárnak vagy
                ingyenes címkével automatából adhatod vissza – a betét visszajár.
              </p>
              <Link href="/hogyan-mukodik" className="link mt-5 inline-block text-[0.95rem] font-medium">
                A webshop működése részletesen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Kedvencek */}
      <section className="wrap overflow-hidden py-24 md:py-36">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-moss" data-reveal>
              Amiből a legtöbb fogy
            </p>
            <h2 className="display mt-5 text-[clamp(2.6rem,6vw,5.2rem)]" data-reveal>
              A törzsvásárlók kedvencei
            </h2>
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <ProductRail products={bestsellers} />
        </div>
      </section>

      {/* ───────────────────────── Az alkalmazás */}
      <section className="wrap pb-24 md:pb-36">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-forest px-7 py-12 text-paper md:px-14 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-sage" data-reveal>
              Új · telepíthető alkalmazás
            </p>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.4vw,4.6rem)]" data-reveal>
              Kamrám: tudja, <em className="text-honey">mi fogy ki a héten.</em>
            </h2>
            <p className="mt-6 max-w-xl text-paper/75" data-reveal>
              Felveszed, mi van otthon, az alkalmazás pedig megbecsüli, mikor fogy el. Ami kiürült, egy koppintással a
              következő kosaradba kerül – fiók és regisztráció nélkül, a telefonodon.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-3 text-[0.98rem] sm:grid-cols-2" data-reveal>
              {[
                "Kamraleltár fogyásbecsléssel",
                "Üvegnyilvántartás és pultkód",
                "Receptek abból, ami otthon van",
                "Ajándéknaptár ötletekkel",
                "Adagoló a mosáshoz, takarításhoz",
                "Lakáskassza a közös rendeléshez",
              ].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-honey" />
                  {x}
                </li>
              ))}
            </ul>
            <Link href="/app" className="btn btn-light mt-10 !px-7 !py-[1.1rem]" data-reveal>
              Megnyitom az alkalmazást <ArrowRight className="arrow" width={18} height={18} />
            </Link>
          </div>

          <div className="lg:col-span-5" aria-hidden data-reveal>
            <div className="mx-auto w-[17.5rem] rounded-[2.4rem] border-[7px] border-ink bg-paper p-4 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
              <p className="font-display text-[1.3rem]">Jó estét!</p>
              <div className="mt-3 rounded-2xl border border-ink/12 p-3.5">
                <p className="font-display text-[1.05rem]">Fogyóban</p>
                {[
                  ["Zabpehely", "kb. 3 napra elég", true],
                  ["Vöröslencse", "kb. 6 napra elég", false],
                  ["Mosószóda", "kb. 2 hétre elég", false],
                ].map(([n, d, hot]) => (
                  <div key={n as string} className="mt-2.5 flex items-center justify-between gap-2 border-t border-ink/10 pt-2.5">
                    <span>
                      <span className="block text-[0.82rem] font-medium leading-tight">{n}</span>
                      <span className={`block text-[0.7rem] ${hot ? "text-clay-dark" : "text-ink/60"}`}>{d}</span>
                    </span>
                    <span className="rounded-full bg-forest px-2.5 py-1 text-[0.66rem] text-paper">Listára</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-2xl bg-oat/80 p-3.5">
                <div className="flex items-baseline justify-between">
                  <p className="font-display text-[1.05rem]">Következő kosár</p>
                  <p className="font-display text-[0.95rem] tabular-nums">9 420 Ft</p>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full w-[63%] rounded-full bg-clay" />
                </div>
                <div className="mt-3 rounded-full bg-forest py-2 text-center text-[0.72rem] text-paper">Átnézem és megrendelem</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Kiáltvány */}
      <section className="wrap pb-24 md:pb-36">
        <figure className="mx-auto max-w-5xl text-center">
          <blockquote
            className="display text-[clamp(2.1rem,5.2vw,4.6rem)] leading-[1.02]"
            data-reveal
          >
            Nem kell tökéletesen csinálni. Elég, ha sokan csináljuk –{" "}
            <em className="text-clay">szemenként.</em>
          </blockquote>
          <figcaption className="mt-8 text-sm text-ink/55" data-reveal>
            Ezzel a mondattal nyitottunk ki {site.founded}-ben, és azóta is ez van kiírva a pult fölé.
          </figcaption>
        </figure>
      </section>

      {/* ───────────────────────── Hatás */}
      <section className="relative overflow-hidden bg-forest text-paper">
        <div className="wrap grid gap-16 py-24 md:py-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-sage" data-reveal>
              Amit együtt elértünk
            </p>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.6vw,5rem)]" data-reveal>
              Egy üveg nem a világ. <em className="text-honey">Sok ezer üveg már majdnem.</em>
            </h2>
            <p className="mt-7 max-w-lg text-paper/70" data-reveal>
              Minden kimért kiló mögött ott van egy zacskó, tálca vagy flakon, ami nem készült el. A
              nyitás óta számoljuk – ez a ti eredményetek.
            </p>

            <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12">
              {[
                { v: 412000, s: "", l: "csomagolás, ami nem lett szemét" },
                { v: 18600, s: "", l: "visszahozott és újratöltött üveg" },
                { v: 6, s: " t", l: "műanyag, amit megspóroltunk" },
                { v: 19, s: "×", l: "fordul meg átlagosan egy betétdíjas üveg" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className="border-t border-paper/20 pt-5"
                  data-reveal
                  style={{ ["--d" as string]: `${i * 90}ms` }}
                >
                  <dd className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] leading-none tracking-[-0.03em]">
                    <Counter to={s.v} suffix={s.s} />
                  </dd>
                  <dt className="mt-3 max-w-[20ch] text-sm text-paper/70">{s.l}</dt>
                </div>
              ))}
            </dl>

            <details className="mt-10 max-w-lg border-t border-paper/20 text-paper/80" data-reveal>
              <summary className="flex items-center justify-between gap-4 py-4 text-[0.95rem]">
                Hogyan számoljuk?
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M5 12h14" strokeLinecap="round" />
                  <path d="M12 5v14" strokeLinecap="round" className="plus-v origin-center transition-transform duration-300" />
                </svg>
              </summary>
              <div className="space-y-3 pb-5 text-[0.9rem] leading-relaxed text-paper/75">
                <p>
                  A pénztárgép minden kimért tételnél rögzíti a súlyt. A megspórolt csomagolások számát úgy becsüljük,
                  hogy az eladott mennyiséget elosztjuk a szokásos bolti kiszerelés méretével (például 500 grammos
                  zacskóval), a tömegüket pedig darabonként átlagosan 15 grammal számoljuk.
                </p>
                <p>
                  A visszahozott üvegeket egyenként, a visszavételkor könyveljük; a fordulószám az összes kiadott és
                  a forgalomban lévő üveg hányadosa. Ez becslés, nem külső audit – a számítási táblát a boltban
                  bárkinek megmutatjuk.
                </p>
              </div>
            </details>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:self-center" data-reveal>
            <WasteCalculator />
          </div>
        </div>
      </section>

      {/* ───────────────────────── A bolt */}
      <section className="wrap py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-moss" data-reveal>
              A bolt · {site.address.district}
            </p>
            <h2 className="display mt-5 text-[clamp(2.6rem,6vw,5.2rem)]" data-reveal>
              A webshop kényelmes. <em className="text-clay">A boltnak illata van.</em>
            </h2>
          </div>
          <p className="max-w-md text-ink/70 lg:col-span-4 lg:col-start-9" data-reveal>
            Frissen pörkölt kávé, levendulás szappan, száz üveg a falon. Gyere be nézelődni, kóstolni,
            kérdezni – szívesen megmutatjuk, hogyan érdemes elkezdeni.
          </p>
        </div>

        <div className="relative mt-14 md:mt-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-oat sm:aspect-[16/10] lg:aspect-[21/10]" data-reveal="clip">
            <Parallax speed={0.05} className="absolute inset-x-0 -inset-y-[12%]">
              <Image
                src="/images/editorial/store-counter.jpg"
                alt="Csatos üvegek és vászonzsákok fatálcán a bolt ablakánál"
                fill
                sizes="(min-width: 1536px) 1300px, 94vw"
                className="object-cover"
              />
            </Parallax>
          </div>

          <div
            className="relative mx-4 -mt-24 rounded-[1.75rem] bg-paper p-7 shadow-[0_30px_80px_-40px_rgba(31,37,30,.5)] sm:mx-8 md:p-9 lg:absolute lg:bottom-8 lg:left-8 lg:mx-0 lg:mt-0 lg:w-[25rem]"
            data-reveal
          >
            <OpenStatus />
            <h3 className="mt-4 text-[1.9rem]">
              {site.address.street}
              <span className="block font-sans text-sm tracking-normal text-ink/55">
                {site.address.zip} {site.address.city}
              </span>
            </h3>
            <ul className="mt-6 space-y-2 border-t rule pt-5 text-[0.95rem]">
              {openingHoursDisplay.map((o) => (
                <li key={o.days} className="flex justify-between gap-6">
                  <span className="text-ink/65">{o.days}</span>
                  <span className="tabular-nums">{o.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <Pin width={17} height={17} /> Útvonal
              </a>
              <Link href="/bolt" className="btn btn-ghost">
                <Clock width={17} height={17} /> A boltról
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Napló */}
      <section className="wrap pb-24 md:pb-36">
        <div className="flex items-end justify-between gap-8 border-t rule pt-14 md:pt-20">
          <div>
            <p className="eyebrow text-moss" data-reveal>
              Napló
            </p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.4rem)]" data-reveal>
              Ötletek a kezdéshez
            </h2>
          </div>
          <Link href="/naplo" className="link hidden shrink-0 text-[0.95rem] md:inline" data-reveal>
            Minden bejegyzés
          </Link>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <li key={a.slug} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
              <Link href={`/naplo/${a.slug}`} className="group block" data-cursor="Elolvasom">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[1.4rem] bg-oat">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 92vw"
                    className="object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.06]"
                    style={{ objectPosition: a.imagePosition ?? "center" }}
                  />
                </div>
                <p className="mt-5 flex gap-3 text-xs text-ink/55">
                  <span className="uppercase tracking-[0.14em]">{a.category}</span>
                  <span>·</span>
                  <span>{a.ingredients ? a.readingTime : `${a.readingTime} olvasás`}</span>
                </p>
                <h3 className="mt-3 text-[1.7rem] leading-tight transition-colors group-hover:text-clay">
                  {a.title}
                </h3>
                <p className="mt-3 text-[0.95rem] text-ink/65">{a.lead}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

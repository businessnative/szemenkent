import Link from "next/link";
import { nav, openingHoursDisplay, site } from "@/lib/site";
import { categories } from "@/lib/products";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-forest text-paper">
      <div className="wrap pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-sage">Hírlevél</p>
            <h2 className="display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Havonta egy levél.
              <br />
              <em className="text-honey">Semmi szemét.</em>
            </h2>
            <p className="mt-5 max-w-md text-paper/70">
              Szezonális újdonságok, hulladékcsökkentő ötletek és a bolt hírei – annyi, amennyit jó
              szívvel elolvasol.
            </p>
            <div className="mt-8 max-w-md">
              <NewsletterForm />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <div>
              <h3 className="eyebrow !font-sans text-sage">Webshop</h3>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={`/webshop?kategoria=${c.id}`} className="text-paper/85 hover:text-paper">
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/csomagok" className="text-paper/85 hover:text-paper">
                    Csomagok és ajándék
                  </Link>
                </li>
                <li>
                  <Link href="/ajandekdoboz" className="text-paper/85 hover:text-paper">
                    Ajándékdoboz-összeállító
                  </Link>
                </li>
                <li>
                  <Link href="/webshop" className="text-paper/85 hover:text-paper">
                    Minden termék
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="eyebrow !font-sans text-sage">Szemenként</h3>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {[
                  { href: "/elso-cserem", label: "Első cserém – kvíz" },
                  { href: "/tervezo", label: "Keret-tervező" },
                  { href: "/haladasom", label: "Haladásom" },
                  { href: "/app", label: "Kamrám alkalmazás" },
                  ...nav.slice(2),
                ].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-paper/85 hover:text-paper">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/rolunk" className="text-paper/85 hover:text-paper">
                    Rólunk
                  </Link>
                </li>
                <li>
                  <Link href="/kapcsolat" className="text-paper/85 hover:text-paper">
                    Kapcsolat
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="eyebrow !font-sans text-sage">A bolt</h3>
              <address className="mt-5 space-y-3 text-[0.95rem] not-italic text-paper/85">
                <p>
                  {site.address.zip} {site.address.city},
                  <br />
                  {site.address.street}
                </p>
                <ul className="space-y-0.5 text-paper/70">
                  {openingHoursDisplay.map((o) => (
                    <li key={o.days}>
                      {o.days}: <span className="whitespace-nowrap">{o.hours}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-paper">
                    {site.phone}
                  </a>
                  <br />
                  <a href={`mailto:${site.email}`} className="hover:text-paper">
                    {site.email}
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="display pointer-events-none mt-20 select-none whitespace-nowrap text-center text-[21.5vw] leading-[0.8] text-paper/[0.07] md:mt-24"
          style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
        >
          szemenként
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-paper/15 pt-6 text-xs text-paper/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · csomagolásmentes bolt és webshop
            {site.demo && <> · bemutató oldal, a bolt és az adatai kitaláltak</>}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/aszf" className="hover:text-paper">
                ÁSZF
              </Link>
            </li>
            <li>
              <Link href="/adatkezeles" className="hover:text-paper">
                Adatkezelés
              </Link>
            </li>
            <li>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" className="hover:text-paper">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.social.facebook} target="_blank" rel="noreferrer" className="hover:text-paper">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

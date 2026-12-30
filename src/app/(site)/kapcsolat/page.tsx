import type { Metadata } from "next";
import { OpenStatus } from "@/components/OpenStatus";
import { PageHeader } from "@/components/PageHeader";
import { openingHoursDisplay, site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: "Írj, hívj vagy gyere be: a Szemenként csomagolásmentes bolt elérhetőségei és nyitvatartása.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kapcsolat"
        title={
          <>
            Írj, hívj, <em className="text-clay">vagy gyere be.</em>
          </>
        }
        lead="Kérdésed van egy termékről, viszonteladó vagy termelő vagy, esetleg csak elmondanád, mi hiányzik a polcról? Szívesen hallunk rólad."
      />

      <section className="wrap grid gap-14 pb-24 md:pb-36 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-4">
          <div>
            <h2 className="eyebrow !font-sans text-moss">A bolt</h2>
            <p className="mt-4 font-display text-[1.7rem] leading-tight">
              {site.address.zip} {site.address.city},
              <br />
              {site.address.street}
            </p>
            <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="link mt-4 inline-block text-[0.95rem]">
              Megnyitás a térképen
            </a>
          </div>
          <div>
            <h2 className="eyebrow !font-sans text-moss">Nyitvatartás</h2>
            <OpenStatus className="mt-4" />
            <ul className="mt-3 space-y-1.5 text-[0.98rem]">
              {openingHoursDisplay.map((o) => (
                <li key={o.days} className="flex justify-between gap-6 border-b rule py-2">
                  <span className="text-ink/65">{o.days}</span>
                  <span className="tabular-nums">{o.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow !font-sans text-moss">Közvetlenül</h2>
            <p className="mt-4 space-y-1 text-[1.05rem]">
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
              <br />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link mt-2 inline-block">
                {site.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="rounded-[2rem] bg-oat/70 p-7 md:p-10">
            <h2 className="text-[2.2rem]">Üzenet küldése</h2>
            <p className="mt-2 text-ink/65">Egy munkanapon belül válaszolunk.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

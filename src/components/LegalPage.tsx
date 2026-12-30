import { site } from "@/lib/site";

/** Jogi oldalak közös váza. A tartalom vázlat – élesítés előtt jogásszal véglegesítendő. */
export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { heading: string; text: string }[];
}) {
  return (
    <div className="wrap pb-24 pt-12 md:pb-36 md:pt-20">
      <div className="mx-auto max-w-[44rem]">
        <p className="eyebrow text-moss">Jogi tudnivalók</p>
        <h1 className="display mt-5 text-[clamp(2.6rem,6vw,4.6rem)]">{title}</h1>
        <p className="mt-6 rounded-2xl bg-oat/80 px-5 py-4 text-sm text-ink/70">
          Ez az oldal vázlat. A végleges szöveget a(z) {site.name} üzemeltetőjének adataival és a
          hatályos jogszabályoknak megfelelően kell kitölteni.
        </p>
        <div className="prose-sz mt-4">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

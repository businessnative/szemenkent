import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { SiteChrome } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="wrap grid min-h-[70vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow text-moss">404</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)]">
          Ez a polc <em className="text-clay">üres.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[1.1rem] text-ink/70">
          Amit keresel, az elfogyott, elköltözött, vagy sosem volt itt. A többi polc viszont tele van.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/webshop" className="btn btn-primary">
            Irány a webshop <ArrowRight className="arrow" width={18} height={18} />
          </Link>
          <Link href="/" className="btn btn-ghost">
            Vissza a főoldalra
          </Link>
        </div>
      </div>
    </section>
    </SiteChrome>
  );
}

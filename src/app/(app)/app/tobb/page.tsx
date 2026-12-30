import type { Metadata } from "next";
import Link from "next/link";
import { Screen } from "@/components/app/AppShell";

export const metadata: Metadata = { title: "Több" };

const items = [
  { href: "/app/receptek", t: "Mit főzzek ebből?", d: "Receptek abból, ami a kamrádban van" },
  { href: "/app/seged", t: "Adagoló és használati segéd", d: "Mennyi mosószóda kell? Hogyan habzik a szilárd sampon?" },
  { href: "/app/ajandeknaptar", t: "Ajándéknaptár", d: "Névnapok, alkalmak – ötlettel a keretedhez" },
  { href: "/app/kiadasok", t: "Kiadásaim", d: "Mennyit költöttél, mennyit spóroltál – letölthetően" },
  { href: "/app/cimkek", t: "Címkék az üvegeimhez", d: "Egységes, nyomtatható címkék" },
  { href: "/app/beallitasok", t: "Beállítások", d: "Háztartás mérete, allergénprofil, adatok" },
];

export default function MorePage() {
  return (
    <Screen title="Több">
      <ul className="divide-y divide-ink/10 rounded-[1.4rem] border border-ink/12">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="flex items-center justify-between gap-4 px-5 py-4 active:bg-mist/50">
              <span>
                <span className="block font-display text-[1.25rem] leading-tight">{i.t}</span>
                <span className="mt-0.5 block text-[0.9rem] text-ink/65">{i.d}</span>
              </span>
              <span aria-hidden className="text-ink/40">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="rounded-[1.4rem] bg-oat/80 p-5">
        <p className="font-display text-[1.3rem]">Tedd ki a kezdőképernyődre</p>
        <p className="mt-1.5 text-[0.92rem] text-ink/70">
          iPhone-on a megosztás gomb, majd „Főképernyőhöz adás”. Androidon a böngésző menüjében „Alkalmazás telepítése”. Innentől
          úgy nyílik, mint bármelyik alkalmazás.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center text-[0.92rem]">
        <Link href="/csomagok" className="rounded-full border border-ink/15 py-3">
          Csomagok
        </Link>
        <Link href="/ajandekdoboz" className="rounded-full border border-ink/15 py-3">
          Ajándékdoboz
        </Link>
        <Link href="/bolt" className="rounded-full border border-ink/15 py-3">
          A bolt és nyitvatartás
        </Link>
        <Link href="/kapcsolat" className="rounded-full border border-ink/15 py-3">
          Kapcsolat
        </Link>
      </div>
    </Screen>
  );
}

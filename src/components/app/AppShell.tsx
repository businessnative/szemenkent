"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { Bag, Seed } from "@/components/Icons";
import { useApp } from "./AppData";
import { Qr } from "./Qr";

const tabs = [
  { href: "/app", label: "Ma", icon: "M4 11.500 12 5l8 6.500V20H4z" },
  { href: "/app/kamra", label: "Kamra", icon: "M5 4h14v16H5zM5 10h14M5 15h14" },
  { href: "/app/lista", label: "Lista", icon: "M8 7h11M8 12h11M8 17h11M4.500 7h.010M4.500 12h.010M4.500 17h.010" },
  { href: "/app/uvegek", label: "Üvegek", icon: "M9 3h6v3H9zM8 6h8a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8a2 2 0 0 1 2-2Z" },
  { href: "/app/tobb", label: "Több", icon: "M5 12h.010M12 12h.010M19 12h.010" },
];

/** Az alkalmazás kerete: vékony felső sáv és alsó lapfülek – gyors, nagy betűs, animáció nélkül. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const { data } = useApp();
  const isTab = (href: string) => (href === "/app" ? pathname === "/app" : pathname.startsWith(href));
  const inMore = !tabs.slice(0, 4).some((t) => isTab(t.href));

  // Asztali gépen a telefonkeret belső része görög – lapváltáskor a tetejére ugrunk.
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="app-stage flex min-h-dvh w-full justify-center bg-paper md:items-center md:gap-16 md:bg-oat md:px-8 md:py-6">
      {/* Asztali gépen: mi ez, és hogyan nyitható meg telefonon */}
      <aside className="app-side hidden max-w-sm lg:block">
        <p className="eyebrow flex items-center gap-3 text-moss">
          <span className="h-px w-10 bg-current" />A Szemenként alkalmazása
        </p>
        <p className="display mt-5 text-[4.6rem]">
          Kamrám<em className="text-clay">.</em>
        </p>
        <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/75">
          Telefonra készült: megmondja, mi fogy ki a héten, számon tartja az üvegeidet, és egy koppintással összerakja a
          következő kosarad. Itt kipróbálhatod, de igazán a zsebedben van otthon.
        </p>
        <div className="mt-8 flex items-center gap-5 rounded-[1.5rem] bg-paper p-5">
          <AppQr />
          <p className="text-[0.95rem] leading-snug text-ink/75">
            <strong className="block font-medium text-ink">Nyisd meg a telefonodon</strong>
            Olvasd be a kódot, majd a böngésző menüjében válaszd a „Főképernyőhöz adás” lehetőséget.
          </p>
        </div>
        <Link href="/" className="link mt-8 inline-block text-[0.95rem]">
          Vissza a weboldalra
        </Link>
      </aside>

      <div className="app-frame relative flex min-h-dvh w-full max-w-[34rem] flex-col bg-paper md:h-[min(52rem,calc(100dvh-3rem))] md:min-h-0 md:w-[25.5rem] md:max-w-none md:overflow-hidden md:rounded-[2.75rem] md:border-[10px] md:border-ink md:shadow-[0_50px_100px_-40px_rgba(31,37,30,.55)]">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-ink/10 bg-paper/95 px-5 backdrop-blur">
          <Link href="/app" className="flex items-center gap-2" aria-label="Kamrám – kezdőképernyő">
            <Seed className="text-clay" />
            <span className="font-display text-[1.35rem] leading-none" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
              kamrám
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/webshop" className="rounded-full px-3 py-2 text-[0.9rem] text-ink/70 hover:bg-ink/5">
              Webshop
            </Link>
            <Link
              href="/kosar"
              className="flex h-10 items-center gap-2 rounded-full border border-ink/15 pl-3 pr-1.5"
              aria-label={`Kosár, ${count} tétel`}
            >
              <Bag width={17} height={17} />
              <span
                className={`grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs font-medium tabular-nums ${
                  ready && count > 0 ? "bg-clay text-paper" : "bg-ink/8 text-ink/70"
                }`}
              >
                {ready ? count : 0}
              </span>
            </Link>
          </div>
        </header>

        <main ref={mainRef} className="app-main flex-1 px-5 pb-28 pt-6 text-[1.02rem] md:overflow-y-auto md:overscroll-contain md:pb-8">
          {children}
        </main>

        <nav
          aria-label="Alkalmazás"
          className="app-nav fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[34rem] shrink-0 border-t border-ink/10 bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:static md:mx-0 md:w-full md:max-w-none md:pb-0"
        >
          <ul className="grid grid-cols-5">
            {tabs.map((t, i) => {
              const active = i === 4 ? inMore : isTab(t.href);
              const badge = t.href === "/app/lista" ? data.list.length : 0;
              return (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex flex-col items-center gap-1 py-2.5 text-[0.72rem] ${
                      active ? "text-forest" : "text-ink/55"
                    }`}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={t.icon} />
                    </svg>
                    <span className={active ? "font-medium" : ""}>{t.label}</span>
                    {badge > 0 && (
                      <span className="absolute right-[26%] top-1.5 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-clay px-1 text-[0.65rem] font-medium text-paper">
                        {badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/** QR-kód az alkalmazás címével – csak a böngészőben tudjuk, mi az. */
function AppQr() {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(`${window.location.origin}/app`), []);
  return url ? <Qr value={url} className="h-28 w-28 shrink-0 !p-2" /> : <span className="h-28 w-28 shrink-0 rounded-2xl bg-oat" />;
}

/** Közös építőelemek az alkalmazás képernyőihez. */
export function Screen({ title, lead, children, back }: { title: string; lead?: string; children: React.ReactNode; back?: boolean }) {
  return (
    <>
      {back && (
        <Link href="/app/tobb" className="mb-3 inline-block text-[0.9rem] text-ink/65">
          ← Vissza
        </Link>
      )}
      <h1 className="font-display text-[2.1rem] leading-[1.05] tracking-[-0.02em]">{title}</h1>
      {lead && <p className="mt-2 text-ink/70">{lead}</p>}
      <div className="mt-6 space-y-5">{children}</div>
    </>
  );
}

export function Card({ children, tone = "plain", className = "" }: { children: React.ReactNode; tone?: "plain" | "oat" | "forest" | "mist"; className?: string }) {
  const tones = {
    plain: "border border-ink/12",
    oat: "bg-oat/80",
    forest: "bg-forest text-paper",
    mist: "bg-mist/70",
  };
  return <section className={`rounded-[1.4rem] p-5 ${tones[tone]} ${className}`}>{children}</section>;
}

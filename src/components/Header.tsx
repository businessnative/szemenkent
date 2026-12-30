"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, shop, site } from "@/lib/site";
import { ft } from "@/lib/format";
import { useCart } from "./CartProvider";
import { Bag, Close, Menu, Search } from "./Icons";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const { count, open, ready } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className="bg-forest text-paper/90">
        <div className="wrap flex h-9 items-center justify-center gap-8 whitespace-nowrap text-[0.7rem] tracking-[0.06em] sm:text-[0.72rem] sm:tracking-[0.08em]">
          <span className="min-[360px]:hidden">Bolti átvétel mindig ingyen, minimum nélkül</span>
          <span className="hidden min-[360px]:inline md:hidden">Bolti átvétel mindig ingyen · szállítás {ft(shop.freeShippingFrom)} felett ingyenes</span>
          <span className="hidden md:inline">Ingyenes szállítás {ft(shop.freeShippingFrom)} felett</span>
          <span className="hidden opacity-40 md:inline">·</span>
          <span className="hidden md:inline">Bolti átvétel mindig ingyen, minimum nélkül</span>
          <span className="hidden opacity-40 lg:inline">·</span>
          <span className="hidden lg:inline">0 g műanyag a csomagban</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled
            ? "bg-paper/85 shadow-[0_1px_0_0_rgba(31,37,30,.08)] backdrop-blur-md"
            : "bg-paper/0"
        }`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
          <Logo />

          <nav aria-label="Fő navigáció" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.94rem] xl:gap-9">
              {nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative py-2"
                    >
                      {item.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-out-expo ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/app"
              className="hidden h-11 items-center rounded-full bg-honey/30 px-4 text-[0.9rem] transition-colors hover:bg-honey/60 xl:flex"
            >
              Kamrám app
            </Link>
            <Link
              href="/webshop?keres=1"
              className="hidden h-11 w-11 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink sm:grid"
              aria-label="Keresés a webshopban"
            >
              <Search width={18} height={18} />
            </Link>
            <button
              type="button"
              id="cart-button"
              onClick={open}
              className="group flex h-11 items-center gap-1.5 rounded-full border border-ink/15 pl-3 pr-1.5 text-sm transition-colors hover:border-ink min-[360px]:gap-2.5 min-[360px]:pl-4"
              aria-label={`Kosár megnyitása, ${count} tétel`}
            >
              <Bag width={18} height={18} />
              <span className="hidden sm:inline">Kosár</span>
              <span
                className={`cart-count grid h-8 min-w-8 place-items-center rounded-full px-2 text-xs font-medium tabular-nums transition-colors ${
                  ready && count > 0 ? "bg-clay text-paper" : "bg-ink/8 text-ink/70"
                }`}
              >
                {ready ? count : 0}
              </span>
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Menü megnyitása"
              aria-expanded={menuOpen}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {/* Mobil menü */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-forest text-paper transition-[clip-path,visibility] duration-700 ease-out-expo lg:hidden ${
          menuOpen ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menü"
        aria-hidden={!menuOpen}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between" style={{ ["--seed-line" as string]: "#2b382a" }}>
          <Logo />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-paper/25"
            onClick={() => setMenuOpen(false)}
            aria-label="Menü bezárása"
            tabIndex={menuOpen ? 0 : -1}
          >
            <Close />
          </button>
        </div>
        <nav className="wrap flex flex-1 flex-col justify-center" aria-label="Mobil navigáció">
          <ul className="space-y-1">
            {[
              ...nav,
              { href: "/app", label: "Kamrám app" },
              { href: "/rolunk", label: "Rólunk" },
              { href: "/kapcsolat", label: "Kapcsolat" },
            ].map(
              (item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <Link
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    className="display block py-1 text-[2.25rem] transition-transform duration-700 ease-out-expo"
                    style={{
                      transform: menuOpen ? "none" : "translateY(110%)",
                      transitionDelay: menuOpen ? `${120 + i * 55}ms` : "0ms",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="wrap pb-10 text-sm text-paper/70">
          <p>
            {site.address.zip} {site.address.city}, {site.address.street}
          </p>
          <p className="mt-1">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "./CartProvider";
import { Check } from "./Icons";

/** Rövid visszajelzés kosárba tételkor – nem takarja ki az oldalt, mint egy felugró panel. */
export function CartToast() {
  const { notice, dismissNotice, open, isOpen } = useCart();

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(dismissNotice, 4200);
    return () => window.clearTimeout(id);
  }, [notice, dismissNotice]);

  const visible = Boolean(notice) && !isOpen;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[45] flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:justify-end sm:px-8 sm:pb-8"
      aria-live="polite"
    >
      <div
        key={notice?.id}
        className={`pointer-events-auto flex w-full max-w-sm items-center gap-3.5 rounded-full bg-forest py-2 pl-2 pr-2.5 text-paper shadow-[0_24px_60px_-24px_rgba(31,37,30,.7)] transition-all duration-500 ease-out-expo ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <span className="toast-check grid h-10 w-10 shrink-0 place-items-center rounded-full bg-clay">
          <Check width={18} height={18} strokeWidth={2} />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[0.95rem] font-medium">{notice?.title}</span>
          <span className="block truncate text-xs text-paper/65">{notice?.detail}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            dismissNotice();
            open();
          }}
          className="shrink-0 rounded-full bg-paper/10 px-4 py-2.5 text-sm transition-colors hover:bg-paper hover:text-forest"
          tabIndex={visible ? 0 : -1}
        >
          Kosár
        </button>
        <Link
          href="/penztar"
          onClick={dismissNotice}
          className="hidden shrink-0 rounded-full bg-paper px-4 py-2.5 text-sm text-forest transition-colors hover:bg-honey min-[420px]:block"
          tabIndex={visible ? 0 : -1}
        >
          Pénztár
        </Link>
      </div>
    </div>
  );
}

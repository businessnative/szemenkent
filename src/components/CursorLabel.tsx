"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Egeret követő feliratos buborék: bármely [data-cursor="Szöveg"] elem fölött
 * megjelenik. Csak egérrel (finom mutatóval) használt eszközökön aktív.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let active = false;

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = active || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const host = (e.target as Element | null)?.closest?.("[data-cursor]");
      // gombok fölött (pl. gyors kosárba tétel) a buborék eltűnik, hogy ne takarjon
      const blocked = (e.target as Element | null)?.closest?.("button, [data-cursor-off]");
      const next = host && !blocked ? host.getAttribute("data-cursor") : null;
      if (next && !active) {
        x = tx;
        y = ty;
      }
      active = Boolean(next);
      setLabel(next);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const hide = () => {
      active = false;
      setLabel(null);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", hide);
      document.removeEventListener("pointerleave", hide);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[70] will-change-transform">
      <div
        className={`-ml-11 -mt-11 grid h-[5.5rem] w-[5.5rem] place-items-center rounded-full bg-clay text-center text-[0.72rem] font-medium uppercase leading-tight tracking-[0.12em] text-paper transition-[transform,opacity] duration-500 ease-out-expo ${
          label ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
      >
        {label}
      </div>
    </div>
  );
}

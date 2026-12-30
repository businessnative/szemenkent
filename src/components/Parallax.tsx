"use client";

import { useEffect, useRef } from "react";

/** A gyerek elemet a görgetéssel arányosan, finoman eltolja. */
export function Parallax({
  children,
  speed = 0.12,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.parentElement!.getBoundingClientRect();
      // Csak a képernyő közelében mozdul: a határon túl a szélső értéknél megáll,
      // így a kép sosem csúszik ki a keretéből.
      const limit = window.innerHeight / 2 + rect.height / 2;
      const raw = rect.top + rect.height / 2 - window.innerHeight / 2;
      const centre = Math.max(-limit, Math.min(limit, raw));
      el.style.transform = `translate3d(0, ${(-centre * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

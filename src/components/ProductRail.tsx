"use client";

import { useRef } from "react";
import type { Product } from "@/lib/products";
import { ArrowRight } from "./Icons";
import { ProductCard } from "./ProductCard";

/** Vízszintesen görgethető terméksor, nyilakkal. */
export function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : 320;
    el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={ref}
        className="no-scrollbar -mx-[clamp(1.25rem,4vw,3.5rem)] snap-x snap-mandatory overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3.5rem)] px-[clamp(1.25rem,4vw,3.5rem)]"
      >
        <ul className="flex w-max gap-6">
          {products.map((p, i) => (
            <li
              key={p.slug}
              className="w-[68vw] max-w-[19.5rem] shrink-0 snap-start sm:w-[19.5rem]"
              data-reveal
              style={{ ["--d" as string]: `${Math.min(i, 5) * 70}ms` }}
            >
              <ProductCard product={p} sizes="320px" />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 hidden justify-end gap-3 md:flex">
        <button
          type="button"
          onClick={() => scroll(-1)}
          className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          aria-label="Előző termékek"
        >
          <ArrowRight className="rotate-180" width={18} height={18} />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          aria-label="Következő termékek"
        >
          <ArrowRight width={18} height={18} />
        </button>
      </div>
    </div>
  );
}

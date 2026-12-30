"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useRef, useState } from "react";
import { packagingOptions, type Product } from "@/lib/products";
import { ft, portionPrice, qty, unitPriceLabel } from "@/lib/format";
import { flyToCart } from "@/lib/fly";
import { useCart } from "./CartProvider";
import { FavouriteButton } from "./FavouriteButton";
import { Check, Plus } from "./Icons";

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const amountLabel = qty(product.defaultQty, product.unit);
  const perPortion = portionPrice(product);
  const portionLabel = product.portion?.label ?? product.uses?.label;

  const quickAdd = () => {
    add(product.slug, product.defaultQty, packagingOptions(product)[0]);
    flyToCart(frame.current);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group relative flex flex-col">
      <div className="relative" ref={frame}>
        <Link
          href={`/webshop/${product.slug}`}
          className="block"
          aria-label={product.name}
          data-cursor="Megnézem"
        >
          {/* A kép az oldalváltáskor „átúszik” a termékoldal nagy képébe. */}
          <ViewTransition name={`termek-${product.slug}`} share="morph" default="none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-oat">
              <Image
                src={product.image}
                alt=""
                fill
                sizes={sizes}
                priority={priority}
                className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06]"
                style={{ objectPosition: product.imagePosition ?? "center" }}
              />
            </div>
          </ViewTransition>
        </Link>

        {product.badges[0] && (
          <span className="badge pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-4.75rem)] truncate">
            {product.badges[0]}
          </span>
        )}

        <FavouriteButton
          slug={product.slug}
          name={product.name}
          className="absolute right-3 top-3 h-10 w-10 bg-paper/85 opacity-100 backdrop-blur-sm transition-opacity duration-300 sm:opacity-0 sm:focus-visible:opacity-100 sm:group-hover:opacity-100 sm:aria-pressed:opacity-100"
        />

        <button
          type="button"
          onClick={quickAdd}
          aria-label={`${product.name} – ${amountLabel} a kosárba`}
          className={`absolute bottom-3 right-3 flex h-11 items-center overflow-hidden rounded-full shadow-[0_6px_20px_-8px_rgba(31,37,30,.5)] transition-colors duration-500 ease-out-expo ${
            added ? "bg-clay text-paper" : "bg-paper text-ink hover:bg-forest hover:text-paper"
          }`}
        >
          {/* Egérrel a gomb kinyílik, és megmutatja, mennyit tesz a kosárba. */}
          <span className="hidden max-w-0 whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-500 ease-out-expo group-hover:max-w-28 group-hover:pl-4 group-hover:opacity-100 [@media(hover:hover)]:block">
            {added ? "Kosárban" : amountLabel}
          </span>
          <span className="grid h-11 w-11 shrink-0 place-items-center">
            {added ? <Check width={18} height={18} /> : <Plus width={18} height={18} />}
          </span>
        </button>
      </div>

      <div className="mt-4 min-w-0">
        <h3 className="text-[1.3rem] leading-tight">
          <Link href={`/webshop/${product.slug}`} className="transition-colors hover:text-clay">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[0.92rem] leading-snug text-ink/70">{product.short}</p>
      </div>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5 text-[0.98rem] font-medium tabular-nums">
        {unitPriceLabel(product)}
        <span className="text-[0.82rem] font-normal text-ink/60 [@media(hover:hover)]:hidden">
          + gomb: {amountLabel}
        </span>
      </p>
      {perPortion !== null && portionLabel && (
        <p className="mt-1 text-[0.82rem] text-ink/65">
          kb. {ft(perPortion)} egy {portionLabel}
        </p>
      )}
    </article>
  );
}

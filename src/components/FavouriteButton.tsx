"use client";

import type { Packaging } from "@/lib/products";
import { Heart } from "./Icons";
import { useLists } from "./ListsProvider";

export function FavouriteButton({
  slug,
  name,
  amount,
  packaging,
  className = "",
  withLabel = false,
}: {
  slug: string;
  name: string;
  amount?: number;
  packaging?: Packaging;
  className?: string;
  withLabel?: boolean;
}) {
  const { isFavourite, toggleFavourite, ready } = useLists();
  const active = ready && isFavourite(slug);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `${name} törlése az alaplistáról` : `${name} az alaplistára`}
      onClick={() => toggleFavourite(slug, amount, packaging)}
      className={`heart inline-flex items-center justify-center gap-2 rounded-full transition-colors ${
        active ? "text-clay" : "text-ink/70 hover:text-clay"
      } ${className}`}
    >
      <Heart width={18} height={18} fill={active ? "currentColor" : "none"} />
      {withLabel && <span className="text-sm">{active ? "Az alaplistádon van" : "Alaplistára teszem"}</span>}
    </button>
  );
}

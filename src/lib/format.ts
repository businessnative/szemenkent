import type { Product } from "./products";
import { shop } from "./site";

/**
 * Ezres tagolás nem törő szóközzel: 2 490, 13 900, 412 000.
 * Szándékosan nem Intl-t használunk: a szerver és a böngésző ICU-adatai
 * eltérhetnek, ami hidratálási hibát okozna.
 */
export function group(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/** 12 490 Ft */
export function ft(value: number): string {
  return `${group(value)} Ft`;
}

/** Tizedes törtek magyarul: 1,5 – legfeljebb a megadott számú tizedessel. */
export function decimal(value: number, digits = 2): string {
  return String(Number(value.toFixed(digits))).replace(".", ",");
}

/** Mennyiség emberi formában: 250 g, 1,5 kg, 750 ml, 1 l, 2 db. */
export function qty(value: number, unit: Product["unit"]): string {
  if (unit === "db") return `${value} db`;
  const big = unit === "g" ? "kg" : "l";
  if (value >= 1000) return `${decimal(value / 1000)} ${big}`;
  return `${value} ${unit}`;
}

export function unitPriceLabel(p: Product): string {
  if (p.unit === "db") return ft(p.price);
  return `${ft(p.price)} / ${p.unit === "g" ? "kg" : "l"}`;
}

/** Mennyiségi kedvezmény százalékban az adott mennyiségnél (darabos terméknél nincs). */
export function tierPercent(p: Product, amount: number): number {
  if (p.unit === "db") return 0;
  return shop.tiers.find((t) => amount >= t.from)?.percent ?? 0;
}

export function linePrice(p: Product, amount: number): number {
  if (p.unit === "db") return p.price * amount;
  return Math.round(((p.price * amount) / 1000) * (1 - tierPercent(p, amount) / 100));
}

/** Egy adag (főzés, mosás, hajmosás…) ára, ha a termékhez tartozik adagméret. */
export function portionPrice(p: Product): number | null {
  if (p.portion) return Math.round((p.price * p.portion.amount) / 1000);
  if (p.uses) return Math.round(p.price / p.uses.count);
  return null;
}

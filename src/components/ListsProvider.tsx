"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, packagingOptions } from "@/lib/products";
import type { CartItem } from "./CartProvider";

/**
 * Az „alaplista” (kedvencek) és a korábbi rendelések – fiók nélkül, ezen az
 * eszközön tárolva. Az alaplista megjegyzi a szokásos mennyiséget is, így
 * egy koppintással újra kosárba tehető.
 */

export interface PastOrder {
  number: string;
  date: string;
  total: number;
  items: CartItem[];
  /** Átvételi mód és idősáv – az alkalmazás átvételi kártyája használja. */
  shipping?: string;
  slot?: string | null;
}

interface ListsContextValue {
  ready: boolean;
  favourites: CartItem[];
  isFavourite: (slug: string) => boolean;
  toggleFavourite: (slug: string, amount?: number, packaging?: CartItem["packaging"]) => void;
  orders: PastOrder[];
  rememberOrder: (order: PastOrder) => void;
}

const FAV_KEY = "szemenkent-alaplista-v1";
const ORDERS_KEY = "szemenkent-rendelesek-v1";
const ListsContext = createContext<ListsContextValue | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ListsProvider({ children }: { children: React.ReactNode }) {
  const [favourites, setFavourites] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<PastOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setFavourites(read<CartItem[]>(FAV_KEY, []).filter((f) => getProduct(f.slug)));
    setOrders(read<PastOrder[]>(ORDERS_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(FAV_KEY, JSON.stringify(favourites));
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      /* privát módban nem mentünk */
    }
  }, [favourites, orders, ready]);

  const toggleFavourite = useCallback<ListsContextValue["toggleFavourite"]>((slug, amount, packaging) => {
    const product = getProduct(slug);
    if (!product) return;
    setFavourites((prev) =>
      prev.some((f) => f.slug === slug)
        ? prev.filter((f) => f.slug !== slug)
        : [
            ...prev,
            {
              slug,
              amount: amount ?? product.defaultQty,
              packaging: packaging ?? packagingOptions(product)[0],
            },
          ],
    );
  }, []);

  const rememberOrder = useCallback((order: PastOrder) => {
    setOrders((prev) => [order, ...prev.filter((o) => o.number !== order.number)].slice(0, 5));
  }, []);

  const value = useMemo<ListsContextValue>(
    () => ({
      ready,
      favourites,
      isFavourite: (slug) => favourites.some((f) => f.slug === slug),
      toggleFavourite,
      orders,
      rememberOrder,
    }),
    [ready, favourites, toggleFavourite, orders, rememberOrder],
  );

  return <ListsContext.Provider value={value}>{children}</ListsContext.Provider>;
}

export function useLists(): ListsContextValue {
  const ctx = useContext(ListsContext);
  if (!ctx) throw new Error("useLists csak ListsProvider-en belül használható");
  return ctx;
}

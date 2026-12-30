"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { containers, getProduct, type Packaging, type Product } from "@/lib/products";
import { linePrice, qty } from "@/lib/format";

export interface CartItem {
  slug: string;
  amount: number;
  packaging: Packaging;
}

export interface CartLine extends CartItem {
  key: string;
  product: Product;
  price: number;
  jars: number;
  deposit: number;
  containerLabel: string;
}

export interface CartNotice {
  id: number;
  title: string;
  detail: string;
}

interface CartContextValue {
  ready: boolean;
  /** Az utoljára kosárba tett tétel – ebből lesz a visszajelző buborék. */
  notice: CartNotice | null;
  dismissNotice: () => void;
  /** Több tétel hozzáadása egyszerre (csomagok, újrarendelés). */
  addMany: (items: CartItem[], title: string) => void;
  lines: CartLine[];
  count: number;
  subtotal: number;
  deposit: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (slug: string, amount: number, packaging: Packaging) => void;
  setAmount: (key: string, amount: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const STORAGE_KEY = "szemenkent-kosar-v1";
const CartContext = createContext<CartContextValue | null>(null);

const keyOf = (i: CartItem) => `${i.slug}:${i.packaging}`;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [notice, setNotice] = useState<CartNotice | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => getProduct(i.slug)));
      }
    } catch {
      /* üres kosárral indulunk */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* privát módban nem mentünk */
    }
  }, [items, ready]);

  const merge = (prev: CartItem[], item: CartItem): CartItem[] => {
    const product = getProduct(item.slug);
    if (!product) return prev;
    const k = keyOf(item);
    if (prev.some((i) => keyOf(i) === k)) {
      return prev.map((i) =>
        keyOf(i) === k ? { ...i, amount: Math.min(product.max, i.amount + item.amount) } : i,
      );
    }
    return [...prev, { ...item, amount: Math.min(product.max, item.amount) }];
  };

  const add = useCallback((slug: string, amount: number, packaging: Packaging) => {
    const product = getProduct(slug);
    if (!product) return;
    setItems((prev) => merge(prev, { slug, amount, packaging }));
    setNotice({ id: Date.now(), title: product.name, detail: `${qty(amount, product.unit)} a kosárban` });
  }, []);

  const addMany = useCallback((list: CartItem[], title: string) => {
    const valid = list.filter((i) => getProduct(i.slug));
    if (!valid.length) return;
    setItems((prev) => valid.reduce(merge, prev));
    setNotice({ id: Date.now(), title, detail: `${valid.length} tétel a kosárban` });
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  const setAmount = useCallback((key: string, amount: number) => {
    setItems((prev) =>
      prev.flatMap((i) => {
        if (keyOf(i) !== key) return [i];
        const product = getProduct(i.slug)!;
        if (amount < product.min) return [];
        return [{ ...i, amount: Math.min(product.max, amount) }];
      }),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => keyOf(i) !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = items.flatMap((i) => {
      const product = getProduct(i.slug);
      if (!product) return [];
      return [
        {
          ...i,
          key: keyOf(i),
          product,
          price: linePrice(product, i.amount),
          ...(() => {
            const c = containers(product, i.amount, i.packaging);
            return { jars: c.count, deposit: c.count * c.each, containerLabel: c.label };
          })(),
        },
      ];
    });
    return {
      ready,
      lines,
      count: lines.length,
      subtotal: lines.reduce((s, l) => s + l.price, 0),
      deposit: lines.reduce((s, l) => s + l.deposit, 0),
      isOpen,
      notice,
      dismissNotice,
      addMany,
      open,
      close,
      add,
      setAmount,
      remove,
      clear,
    };
  }, [items, ready, isOpen, notice, dismissNotice, addMany, open, close, add, setAmount, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart csak CartProvider-en belül használható");
  return ctx;
}

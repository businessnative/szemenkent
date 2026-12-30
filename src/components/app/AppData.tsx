"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { APP_KEY, emptyData, type AppData, type ListItem, type PantryItem } from "@/lib/app";
import { getProduct, packagingOptions } from "@/lib/products";

interface AppContextValue {
  ready: boolean;
  data: AppData;
  update: (fn: (d: AppData) => AppData) => void;
  /** Kamratétel felvétele vagy feltöltése. */
  fill: (slug: string, amount?: number) => void;
  /** „Elfogyott”: nullázza a kamrában, és felírja a következő kosárba. */
  ranOut: (slug: string) => void;
  toList: (slug: string, amount?: number) => void;
  removeFromList: (slug: string) => void;
  inList: (slug: string) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(emptyData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(APP_KEY);
      if (raw) setData({ ...emptyData, ...(JSON.parse(raw) as Partial<AppData>) });
    } catch {
      /* üres adatokkal indulunk */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(APP_KEY, JSON.stringify(data));
    } catch {
      /* privát módban nem mentünk */
    }
  }, [data, ready]);

  const update = useCallback((fn: (d: AppData) => AppData) => setData(fn), []);

  const listEntry = (slug: string, amount?: number): ListItem | null => {
    const p = getProduct(slug);
    if (!p) return null;
    return { slug, amount: amount ?? p.defaultQty, packaging: packagingOptions(p)[0] };
  };

  const fill = useCallback((slug: string, amount?: number) => {
    const p = getProduct(slug);
    if (!p) return;
    setData((d) => {
      const existing = d.pantry.find((i) => i.slug === slug);
      const qty = amount ?? existing?.full ?? p.defaultQty;
      const item: PantryItem = {
        slug,
        amount: qty,
        full: Math.max(qty, amount ? 0 : (existing?.full ?? 0)),
        updatedAt: new Date().toISOString(),
        pace: existing?.pace ?? "atlagosan",
      };
      return {
        ...d,
        pantry: existing ? d.pantry.map((i) => (i.slug === slug ? item : i)) : [...d.pantry, item],
        list: d.list.filter((l) => l.slug !== slug),
      };
    });
  }, []);

  const toList = useCallback((slug: string, amount?: number) => {
    setData((d) => {
      if (d.list.some((l) => l.slug === slug)) return d;
      const fromPantry = d.pantry.find((i) => i.slug === slug)?.full;
      const entry = listEntry(slug, amount ?? fromPantry);
      return entry ? { ...d, list: [...d.list, entry] } : d;
    });
  }, []);

  const ranOut = useCallback((slug: string) => {
    setData((d) => {
      const pantry = d.pantry.map((i) =>
        i.slug === slug ? { ...i, amount: 0, updatedAt: new Date().toISOString() } : i,
      );
      if (d.list.some((l) => l.slug === slug)) return { ...d, pantry };
      const entry = listEntry(slug, d.pantry.find((i) => i.slug === slug)?.full);
      return { ...d, pantry, list: entry ? [...d.list, entry] : d.list };
    });
  }, []);

  const removeFromList = useCallback((slug: string) => {
    setData((d) => ({ ...d, list: d.list.filter((l) => l.slug !== slug) }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      ready,
      data,
      update,
      fill,
      ranOut,
      toList,
      removeFromList,
      inList: (slug) => data.list.some((l) => l.slug === slug),
    }),
    [ready, data, update, fill, ranOut, toList, removeFromList],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp csak az alkalmazás keretén belül használható");
  return ctx;
}

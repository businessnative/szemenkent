"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { Check } from "@/components/Icons";
import { STAMPS_FOR_REWARD } from "@/lib/app";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
};

/**
 * A pultnál mutatott QR-kód ide hoz. A kód csak aznap és eszközönként egyszer
 * érvényes – valódi hitelesítéshez szerveroldali ellenőrzés kell majd.
 */
export function Stamp() {
  const { ready, data, update } = useApp();
  const [state, setState] = useState<"wait" | "ok" | "used" | "bad">("wait");

  useEffect(() => {
    if (!ready || state !== "wait") return;
    const token = new URLSearchParams(window.location.hash.slice(1)).get("t") ?? "";
    if (!/^\d{8}-[a-z0-9]{5,}$/.test(token) || !token.startsWith(today())) return setState("bad");
    if (data.usedTokens.includes(token)) return setState("used");
    update((d) => ({ ...d, stamps: d.stamps + 1, usedTokens: [...d.usedTokens.slice(-30), token] }));
    setState("ok");
  }, [ready, state, data.usedTokens, update]);

  return (
    <Screen title="Utántöltő-kártya">
      <Card tone={state === "ok" ? "forest" : "oat"}>
        {state === "ok" && (
          <>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-honey text-ink">
              <Check width={22} height={22} strokeWidth={2.2} />
            </span>
            <p className="mt-4 font-display text-[1.8rem] leading-tight">Megvan a pecsét!</p>
            <p className="mt-2 text-paper/80">
              {data.stamps % STAMPS_FOR_REWARD === 0
                ? "Ez volt a tizedik: a következő töltésed ajándék."
                : `Még ${STAMPS_FOR_REWARD - (data.stamps % STAMPS_FOR_REWARD)} töltés, és jön az ajándék.`}
            </p>
          </>
        )}
        {state === "used" && <p>Ezt a kódot már beolvastad. Egy vásárlás egy pecsét.</p>}
        {state === "bad" && <p>Ez a kód nem érvényes vagy lejárt. Kérj újat a pultnál.</p>}
        {state === "wait" && <p>Egy pillanat…</p>}
      </Card>
      <Link href="/app/uvegek" className="btn btn-primary w-full">
        Megnézem a kártyámat
      </Link>
    </Screen>
  );
}

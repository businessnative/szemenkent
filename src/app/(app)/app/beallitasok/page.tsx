"use client";

import { useState } from "react";
import { useApp } from "@/components/app/AppData";
import { Card, Screen } from "@/components/app/AppShell";
import { Minus, Plus } from "@/components/Icons";
import { APP_KEY, emptyData } from "@/lib/app";
import { CROSS_CONTACT, type Allergen } from "@/lib/products";

const ALL: Allergen[] = ["glutén", "diófélék"];

export default function SettingsPage() {
  const { ready, data, update } = useApp();
  const [confirm, setConfirm] = useState(false);
  if (!ready) return <div className="min-h-[60vh]" />;

  return (
    <Screen title="Beállítások" back>
      <Card>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-[1.3rem]">Háztartás mérete</h2>
            <p className="mt-0.5 text-[0.9rem] text-ink/65">Ebből becsüljük a fogyást.</p>
          </div>
          <div className="inline-flex items-center rounded-full border border-ink/15">
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30" disabled={data.people <= 1} onClick={() => update((d) => ({ ...d, people: d.people - 1 }))} aria-label="Kevesebb fő">
              <Minus width={16} height={16} />
            </button>
            <span className="min-w-12 text-center font-medium tabular-nums">{data.people} fő</span>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-30" disabled={data.people >= 8} onClick={() => update((d) => ({ ...d, people: d.people + 1 }))} aria-label="Több fő">
              <Plus width={16} height={16} />
            </button>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-[1.3rem]">Családi allergénprofil</h2>
        <p className="mt-0.5 text-[0.9rem] text-ink/65">Amit bejelölsz, arra a kamrában és a listán figyelmeztetünk.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ALL.map((a) => {
            const on = data.allergens.includes(a);
            return (
              <button
                key={a}
                type="button"
                aria-pressed={on}
                className="chip capitalize"
                onClick={() => update((d) => ({ ...d, allergens: on ? d.allergens.filter((x) => x !== a) : [...d.allergens, a] }))}
              >
                {a}
              </button>
            );
          })}
        </div>
        {data.allergens.length > 0 && <p className="mt-4 text-[0.86rem] text-ink/65">{CROSS_CONTACT}</p>}
      </Card>

      <Card tone="oat">
        <h2 className="font-display text-[1.3rem]">Az adataid</h2>
        <p className="mt-1.5 text-[0.92rem] text-ink/70">
          Minden, amit itt felveszel – a kamrád, a listád, az üvegeid, az alkalmak –, kizárólag ezen a telefonon van. Nincs fiók, nem
          küldjük el sehová. Ha törlöd a böngésző adatait vagy telefont váltasz, elvész.
        </p>
        {confirm ? (
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              className="flex-1 rounded-full bg-clay py-3 text-paper"
              onClick={() => {
                update(() => emptyData);
                try {
                  window.localStorage.removeItem(APP_KEY);
                } catch {
                  /* nincs mit törölni */
                }
                setConfirm(false);
              }}
            >
              Igen, törlöm
            </button>
            <button type="button" className="flex-1 rounded-full border border-ink/15 py-3" onClick={() => setConfirm(false)}>
              Mégsem
            </button>
          </div>
        ) : (
          <button type="button" className="mt-4 text-[0.92rem] text-clay-dark underline underline-offset-4" onClick={() => setConfirm(true)}>
            Minden alkalmazásadat törlése
          </button>
        )}
      </Card>
    </Screen>
  );
}

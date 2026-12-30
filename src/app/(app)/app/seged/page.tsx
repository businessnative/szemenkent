"use client";

import { useState } from "react";
import { Card, Screen } from "@/components/app/AppShell";
import { washDose } from "@/lib/app";
import { products } from "@/lib/products";

type Hardness = "lagy" | "kozepes" | "kemeny";
type Load = "fel" | "teli";
type Dirt = "enyhe" | "atlagos" | "eros";

function Choice<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map(([v, l]) => (
          <button key={v} type="button" role="radio" aria-checked={value === v} className="chip chip-on-oat" onClick={() => onChange(v)}>
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

const never = [
  ["Ecet + klóros szer (hypo)", "Mérgező klórgáz keletkezik. Soha, még egymás után sem öblítés nélkül."],
  ["Ecet + mosószóda egyszerre", "Semlegesítik egymást: habzik, de nem tisztít. Külön lépésben használd őket."],
  ["Citromsav vagy ecet márványon, mészkövön", "Megmarja a követ; ezekhez semleges szappanos víz való."],
  ["Mosószóda gyapjún, selymen, alumíniumon", "A lúg tönkreteszi a szálat, az alumíniumot elszínezi."],
];

export default function HelperPage() {
  const [hardness, setHardness] = useState<Hardness>("kemeny");
  const [load, setLoad] = useState<Load>("teli");
  const [dirt, setDirt] = useState<Dirt>("atlagos");
  const dose = washDose(hardness, load, dirt);
  const cards = products.filter((p) => p.howTo);

  return (
    <Screen title="Adagoló és segéd" lead="Szemre mindenki túladagol. Itt megnézheted, mennyi kell valójában." back>
      <Card tone="oat">
        <h2 className="font-display text-[1.45rem]">Mosás</h2>
        <div className="mt-4 space-y-4">
          <Choice label="Vízkeménység" value={hardness} onChange={setHardness} options={[["lagy", "Lágy"], ["kozepes", "Közepes"], ["kemeny", "Kemény (Budapest nagy része)"]]} />
          <Choice label="Mennyi ruha?" value={load} onChange={setLoad} options={[["fel", "Fél dob"], ["teli", "Teli dob (4–5 kg)"]]} />
          <Choice label="Mennyire koszos?" value={dirt} onChange={setDirt} options={[["enyhe", "Enyhén"], ["atlagos", "Átlagosan"], ["eros", "Erősen"]]} />
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-ink/10 pt-5 text-center">
          <div className="rounded-2xl bg-paper p-3">
            <dd className="font-display text-[1.9rem] leading-none tabular-nums">{dose.detergent} ml</dd>
            <dt className="mt-1.5 text-[0.8rem] text-ink/65">folyékony mosószer</dt>
          </div>
          <div className="rounded-2xl bg-paper p-3">
            <dd className="font-display text-[1.9rem] leading-none tabular-nums">{dose.soda} ek</dd>
            <dt className="mt-1.5 text-[0.8rem] text-ink/65">mosószóda mellé</dt>
          </div>
          <div className="rounded-2xl bg-paper p-3">
            <dd className="font-display text-[1.9rem] leading-none tabular-nums">{dose.citric} ek</dd>
            <dt className="mt-1.5 text-[0.8rem] text-ink/65">citromsav öblítőnek</dt>
          </div>
        </dl>
        <p className="mt-3 text-[0.86rem] text-ink/65">
          ek = evőkanál, kb. 15 g. Ha csak mosószódával és mosódióval mosol: {String(dose.sodaOnly).replace(".", ",")} evőkanál mosószóda a
          dobba, 5–6 fél mosódió vászonzsákban.
        </p>
      </Card>

      <Card>
        <h2 className="font-display text-[1.45rem]">Amit soha ne keverj</h2>
        <ul className="mt-3 divide-y divide-ink/10">
          {never.map(([t, d]) => (
            <li key={t} className="py-3">
              <p className="font-medium leading-tight text-clay-dark">{t}</p>
              <p className="mt-1 text-[0.92rem] text-ink/70">{d}</p>
            </li>
          ))}
        </ul>
      </Card>

      <h2 className="pt-2 font-display text-[1.45rem]">Hogyan használd</h2>
      {cards.map((p) => (
        <details key={p.slug} className="rounded-[1.4rem] border border-ink/12 px-5">
          <summary className="flex items-center justify-between gap-4 py-4 font-display text-[1.2rem]">
            {p.name}
            <span aria-hidden className="text-ink/40">
              +
            </span>
          </summary>
          <ol className="space-y-3 pb-5">
            {p.howTo!.map((s, i) => (
              <li key={i} className="flex gap-3.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest font-display text-sm text-paper">{i + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </Screen>
  );
}

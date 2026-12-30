"use client";

import { useState } from "react";
import { decimal, group } from "@/lib/format";

const GRAMS_PER_PACK = 15;

/**
 * Egyszerű, átlátható számoló: heti kiváltott csomagolás × 52 hét.
 * A súlybecslés darabonként 15 g-mal számol (zacskó, tálca, flakon átlaga).
 */
export function WasteCalculator() {
  const [perWeek, setPerWeek] = useState(8);
  const [people, setPeople] = useState(2);

  const packs = perWeek * people * 52;
  const kg = (packs * GRAMS_PER_PACK) / 1000;

  return (
    <div className="rounded-[2rem] border border-paper/15 bg-paper/[0.04] p-7 backdrop-blur-sm sm:p-10">
      <p className="eyebrow text-sage">Számold ki a sajátodat</p>

      <div className="mt-8 space-y-8">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="calc-week" className="text-[0.95rem] text-paper/80">
              Hetente ennyi csomagolt terméket váltanék ki fejenként
            </label>
            <output htmlFor="calc-week" className="font-display text-3xl tabular-nums">
              {perWeek}
            </output>
          </div>
          <input
            id="calc-week"
            type="range"
            min={1}
            max={30}
            value={perWeek}
            onChange={(e) => setPerWeek(Number(e.target.value))}
            className="mt-4 w-full"
          />
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="calc-people" className="text-[0.95rem] text-paper/80">
              Ennyien élünk egy háztartásban
            </label>
            <output htmlFor="calc-people" className="font-display text-3xl tabular-nums">
              {people}
            </output>
          </div>
          <input
            id="calc-people"
            type="range"
            min={1}
            max={6}
            value={people}
            onChange={(e) => setPeople(Number(e.target.value))}
            className="mt-4 w-full"
          />
        </div>
      </div>

      <div className="mt-10 border-t border-paper/15 pt-8" aria-live="polite">
        <p className="text-sm text-paper/65">Egy év alatt ennyi csomagolás nem kerül a kukátokba:</p>
        <p className="display mt-3 text-[clamp(3.2rem,7vw,5.5rem)] text-honey">
          {group(packs)} <span className="text-[0.45em] text-paper">darab</span>
        </p>
        <p className="mt-3 text-paper/80">
          Ez nagyjából{" "}
          <strong className="font-medium text-paper">
            {decimal(kg, 1)} kg
          </strong>{" "}
          műanyag és vegyes csomagolóanyag.
        </p>
        <p className="mt-4 text-xs text-paper/45">
          Becslés: darabonként átlagosan {GRAMS_PER_PACK} g csomagolóanyaggal számolunk.
        </p>
      </div>
    </div>
  );
}

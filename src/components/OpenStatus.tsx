"use client";

import { useEffect, useState } from "react";
import { openingHours } from "@/lib/site";

const dayLabels = ["vasárnap", "hétfőn", "kedden", "szerdán", "csütörtökön", "pénteken", "szombaton"];
const fmt = (h: number) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

function compute(): { open: boolean; text: string } {
  // A bolt budapesti idő szerint nyit, bárhonnan is nézik az oldalt.
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Budapest" }));
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const today = openingHours[day];

  if (today && hour >= today[0] && hour < today[1]) {
    return { open: true, text: `Most nyitva · ${fmt(today[1])}-ig` };
  }
  if (today && hour < today[0]) {
    return { open: false, text: `Ma ${fmt(today[0])}-kor nyitunk` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = openingHours[d];
    if (h) {
      return { open: false, text: `Zárva · ${i === 1 ? "holnap" : dayLabels[d]} ${fmt(h[0])}-kor nyitunk` };
    }
  }
  return { open: false, text: "Zárva" };
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const [state, setState] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    setState(compute());
    const id = window.setInterval(() => setState(compute()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!state) return <span className={`inline-block h-5 ${className}`} />;

  return (
    <span className={`inline-flex items-center gap-2.5 text-sm ${className}`}>
      <span className="relative flex h-2.5 w-2.5">
        {state.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-60" />
        )}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${state.open ? "bg-moss" : "bg-clay"}`} />
      </span>
      {state.text}
    </span>
  );
}

"use client";

import Link from "next/link";
import { useApp } from "@/components/app/AppData";
import { Screen } from "@/components/app/AppShell";
import { getProduct } from "@/lib/products";

export default function LabelsPage() {
  const { ready, data } = useApp();
  if (!ready) return <div className="min-h-[60vh]" />;

  // Címke minden saját edényhez; ha nincs edény felvéve, a kamra tételeiből készül.
  const labels = (data.ownJars.length
    ? data.ownJars.map((j) => ({ title: (j.slug && getProduct(j.slug)?.name) || j.name, sub: `üresen ${j.tare} g` }))
    : data.pantry.flatMap((i) => {
        const p = getProduct(i.slug);
        return p && p.unit !== "db" ? [{ title: p.name, sub: "" }] : [];
      })
  ).slice(0, 24);

  return (
    <Screen title="Címkék" lead="Egységes címkék az üvegeidre. Nyomtasd öntapadós papírra, vagy kérd a következő rendelésedhez." back>
      {labels.length === 0 ? (
        <p className="py-8 text-center text-ink/65">
          Vegyél fel edényeket az{" "}
          <Link href="/app/uvegek" className="underline underline-offset-4">
            Üvegek
          </Link>{" "}
          lapon, vagy tételeket a kamrádba.
        </p>
      ) : (
        <>
          <button type="button" className="btn btn-primary w-full print:hidden" onClick={() => window.print()}>
            Nyomtatás
          </button>
          <ul className="label-sheet grid grid-cols-2 gap-3">
            {labels.map((l, i) => (
              <li key={i} className="flex aspect-[5/3] flex-col items-center justify-center rounded-xl border border-ink/25 bg-white px-3 text-center">
                <span className="serif-italic text-[1.35rem] leading-tight">{l.title}</span>
                {l.sub && <span className="mt-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-ink/55">{l.sub}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </Screen>
  );
}

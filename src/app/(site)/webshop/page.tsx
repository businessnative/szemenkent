import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ShopClient } from "./ShopClient";

export const metadata: Metadata = {
  title: "Webshop",
  description:
    "Kimért alapanyagok, szilárd kozmetikumok, utántölthető tisztítószerek és tartós használati tárgyak – műanyagmentes csomagolásban, házhoz szállítva.",
};

export default function WebshopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Webshop"
        title={
          <>
            Válogass <em className="text-clay">kedvedre.</em>
          </>
        }
        lead="A kimért termékeknél te döntöd el, mennyit kérsz. Papírzacskóban vagy betétdíjas üvegben küldjük – műanyag egyik csomagban sincs."
      />
      <Suspense fallback={<div className="wrap min-h-[60vh]" />}>
        <ShopClient />
      </Suspense>
    </>
  );
}

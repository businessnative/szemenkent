import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GiftBoxBuilder } from "./GiftBoxBuilder";

export const metadata: Metadata = {
  title: "Ajándékdoboz-összeállító",
  description: "Válassz három-hat tételt, írd meg a kártyát, és mi kézzel becsomagoljuk – műanyag nélkül.",
};

export default function GiftBoxPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ajándékdoboz"
        title={
          <>
            Állítsd össze <em className="text-clay">te magad.</em>
          </>
        }
        lead="Válassz három-hat dolgot, írd meg a kártyát, mi pedig kézzel becsomagoljuk. Olyan ajándék lesz belőle, amit használnak – és ami után nem marad szemét."
      />
      <GiftBoxBuilder />
    </>
  );
}

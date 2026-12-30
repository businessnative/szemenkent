import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { ft } from "@/lib/format";
import { shop } from "@/lib/site";

export const metadata: Metadata = { title: "Általános szerződési feltételek" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Általános szerződési feltételek"
      sections={[
        {
          heading: "1. Az üzemeltető adatai",
          text: "Cégnév, székhely, cégjegyzékszám, adószám, nyilvántartó hatóság, elérhetőségek, tárhelyszolgáltató – ide kerülnek az üzemeltető hivatalos adatai.",
        },
        {
          heading: "2. A megrendelés menete",
          text: "A webshopban a termékek kosárba helyezésével, majd a pénztár űrlap kitöltésével adható le rendelés. A szerződés a rendelés visszaigazolásával jön létre.",
        },
        {
          heading: "3. Árak és fizetés",
          text: "Az árak bruttó árak, forintban értendők. A kimért termékek ára a megrendelt mennyiség alapján számolódik. Fizetni bankkártyával, előre utalással vagy átvételkor lehet.",
        },
        {
          heading: "4. Szállítás és átvétel",
          text: `A rendeléseket személyes átvétellel, csomagautomatába vagy futárszolgálattal teljesítjük. ${ft(
            shop.freeShippingFrom,
          )} feletti rendelés esetén a szállítás díjmentes.`,
        },
        {
          heading: "5. Betétdíjas üveg",
          text: `A betétdíjas üveg betétje ${ft(
            shop.jarDeposit,
          )} darabonként, amelyet az ép üveg visszajuttatásakor visszatérítünk vagy jóváírunk.`,
        },
        {
          heading: "6. Elállási jog",
          text: "A fogyasztót a 45/2014. (II. 26.) Korm. rendelet szerint 14 napos elállási jog illeti meg. A romlandó, illetve a higiéniai okból vissza nem küldhető, felbontott termékekre vonatkozó kivételeket itt kell részletezni.",
        },
        {
          heading: "7. Szavatosság, panaszkezelés",
          text: "Kellékszavatosság, termékszavatosság, a panaszkezelés módja, a békéltető testület és az online vitarendezési platform elérhetősége.",
        },
      ]}
    />
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Adatkezelési tájékoztató" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Adatkezelési tájékoztató"
      sections={[
        {
          heading: "1. Az adatkezelő",
          text: "Az adatkezelő neve, székhelye, elérhetősége és – ha van – az adatvédelmi tisztviselő adatai.",
        },
        {
          heading: "2. Milyen adatokat kezelünk",
          text: "Rendeléskor: név, e-mail-cím, telefonszám, szállítási és számlázási cím. Hírlevél-feliratkozáskor: e-mail-cím. Kapcsolatfelvételkor: név, e-mail-cím, az üzenet tartalma.",
        },
        {
          heading: "3. Az adatkezelés célja és jogalapja",
          text: "A rendelések teljesítése (szerződés teljesítése), számlázás (jogi kötelezettség), hírlevél küldése (hozzájárulás), ügyfélszolgálat (jogos érdek).",
        },
        {
          heading: "4. Adatfeldolgozók",
          text: "Tárhelyszolgáltató, futárszolgálat, fizetési szolgáltató, számlázóprogram, hírlevélküldő szolgáltató – név és székhely szerint felsorolva.",
        },
        {
          heading: "5. Sütik",
          text: "A weboldal a kosár tartalmát a böngésző helyi tárhelyén tárolja. Elemző vagy marketing célú sütik használata esetén azokhoz előzetes hozzájárulást kell kérni.",
        },
        {
          heading: "6. Az érintettek jogai",
          text: "Hozzáférés, helyesbítés, törlés, az adatkezelés korlátozása, adathordozhatóság, tiltakozás, valamint panasztétel a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH).",
        },
      ]}
    />
  );
}

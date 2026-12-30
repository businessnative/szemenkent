# Szemenként – csomagolásmentes bolt és webshop

Egy budapesti zero waste bolt weboldala beépített webshoppal.
Next.js (App Router) + TypeScript + Tailwind CSS 4.

## Indítás

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # éles build
npm run start    # az éles build futtatása
```

## Felépítés

| Útvonal | Tartalom |
| --- | --- |
| `/` | Főoldal: hős rész, kategóriák, így működik, kedvencek, kezdőcsomagok, hatás-számlálók módszertannal, kalkulátor, a bolt, napló |
| `/webshop` | Terméklista: kategória- és tulajdonságszűrő, keresés, rendezés, „Rendeld újra”, „Alaplistám”; képes rács vagy billentyűzettel is használható gyorsrendelő lista |
| `/webshop/[slug]` | Termékoldal: beírható mennyiség, papírzacskó / betétdíjas üveg / saját edény, allergének, termelő, receptek |
| `/csomagok` | Kezdő- és ajándékcsomagok, egy koppintással a kosárba; a családi csomag létszámra és időre skálázható |
| `/tervezo` | Keret-tervező: összeg és létszám alapján összerak egy kosarat |
| `/elso-cserem` | Négykérdéses kvíz, amely az első három cserét ajánlja |
| `/ajandekdoboz` | Saját ajándékdoboz 3–6 tételből, csomagolással és kártya-előnézettel |
| `/haladasom` | Megspórolt csomagolás, szintek és jelvények a korábbi rendelésekből |
| `/kosar`, `/penztar`, `/koszonjuk` | Kosár, pénztár (idősáv, üvegvisszaadás, ajándék), visszaigazolás |
| `/termeloink` | A hazai termelők névvel, hellyel, távolsággal |
| `/bolt`, `/hogyan-mukodik`, `/rolunk`, `/naplo`, `/kapcsolat` | A fizikai üzlet, a webshop működése és GYIK, történet, receptek és cikkek, elérhetőség |
| `/api/rendeles`, `/api/hirlevel`, `/api/kapcsolat` | Szerveroldali végpontok |
| `/aszf`, `/adatkezeles` | Jogi oldalak **vázlata** |

## Kamrám – a telepíthető alkalmazás (`/app`)

A visszatérő vásárlóknak szóló, telefonra telepíthető webes alkalmazás. Saját keretben fut (alsó
lapfülek, nincs webshop-fejléc), minden adata a vásárló eszközén marad (`localStorage`).

| Képernyő | Mit tud |
| --- | --- |
| `/app` (Ma) | Mi fogy ki két héten belül, következő átvétel, következő kosár az ingyenes szállítási határral, üvegek, közelgő alkalom, havi kóstoló |
| `/app/kamra` | Kamraleltár fogyásbecsléssel (háztartásméret és tempó szerint), „Elfogyott” gomb, betöltés a korábbi rendelésekből |
| `/app/lista` | Következő kosár: mennyiség, megrendelés egy koppintással, megosztás, naptár-emlékeztető (ICS), lakáskassza |
| `/app/uvegek` | Betétdíjas üvegek és betét, saját edények üres súllyal, pultkód (QR), utántöltő-kártya |
| `/app/receptek`, `/app/seged` | Receptek a kamra tartalmából; mosási adagoló, „soha ne keverd”, használati lépések |
| `/app/ajandeknaptar` | Alkalmak, ajándékötlet a kerethez, „mit adtam tavaly” |
| `/app/kiadasok`, `/app/cimkek`, `/app/beallitasok` | Havi bontás és CSV, nyomtatható címkék, háztartás és allergénprofil |
| `/pult` | **Bolti nézet:** a vásárló pultkódjából betölti az edények üres súlyát, nettót és árat számol, a végén pecsétkódot ad |

A számítások (`dailyUse`, `pantryStatus`, `washDose` stb.) a `src/lib/app.ts` fájlban vannak; a
heti fogyási alapértékek ugyanott állíthatók. A pultkód és a pecsétkód sima link QR-kódban – a
pecsét aznap és eszközönként egyszer váltható be; valódi hitelesítéshez szerveroldali ellenőrzés kell.

## Hol mit kell átírni

- **`src/lib/site.ts`** – a bolt neve, címe, elérhetősége, nyitvatartása, szállítási módok és díjak,
  idősávok, üvegbetét, valamint a `demo` kapcsoló.
- **`src/lib/products.ts`** – termékek, árak, allergének, üvegméret. Az ár kimért terméknél Ft/kg,
  folyadéknál Ft/liter, darabosnál Ft/db.
- **`src/lib/producers.ts`**, **`src/lib/bundles.ts`**, **`src/lib/journal.ts`** – termelők, csomagok,
  cikkek és receptek.
- **`src/lib/planner.ts`** – a keret-tervező alaplistája és sorrendje.
- **Árazás:** a mennyiségi kedvezmény sávjai (`shop.tiers`: 3 kg-tól 7%, 5 kg-tól 10%) és a
  betétek (`jarDeposit`, `canDeposit`) a `site.ts`-ben vannak; a számítás a `src/lib/format.ts` és
  `src/lib/order.ts` fájlokban közös a böngészőnek és a szervernek.
- **`public/images/`** – fotók. A jelenlegiek szabadon felhasználható stock képek (Pexels és Unsplash);
  forrásuk a `public/images/credits/credits.json` fájlban van.
- **`src/app/globals.css`** – színek, betűtípusok (`@theme` blokk) és a mikrointerakciók.

## Rendelések, üzenetek, feliratkozások

A pénztár a `/api/rendeles` végpontra küldi a rendelést. A szerver ellenőrzi az adatokat, és **a
katalógusból számolja újra az árakat** – a böngésző által küldött összegben nem bízik. A rekordok a
projekthez kapcsolt **Vercel Blob** tárolóba kerülnek privát JSON-fájlként (`rendelesek/`,
`uzenetek/`, `hirlevel/`); tároló nélkül a szerver naplójába íródnak.

A kosár, az alaplista és a korábbi rendelések a vásárló böngészőjében (`localStorage`) élnek, fiók
nélkül.

## Bemutató üzemmód

A `site.demo = true` beállítás mellett a pénztár jelzi, hogy a rendelés nem jár fizetéssel és
kiszállítással, a keresők pedig nem indexelik az oldalt. Valódi bolt indításához még szükséges:

1. online fizetés bekötése (pl. Barion, SimplePay, Stripe),
2. visszaigazoló e-mail és SMS (pl. Resend, Brevo),
3. készletkezelés és számlázás,
4. a jogi oldalak véglegesítése,
5. a `demo` kapcsoló kikapcsolása.

## Építsd meg a sajátodat az AI-modelleddel

Töltsd le vagy klónozd a repót, nyisd meg a mappát az AI-fejlesztőeszközödben, és másold be ezt a kérést.

```text
Olvasd el a README.md és az AGENTS.md fájlt, és indítsd el a projektet.
Ebből szeretnék saját változatot. Előbb kérdezz ki, egyszerre egy kérdéssel.
Ezekre térj ki: a bolt neve, a termékek és az árak, a szállítási módok, a nyitvatartás és a színek.
Utána cseréld le a mintaadatokat az enyémekre, és futtasd le az ellenőrzést.
Ne találj ki ügyfélvéleményt, eredményt vagy számot. Ami hiányzik, azt kérdezd meg.
A végén mutasd meg az oldalt böngészőben, számítógépes és mobilos méretben is.
```

Ezeket a fájlokat érdemes először átírni: `src/lib/site.ts`, `src/lib/products.ts`, `src/lib/producers.ts`, `src/app/globals.css`.

## Licenc

A kód az MIT licenc szerint szabadon használható és módosítható, lásd a `LICENSE` fájlt. A betűkre és a stock fotókra a saját licencük vonatkozik.

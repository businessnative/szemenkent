import { shop } from "./site";

export type CategoryId = "kamra" | "furdo" | "haztartas" | "utkozben";
export type Unit = "g" | "ml" | "db";
export type Packaging = "papir" | "uveg" | "sajat" | "nincs";
export type Allergen = "glutén" | "diófélék";

export interface Category {
  id: CategoryId;
  name: string;
  lead: string;
  image: string;
  imagePosition?: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  /** Egysoros összefoglaló a kártyára. */
  short: string;
  description: string;
  unit: Unit;
  /** Ft / kg (g), Ft / liter (ml) vagy Ft / darab (db). */
  price: number;
  step: number;
  min: number;
  max: number;
  defaultQty: number;
  presets?: number[];
  origin: string;
  badges: string[];
  details: { label: string; value: string }[];
  /** Hány gramm fér egy literes betétdíjas üvegbe (kimért áruknál). */
  perJar?: number;
  /** A termelő azonosítója – lásd producers.ts. */
  producer?: string;
  /** Tanúsítás, ha van (bio, fair trade). */
  cert?: string;
  /** Egy adag mérete, hogy látszódjon, mire elég a választott mennyiség. */
  portion?: { amount: number; label: string };
  /** Darabos terméknél: hány használatra elég (adagárhoz). */
  uses?: { count: number; label: string };
  /** Három rövid lépés azoknak, akik még sosem használtak ilyet. */
  howTo?: string[];
  /** Élelmiszereknél: mely allergéneket tartalmazza összetevőként. */
  contains?: Allergen[];
  /** Mit vált ki – a termékoldalon jelenik meg. */
  saves: string;
  image: string;
  imagePosition?: string;
  bestseller?: boolean;
}

export const categories: Category[] = [
  {
    id: "kamra",
    name: "Kamra",
    lead: "Kimért gabonák, hüvelyesek, magvak, kávé és tea.",
    image: "/images/editorial/cat-kamra.jpg",
  },
  {
    id: "furdo",
    name: "Fürdő",
    lead: "Szilárd kozmetikumok és tartós társak a mosdó mellé.",
    image: "/images/editorial/cat-furdo.jpg",
    imagePosition: "center 80%",
  },
  {
    id: "haztartas",
    name: "Háztartás",
    lead: "Utántölthető tisztítószerek, kefék, kendők.",
    image: "/images/editorial/cat-haztartas.jpg",
  },
  {
    id: "utkozben",
    name: "Útközben",
    lead: "Kulacs, szatyor, ételhordó – ami mindig nálad van.",
    image: "/images/editorial/cat-utkozben.jpg",
  },
];

const bulk = { unit: "g" as const, step: 50, min: 50, max: 5000, defaultQty: 500, presets: [250, 500, 1000] };
const staple = { ...bulk, max: 10000, presets: [500, 1000, 2000, 3000, 5000] };

export const products: Product[] = [
  // ───────────────────────────── Kamra
  {
    slug: "voroslencse",
    perJar: 800,
    cert: "Ökológiai tanúsítás: TR-BIO, az EU-ban HU-ÖKO-00 (minta) ellenőrzéssel",
    portion: { amount: 60, label: "adag főzelék vagy dhal" },
    contains: [],
    name: "Vöröslencse",
    category: "kamra",
    short: "Hántolt, bio – húsz perc alatt krémes főzelék vagy dhal.",
    description:
      "A kamra jolly jokere: nem kell áztatni, gyorsan megfő, és szinte bármilyen fűszerezést jól visel. Levesbe, dhalba, fasírtba vagy szendvicskrémnek egyaránt hálás alapanyag.",
    ...staple,
    price: 2490,
    origin: "Törökország · ellenőrzött bio gazdaság",
    badges: ["Bio", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% hántolt vöröslencse (ökológiai gazdálkodásból)." },
      { label: "Tárolás", value: "Száraz, hűvös helyen, jól záródó üvegben 12 hónapig eláll." },
    ],
    saves: "500 grammonként egy műanyag zacskót.",
    image: "/images/products/voroslencse.jpg",
    imagePosition: "center 65%",
    bestseller: true,
  },
  {
    slug: "basmati-rizs",
    perJar: 850,
    portion: { amount: 70, label: "adag köret" },
    contains: [],
    name: "Basmati rizs",
    category: "kamra",
    short: "Hosszú szemű, illatos, pergős – a Himalája lábától.",
    description:
      "Érlelt basmati, amely főzés után is szép hosszú és pergős marad. Curry mellé, piláfhoz vagy egy egyszerű vajas rizshez – érezni fogod a különbséget.",
    ...staple,
    price: 2890,
    origin: "India · Pandzsáb",
    badges: ["Vegán"],
    details: [
      { label: "Összetevők", value: "100% fehér basmati rizs." },
      { label: "Elkészítés", value: "Öblítsd át, majd másfélszeres vízben, fedő alatt 12 percig párold." },
      { label: "Tárolás", value: "Száraz, hűvös helyen 18 hónapig eláll." },
    ],
    saves: "kilónként egy rétegelt műanyag tasakot.",
    image: "/images/products/basmati-rizs.jpg",
    imagePosition: "center 55%",
  },
  {
    slug: "zabpehely",
    perJar: 400,
    producer: "sarret",
    cert: "Ökológiai tanúsítás: HU-ÖKO-00 (minta)",
    portion: { amount: 50, label: "tál zabkása" },
    contains: ["glutén"],
    name: "Zabpehely",
    category: "kamra",
    short: "Nagy szemű, hazai bio zab – a reggelek alapja.",
    description:
      "Hajdúsági bio zabból, kíméletesen hengerelve. Zabkásának, granolának, süteménybe vagy házi zabtejnek – nálunk ebből fogy a legtöbb, nem véletlenül.",
    ...staple,
    price: 1290,
    origin: "Magyarország · Hajdúság",
    badges: ["Bio", "Hazai", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% teljes kiőrlésű zabpehely (ökológiai gazdálkodásból)." },
      { label: "Tárolás", value: "Száraz, hűvös helyen 9 hónapig őrzi meg a frissességét." },
    ],
    saves: "kilónként két papír-műanyag dobozt.",
    image: "/images/products/zabpehely.jpg",
    imagePosition: "center 70%",
    bestseller: true,
  },
  {
    slug: "mandula",
    perJar: 600,
    portion: { amount: 30, label: "marék" },
    contains: ["diófélék"],
    name: "Mandula",
    category: "kamra",
    short: "Natúr, héjas szemek – ropogós és édeskés.",
    description:
      "Pörköletlen, sótlan mandula, pontosan úgy, ahogy a fáról lejött. Nassolni, mandulatejnek, süteménybe – vagy egy maréknyit a táskába a délutáni holtpontra.",
    ...bulk,
    defaultQty: 250,
    price: 7900,
    origin: "Spanyolország · Valencia",
    badges: ["Vegán"],
    details: [
      { label: "Összetevők", value: "100% natúr mandulabél." },
      { label: "Tárolás", value: "Hűvös, fénytől védett helyen 6 hónapig; hűtőben tovább is." },
    ],
    saves: "200 grammonként egy visszazárható műanyag tasakot.",
    image: "/images/products/mandula.jpg",
    imagePosition: "center 45%",
  },
  {
    slug: "kesudio",
    perJar: 600,
    cert: "Fairtrade-tanúsított szövetkezettől",
    portion: { amount: 30, label: "marék" },
    contains: ["diófélék"],
    name: "Kesudió",
    category: "kamra",
    short: "Egész szemű, vajas, natúr – fair trade forrásból.",
    description:
      "Nagy, egész szemek, amelyekből selymes krém, növényi sajt vagy egyszerűen egy jó marék nasi lesz. Méltányos kereskedelemből, hogy annak is jó legyen, aki megtermelte.",
    ...bulk,
    defaultQty: 250,
    price: 8900,
    origin: "Vietnám · fair trade szövetkezet",
    badges: ["Fair trade", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% natúr kesudióbél." },
      { label: "Tárolás", value: "Hűvös, száraz helyen 6 hónapig eláll." },
    ],
    saves: "200 grammonként egy alumíniumozott tasakot.",
    image: "/images/products/kesudio.jpg",
    imagePosition: "center 50%",
    bestseller: true,
  },
  {
    slug: "csicseriborso",
    perJar: 800,
    cert: "Ökológiai tanúsítás: IT-BIO, az EU-ban HU-ÖKO-00 (minta) ellenőrzéssel",
    portion: { amount: 80, label: "adag, kb. egy tál hummusz fele" },
    contains: [],
    name: "Csicseriborsó",
    category: "kamra",
    short: "Száraz, nagy szemű – hummuszhoz verhetetlen.",
    description:
      "Egy éjszaka áztatás, egy óra főzés, és olyan hummuszt kapsz, amilyet konzervből sosem. A főzőlevét se öntsd ki: aquafabaként habbá verhető.",
    ...staple,
    price: 1990,
    origin: "Olaszország · Puglia",
    badges: ["Bio", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% szárított csicseriborsó (ökológiai gazdálkodásból)." },
      { label: "Elkészítés", value: "8–12 óra áztatás után 50–60 perc alatt puhára fő." },
      { label: "Tárolás", value: "Száraz, hűvös helyen 12 hónapig eláll." },
    ],
    saves: "fél kilónként két konzervdobozt.",
    image: "/images/products/csicseriborso.jpg",
    imagePosition: "60% 60%",
  },
  {
    slug: "quinoa",
    perJar: 750,
    cert: "Ökológiai és Fairtrade tanúsítás",
    portion: { amount: 60, label: "adag köret" },
    contains: [],
    name: "Quinoa",
    category: "kamra",
    short: "Fehér, laza, diós ízű – teljes értékű fehérje.",
    description:
      "Tizenöt perc alatt elkészül, és salátában, köretként vagy reggeli kásaként is megállja a helyét. Előmosott, így nem lesz kesernyés.",
    ...bulk,
    price: 4900,
    origin: "Peru · Andok, fair trade",
    badges: ["Bio", "Fair trade", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% fehér quinoa (ökológiai gazdálkodásból)." },
      { label: "Elkészítés", value: "Öblítsd át, majd kétszeres vízben 15 percig főzd." },
      { label: "Tárolás", value: "Száraz, hűvös helyen 12 hónapig eláll." },
    ],
    saves: "fél kilónként egy műanyag ablakos dobozt.",
    image: "/images/products/quinoa.jpg",
    imagePosition: "center 60%",
  },
  {
    slug: "aszalt-sargabarack",
    perJar: 600,
    cert: "Ökológiai tanúsítás: TR-BIO, az EU-ban HU-ÖKO-00 (minta) ellenőrzéssel",
    portion: { amount: 40, label: "marék" },
    contains: [],
    name: "Aszalt sárgabarack",
    category: "kamra",
    short: "Kénmentes, sötét, karamellás – cukor hozzáadása nélkül.",
    description:
      "Attól barna, hogy nincs kénezve: az íze viszont mélyebb, mézesebb, mint a narancssárga rokonáé. Müzlibe, tagine-ba vagy csak úgy, szemenként.",
    ...bulk,
    defaultQty: 250,
    price: 6900,
    origin: "Törökország · Malatya",
    badges: ["Bio", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% aszalt sárgabarack, kén-dioxid és hozzáadott cukor nélkül." },
      { label: "Tárolás", value: "Hűvös helyen, jól zárva 6 hónapig eláll." },
    ],
    saves: "250 grammonként egy műanyag tálcát és fóliát.",
    image: "/images/products/aszalt-sargabarack.jpg",
    imagePosition: "center 50%",
  },
  {
    slug: "szemes-kave",
    perJar: 400,
    producer: "perc",
    portion: { amount: 16, label: "csésze (dupla eszpresszó)" },
    contains: [],
    name: "Szemes kávé – házi pörkölés",
    category: "kamra",
    short: "Közepes pörkölés, csokoládés-mogyorós jegyekkel.",
    description:
      "Egy újbudai kézműves pörkölő hetente frissen hozza, vödörben – így nálunk a kávénak sincs csomagolása. Kérésre az átvételkor meg is őröljük.",
    ...bulk,
    defaultQty: 250,
    presets: [250, 500, 1000],
    price: 13900,
    origin: "Brazília & Etiópia · Budapesten pörkölve",
    badges: ["Helyi", "Friss"],
    details: [
      { label: "Összetevők", value: "100% arabica (70% brazil Cerrado, 30% etióp Sidamo)." },
      { label: "Ajánlott", value: "Eszpresszóhoz, kotyogóhoz és filterhez egyaránt." },
      { label: "Tárolás", value: "Légmentesen zárva, fénytől védve 6 hétig a legjobb." },
    ],
    saves: "negyed kilónként egy szelepes, nem újrahasznosítható tasakot.",
    image: "/images/products/szemes-kave.jpg",
    imagePosition: "center 55%",
    bestseller: true,
  },
  {
    slug: "gyogytea",
    perJar: 120,
    producer: "fuszal",
    portion: { amount: 2, label: "bögre tea" },
    contains: [],
    name: "Esti nyugalom gyógytea",
    category: "kamra",
    short: "Kamilla, citromfű és levendula – szálasan, filter nélkül.",
    description:
      "Őrségi gyűjtésből és kiskerti termesztésből származó gyógynövények keveréke az estékre. Egy teáskanál egy bögréhez bőven elég, így egy kis adag is sokáig kitart.",
    unit: "g",
    step: 25,
    min: 50,
    max: 500,
    defaultQty: 50,
    presets: [50, 100, 200],
    price: 15900,
    origin: "Magyarország · Őrség",
    badges: ["Hazai", "Vegán"],
    details: [
      { label: "Összetevők", value: "Kamillavirág, citromfűlevél, levendulavirág, hársfavirág." },
      { label: "Elkészítés", value: "Egy teáskanálnyit forrázz le 2,5 dl vízzel, 5–7 percig áztasd." },
      { label: "Tárolás", value: "Fénytől védve, jól záródó üvegben 12 hónapig eláll." },
    ],
    saves: "50 grammonként húsz filtert, a dobozával és fóliájával együtt.",
    image: "/images/products/gyogytea.jpg",
    imagePosition: "center 50%",
  },
  {
    slug: "olivaolaj",
    perJar: 1000,
    cert: "Ökológiai tanúsítás: GR-BIO, az EU-ban HU-ÖKO-00 (minta) ellenőrzéssel",
    contains: [],
    name: "Extra szűz olívaolaj",
    category: "kamra",
    short: "Hidegen sajtolt, gyümölcsös – csapról, a te üvegedbe.",
    description:
      "Egy krétai családi birtok olaja, amelyet rozsdamentes tartályból mérünk ki. Zöld, enyhén csípős, salátára és főzéshez is kiváló – az üveget pedig bármikor újratöltjük.",
    unit: "ml",
    step: 250,
    min: 250,
    max: 5000,
    defaultQty: 500,
    presets: [250, 500, 1000, 3000],
    price: 7900,
    origin: "Görögország · Kréta",
    badges: ["Bio", "Utántölthető"],
    details: [
      { label: "Összetevők", value: "100% extra szűz olívaolaj, koroneiki olajbogyóból." },
      { label: "Savtartalom", value: "legfeljebb 0,3%." },
      { label: "Tárolás", value: "Fénytől és hőtől védve 18 hónapig eláll." },
    ],
    saves: "literenként egy eldobható üveget és kupakot.",
    image: "/images/products/olivaolaj.jpg",
    imagePosition: "center 55%",
  },
  {
    slug: "tonkolyteszta",
    perJar: 350,
    producer: "kanyar",
    portion: { amount: 100, label: "adag tészta" },
    contains: ["glutén"],
    name: "Tönköly orsótészta",
    category: "kamra",
    short: "Hazai tönkölylisztből, tojás nélkül, bronzmatricán húzva.",
    description:
      "Érdes felülete megfogja a szószt, a tönköly pedig enyhén diós ízt ad neki. Egy kis családi tésztaüzem készíti a Dunakanyarban, mi papírzsákból mérjük.",
    ...staple,
    price: 2690,
    origin: "Magyarország · Dunakanyar",
    badges: ["Hazai", "Vegán"],
    details: [
      { label: "Összetevők", value: "Tönkölybúzaliszt, víz." },
      { label: "Elkészítés", value: "Forrásban lévő, sós vízben 8–9 perc." },
    ],
    saves: "fél kilónként egy műanyag tésztás zacskót.",
    image: "/images/products/tonkolyteszta.jpg",
    imagePosition: "center 60%",
  },

  {
    slug: "tonkolyliszt",
    name: "Fehér tönkölyliszt",
    category: "kamra",
    perJar: 550,
    producer: "kanyar",
    portion: { amount: 500, label: "kenyér vagy két adag palacsinta" },
    contains: ["glutén"],
    short: "Finomra őrölt, hazai tönkölyből – kenyérhez, tésztához, süteményhez.",
    description:
      "Kővel őrölt TBL-70 tönkölyliszt, amely ugyanúgy viselkedik, mint a búzafinomliszt, csak ízesebb. A malom papírzsákban szállítja, mi abból mérjük – így a lisztnek sincs külön csomagolása.",
    ...staple,
    defaultQty: 1000,
    price: 1190,
    origin: "Magyarország · Dunakanyar",
    badges: ["Hazai", "Vegán"],
    details: [
      { label: "Összetevők", value: "100% fehér tönkölybúzaliszt (TBL-70)." },
      { label: "Tárolás", value: "Száraz, hűvös helyen, jól záródó edényben 6 hónapig eláll." },
    ],
    saves: "kilónként egy papír-műanyag lisztes zacskót.",
    image: "/images/products/tonkolyliszt.jpg",
  },
  // ───────────────────────────── Fürdő
  {
    slug: "szilard-sampon",
    uses: { count: 60, label: "hajmosás" },
    howTo: [
      "Nedvesítsd be a hajad, és húzd végig rajta a korongot négyszer-ötször.",
      "Tedd le a sampont, és a kezeddel habosítsd fel a fejbőrödön.",
      "Öblítsd le, a korongot pedig szellős szappantartón hagyd megszáradni.",
    ],
    producer: "kovirozsa",
    name: "Szilárd sampon – levendula",
    category: "furdo",
    short: "Két flakonnyi sampon egy tenyérnyi korongban.",
    description:
      "Dúsan habzik, nem szárít, és nagyjából hatvan hajmosásra elég. Szulfát- és szilikonmentes, normál és enyhén zsíros hajra ajánljuk. Papírszalagban adjuk.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 3490,
    origin: "Magyarország · kézműves manufaktúra",
    badges: ["Hazai", "Vegán"],
    details: [
      { label: "Összetevők (INCI)", value: "Sodium Cocoyl Isethionate, Butyrospermum Parkii Butter, Cetyl Alcohol, Aqua, Illite (zöld agyag), Lavandula Angustifolia Oil, Linalool*. Szulfát-, szilikon- és tartósítószer-mentes. *Az illóolaj természetes összetevője." },
      { label: "Kiszerelés", value: "70 g, papírszalaggal." },
      { label: "Tipp", value: "Használat után szellős szappantartón szárítsd, úgy tovább tart." },
    ],
    saves: "darabonként két műanyag flakont.",
    image: "/images/products/szilard-sampon.jpg",
    imagePosition: "center 60%",
    bestseller: true,
  },
  {
    slug: "kezmuves-szappan",
    uses: { count: 45, label: "zuhanyzás" },
    producer: "kovirozsa",
    name: "Körömvirágos szappan",
    category: "furdo",
    short: "Hidegen kevert, olívaolajos – érzékeny bőrre is.",
    description:
      "Hat hétig érlelt, hagyományos eljárással készült szappan körömvirág-kivonattal. Arcra, kézre, testre egyaránt jó, és nem hagy feszülő érzést maga után.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 1990,
    origin: "Magyarország · Balaton-felvidék",
    badges: ["Hazai", "Kézműves"],
    details: [
      { label: "Összetevők (INCI)", value: "Sodium Olivate, Sodium Cocoate, Aqua, Glycerin, Butyrospermum Parkii Butter, Calendula Officinalis Flower Extract. Illatanyag és tartósítószer nélkül." },
      { label: "Kiszerelés", value: "kb. 100 g, csomagolás nélkül." },
    ],
    saves: "darabonként egy pumpás tusfürdős flakont.",
    image: "/images/products/kezmuves-szappan.jpg",
    imagePosition: "center 60%",
  },
  {
    slug: "bambusz-fogkefe",
    name: "Bambusz fogkefe",
    category: "furdo",
    short: "Komposztálható nyél, közepesen puha sörte.",
    description:
      "A legegyszerűbb csere, amit ma megtehetsz. A nyele gyorsan növő moso bambuszból készül, a sörtéje ricinusolaj-alapú – három hónap után a nyél mehet a komposztba.",
    unit: "db",
    step: 1,
    min: 1,
    max: 12,
    defaultQty: 2,
    price: 1190,
    origin: "FSC-tanúsított bambusz",
    badges: ["Vegán"],
    details: [
      { label: "Anyaga", value: "Moso bambusz nyél, ricinusolaj-alapú nejlon sörte." },
      { label: "Csere", value: "Fogorvosi ajánlás szerint háromhavonta." },
    ],
    saves: "évente négy műanyag fogkefét.",
    image: "/images/products/bambusz-fogkefe.jpg",
    imagePosition: "center 85%",
    bestseller: true,
  },
  {
    slug: "luffa",
    howTo: [
      "Áztasd meleg vízbe egy percre, amíg megpuhul.",
      "Használd szappannal a zuhany alatt, vagy mosogatószerrel az edényekhez.",
      "Használat után akaszd fel száradni; havonta főzd ki ecetes vízben.",
    ],
    producer: "bodza",
    name: "Luffa szivacs",
    category: "furdo",
    short: "Növényi szivacs a zuhany alá és a mosogatóhoz.",
    description:
      "Egy tökféle megszárított rostváza, semmi más. Vízben megpuhul, finoman radíroz, és ha elhasználódott, a komposztban nyomtalanul lebomlik.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 1490,
    origin: "Magyarország · alföldi kisgazdaság",
    badges: ["Hazai", "Komposztálható"],
    details: [
      { label: "Anyaga", value: "100% luffatök rost." },
      { label: "Tipp", value: "Havonta egyszer főzd ki ecetes vízben, és hagyd teljesen megszáradni." },
    ],
    saves: "darabonként három műanyag fürdőszivacsot.",
    image: "/images/products/luffa.jpg",
    imagePosition: "45% center",
  },
  {
    slug: "borotva",
    howTo: [
      "Csavard szét a fejet, tedd be a pengét, és csavard vissza.",
      "Habosított szappannal, nyomás nélkül, rövid húzásokkal borotválkozz.",
      "Öblítsd le és szárítsd meg; a pengét 5–7 borotválkozás után cseréld.",
    ],
    name: "Biztonsági borotva",
    category: "furdo",
    short: "Egy életre szóló fém borotva, cserélhető pengével.",
    description:
      "Nagyszüleink még így borotválkoztak, és igazuk volt: a penge fillérekbe kerül, a borotva pedig évtizedekig kitart. Öt pengével és vászontokkal küldjük.",
    unit: "db",
    step: 1,
    min: 1,
    max: 5,
    defaultQty: 1,
    price: 8900,
    origin: "Németország",
    badges: ["Életre szóló"],
    details: [
      { label: "Anyaga", value: "Krómozott sárgaréz fej és nyél, rozsdamentes acél penge." },
      { label: "A csomagban", value: "1 borotva, 5 penge, vászontok." },
    ],
    saves: "évente nagyjából húsz eldobható borotvát.",
    image: "/images/products/borotva.jpg",
    imagePosition: "center",
  },
  {
    slug: "dezodor",
    uses: { count: 120, label: "használat" },
    howTo: [
      "Végy az ujjadra egy borsónyit a krémből.",
      "Melegítsd pár másodpercig az ujjaid között, hogy megpuhuljon.",
      "Kend a tiszta, száraz hónaljadra – egész napra elég.",
    ],
    producer: "kovirozsa",
    name: "Krémdezodor – zsálya & citrus",
    category: "furdo",
    short: "Alumíniummentes, fémtégelyben – borsónyi elég belőle.",
    description:
      "Nem a verejtékezést állítja meg, hanem a szagot. Szódabikarbónát csak keveset tartalmaz, így az érzékenyebb bőr is jól tűri. A tégelyt visszahozhatod újratöltésre.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 3290,
    origin: "Magyarország · kézműves manufaktúra",
    badges: ["Hazai", "Vegán", "Utántölthető"],
    details: [
      { label: "Összetevők (INCI)", value: "Cocos Nucifera Oil, Butyrospermum Parkii Butter, Maranta Arundinacea Root Powder, Sodium Bicarbonate, Cera Alba, Salvia Officinalis Oil, Citrus Paradisi Peel Oil, Limonene*. Alumínium- és tartósítószer-mentes. *Az illóolajok természetes összetevője." },
      { label: "Kiszerelés", value: "60 ml, visszaváltható fémtégelyben." },
    ],
    saves: "darabonként két hajtógázas flakont.",
    image: "/images/products/dezodor.jpg",
    imagePosition: "center 80%",
  },

  // ───────────────────────────── Háztartás
  {
    slug: "mosogatokefe",
    name: "Mosogatókefe cserélhető fejjel",
    category: "haztartas",
    short: "Bükkfa nyél, növényi sörte – a szivacs utódja.",
    description:
      "A nyél marad, csak a fejet cseréled, ha elkopott. A tampico sörte elég erős a leégett lábashoz, de nem karcolja az edényt, és a végén komposztálható.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 2490,
    origin: "Németország · FSC bükkfa",
    badges: ["Komposztálható"],
    details: [
      { label: "Anyaga", value: "Olajozott bükkfa, tampico (agavé) rost, fém rögzítő." },
      { label: "Tipp", value: "Sörtével lefelé szárítsd, így a fa nem szívja meg magát vízzel." },
    ],
    saves: "évente egy tucat műanyag mosogatószivacsot.",
    image: "/images/products/mosogatokefe.jpg",
    imagePosition: "center 60%",
    bestseller: true,
  },
  {
    slug: "mosogatoszer",
    perJar: 1000,
    producer: "tisztaforras",
    name: "Mosogatószer – citrom & rozmaring",
    category: "haztartas",
    short: "Sűrű, kiadós, lebomló – csapról töltjük az üvegedbe.",
    description:
      "Növényi alapú mosóaktív anyagokkal készül egy hazai manufaktúrában, húszliteres kannában érkezik hozzánk, és onnan megy tovább a te üvegedbe. Kíméli a kezet, a zsírt viszont nem.",
    unit: "ml",
    step: 250,
    min: 250,
    max: 10000,
    defaultQty: 500,
    presets: [500, 1000, 2000, 5000],
    price: 2490,
    origin: "Magyarország · hazai manufaktúra",
    badges: ["Hazai", "Vegán", "Utántölthető"],
    details: [
      { label: "Összetevők", value: "5–15% anionos felületaktív anyag (Sodium Coco-Sulfate), <5% nemionos felületaktív anyag (Coco-Glucoside), víz, glicerin, citromsav, citrom- és rozmaring-illóolaj (Limonene). Tartósítószer: kálium-szorbát." },
      { label: "Adagolás", value: "Egy-két pumpányi egy mosogatáshoz." },
      { label: "Lebomlás", value: "A hatóanyagok 28 nap alatt biológiailag lebomlanak." },
    ],
    saves: "literenként két műanyag flakont.",
    image: "/images/products/mosogatoszer.jpg",
    imagePosition: "center",
  },
  {
    slug: "mosodio",
    howTo: [
      "Tegyél 5–6 fél héjat a vászonzsákba, és kösd be.",
      "Dobd a zsákot a ruhák közé a mosógép dobjába, 40–60 °C-on moss.",
      "Mosás után szárítsd meg: ugyanaz az adag még két-három mosást kibír.",
    ],
    perJar: 300,
    portion: { amount: 4, label: "mosás" },
    name: "Mosódió",
    category: "haztartas",
    short: "A természet mosószere – illatmentes, bőrbarát.",
    description:
      "A héjában lévő szaponin vízzel érintkezve kioldódik és tisztít. Öt-hat fél héj egy vászonzsákban három-négy mosást is kibír, utána mehet a komposztra.",
    unit: "g",
    step: 50,
    min: 100,
    max: 2000,
    defaultQty: 250,
    presets: [250, 500, 1000],
    price: 5900,
    origin: "India · vadon gyűjtött",
    badges: ["Vegán", "Komposztálható"],
    details: [
      { label: "Adagolás", value: "5–6 fél héj vászonzsákban, 40–60 °C-on a leghatékonyabb." },
      { label: "Kiadósság", value: "250 g nagyjából 60 mosásra elég." },
    ],
    saves: "250 grammonként három flakon folyékony mosószert.",
    image: "/images/products/mosodio.jpg",
    imagePosition: "60% center",
  },
  {
    slug: "mososzoda",
    howTo: [
      "Mosáshoz: 1–2 evőkanál a mosószer mellé, a dobba vagy az adagolóba.",
      "Zsíros edényhez, sütőhöz: 1 evőkanál 1 liter meleg vízbe, áztass 15 percig.",
      "Húzz gumikesztyűt, és gyapjúhoz, selyemhez ne használd.",
    ],
    perJar: 1000,
    portion: { amount: 30, label: "mosás" },
    name: "Mosószóda",
    category: "haztartas",
    short: "Zsíroldó, vízlágyító, fehérítő – egy zsákból minden.",
    description:
      "A nagymamák titkos fegyvere: mosáshoz, mosogatógépbe, lefolyóra, sütőtisztításhoz. Zsákból mérjük, így abból sem lesz szemét, ami a szemetet eltünteti.",
    ...staple,
    defaultQty: 1000,
    price: 990,
    origin: "Európai Unió",
    badges: ["Vegán"],
    details: [
      { label: "Összetevők", value: "100% nátrium-karbonát." },
      { label: "Adagolás", value: "Mosáshoz 1–2 evőkanál a mosószer mellé." },
      { label: "Fontos", value: "Gyapjúhoz és selyemhez ne használd; gumikesztyű ajánlott." },
    ],
    saves: "kilónként egy műanyag flakont vagy bevonatos dobozt.",
    image: "/images/products/mososzoda.jpg",
    imagePosition: "80% center",
  },

  {
    slug: "folyekony-mososzer",
    name: "Folyékony mosószer – levendula",
    category: "haztartas",
    perJar: 1000,
    producer: "tisztaforras",
    portion: { amount: 40, label: "mosás" },
    short: "Színes és fehér ruhához, 30 °C-tól – csapról töltjük.",
    description:
      "Koncentrált, növényi alapú mosószer, amelyből egy kupaknyi elég egy adag ruhához. Foszfát- és optikai fehérítő-mentes, a levendulaillat pedig valódi illóolajtól van.",
    unit: "ml",
    step: 250,
    min: 250,
    max: 10000,
    defaultQty: 1000,
    presets: [1000, 2000, 3000, 5000],
    price: 2190,
    origin: "Magyarország · Vác",
    badges: ["Hazai", "Vegán", "Utántölthető"],
    details: [
      { label: "Összetevők", value: "5–15% anionos felületaktív anyag (káliszappan, Sodium Coco-Sulfate), <5% nemionos felületaktív anyag (Lauryl Glucoside), víz, nátrium-citrát, levendula-illóolaj (Linalool). Tartósítószer: kálium-szorbát." },
      { label: "Adagolás", value: "40 ml egy 4–5 kg-os adaghoz; kemény víznél adj hozzá egy evőkanál mosószódát." },
    ],
    saves: "literenként egy műanyag flakont.",
    image: "/images/products/folyekony-mososzer.jpg",
  },
  {
    slug: "citromsav",
    howTo: [
      "Vízkőhöz: 2 evőkanál 1 liter forró vízbe, öntsd a vízforralóba, hagyd állni fél órát.",
      "Öblítő helyett: 1 evőkanál az öblítőrekeszbe.",
      "Öblítsd át tiszta vízzel; márványra és zománcra ne használd.",
    ],
    name: "Citromsav",
    category: "haztartas",
    perJar: 900,
    portion: { amount: 30, label: "vízkőoldás" },
    short: "Vízkőoldó, öblítő, tisztító – élelmiszer-minőségben.",
    description:
      "Vízforralóba, kávéfőzőbe, mosógépbe és öblítő helyett is beválik. Élelmiszer-minőségű, így befőzéshez és szörphöz is használhatod.",
    ...staple,
    price: 1890,
    origin: "Európai Unió",
    badges: ["Vegán"],
    details: [
      { label: "Összetevők", value: "100% citromsav-monohidrát (E330), élelmiszer-minőség." },
      { label: "Adagolás", value: "Vízkőoldáshoz 2 evőkanál egy liter forró vízhez; öblítőnek 1 evőkanál a rekeszbe." },
      { label: "Fontos", value: "Márványra, mészkőre és zománcra ne használd." },
    ],
    saves: "kilónként négy-öt kis műanyag tasakot.",
    image: "/images/products/citromsav.jpg",
  },
  {
    slug: "etelecet",
    howTo: [
      "Töltsd fele-fele arányban vízzel egy szórófejes üvegbe.",
      "Fújd a csapra, csempére, tükörre, hagyd hatni egy percig.",
      "Töröld át egy ronggyal; márványra ne használd.",
    ],
    name: "Ételecet 10%",
    category: "haztartas",
    perJar: 1000,
    short: "A takarítás svájci bicskája – csapról, a te üvegedbe.",
    description:
      "Hígítva ablakra, csempére, csapra; töményen vízkőre és lefolyóra. Gabonából erjesztett, hazai ecet, amelyet húszliteres ballonból mérünk ki.",
    unit: "ml",
    step: 250,
    min: 250,
    max: 10000,
    defaultQty: 1000,
    presets: [1000, 2000, 5000],
    price: 590,
    origin: "Magyarország",
    badges: ["Hazai", "Vegán", "Utántölthető"],
    details: [
      { label: "Összetevők", value: "Víz, 10% ecetsav (erjesztéssel készült)." },
      { label: "Hígítás", value: "Általános tisztításhoz fele-fele arányban vízzel." },
      { label: "Fontos", value: "Márványra és mészkőre ne használd; klóros szerrel soha ne keverd." },
    ],
    saves: "literenként egy műanyag flakont.",
    image: "/images/products/etelecet.jpg",
  },
  // ───────────────────────────── Útközben
  {
    slug: "kulacs",
    name: "Rozsdamentes kulacs – 500 ml",
    category: "utkozben",
    short: "Duplafalú: 12 órán át meleg, 24 órán át hideg.",
    description:
      "Nem ereszt, nem veszi át az ízeket, és jól bírja a táska alját. A szája elég széles a jégkockához, a kupakja pedig bambusz – egyetlen műanyag alkatrésze sincs.",
    unit: "db",
    step: 1,
    min: 1,
    max: 5,
    defaultQty: 1,
    price: 7900,
    origin: "18/8 rozsdamentes acél",
    badges: ["Életre szóló"],
    details: [
      { label: "Anyaga", value: "18/8 élelmiszeripari rozsdamentes acél, bambusz kupak, szilikon tömítés." },
      { label: "Tisztítás", value: "Kézzel, meleg vízzel és üvegmosó kefével." },
    ],
    saves: "évente átlagosan 150 PET-palackot.",
    image: "/images/products/kulacs.jpg",
    imagePosition: "center 55%",
    bestseller: true,
  },
  {
    slug: "vaszontaska",
    producer: "oltes",
    name: "Vászontáska",
    category: "utkozben",
    short: "Vastag bio pamutvászon, hosszú füllel, belső zsebbel.",
    description:
      "Tíz kilót is elbír, vállra véve sem vág, és összehajtva elfér a kabátzsebben. Festetlen, nyers színű vászonból varrják egy pécsi megváltozott munkaképességűeket foglalkoztató műhelyben.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 2900,
    origin: "Magyarország · Pécs",
    badges: ["Hazai", "Bio pamut"],
    details: [
      { label: "Méret", value: "38 × 42 cm, 65 cm-es fülekkel." },
      { label: "Anyaga", value: "100% bio pamut, 280 g/m²." },
      { label: "Mosás", value: "40 °C-on, gépben." },
    ],
    saves: "évente több száz egyszer használatos szatyrot.",
    image: "/images/products/vaszontaska.jpg",
    imagePosition: "center 50%",
  },
  {
    slug: "halos-szatyor",
    name: "Hálós szatyor",
    category: "utkozben",
    short: "A piacozás klasszikusa – nyúlik, amennyi kell.",
    description:
      "Üresen egy maréknyi, megpakolva egy egész heti zöldség belefér. A nagymamád is ilyennel járt a piacra, és nem azért, mert divatos volt.",
    unit: "db",
    step: 1,
    min: 1,
    max: 10,
    defaultQty: 1,
    price: 1890,
    origin: "Bio pamut · GOTS-tanúsított",
    badges: ["Bio pamut"],
    details: [
      { label: "Teherbírás", value: "kb. 8 kg." },
      { label: "Anyaga", value: "100% bio pamut." },
    ],
    saves: "bevásárlásonként öt-hat vékony zöldséges zacskót.",
    image: "/images/products/halos-szatyor.jpg",
    imagePosition: "center 60%",
  },
  {
    slug: "etelhordo",
    name: "Rozsdamentes ételhordó",
    category: "utkozben",
    short: "Kétrekeszes, jól záródó – ebédhez és elvitelhez.",
    description:
      "Vidd magaddal az ebédedet, vagy kérd bele az elviteles ételt a kedvenc helyeden. Könnyű, törhetetlen, és mosogatógépben is tisztítható.",
    unit: "db",
    step: 1,
    min: 1,
    max: 5,
    defaultQty: 1,
    price: 9900,
    origin: "18/8 rozsdamentes acél",
    badges: ["Életre szóló"],
    details: [
      { label: "Űrtartalom", value: "1 100 ml, kivehető elválasztóval." },
      { label: "Anyaga", value: "18/8 rozsdamentes acél, szilikon tömítés." },
    ],
    saves: "hetente több eldobható ételes dobozt.",
    image: "/images/products/etelhordo.jpg",
    imagePosition: "center 50%",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  return categories.find((c) => c.id === id)!;
}

/** Milyen csomagolásban kérhető az adott termék. */
export function packagingOptions(p: Product): Packaging[] {
  if (p.unit === "g") return ["papir", "uveg", "sajat"];
  if (p.unit === "ml") return ["uveg", "sajat"];
  return ["nincs"];
}

export const packagingLabels: Record<Packaging, { name: string; detail: string }> = {
  papir: { name: "Papírzacskóban", detail: "Újrahasznosított, komposztálható" },
  uveg: { name: "Betétdíjas üvegben", detail: "Literes csatos üveg – a betét visszajár" },
  sajat: { name: "Saját edénybe", detail: "Csak bolti átvételnél – hozd magaddal" },
  nincs: { name: "Csomagolás nélkül", detail: "" },
};

export interface Containers {
  count: number;
  /** Betét darabonként. */
  each: number;
  label: string;
}

/**
 * Miben adjuk a betétdíjas tételt: literes csatos üvegben, 3 litertől pedig
 * (folyadéknál) 5 literes kannában, hogy ne nyolc üveg utazzon.
 */
export function containers(p: Product, amount: number, packaging: Packaging): Containers {
  if (packaging !== "uveg") return { count: 0, each: 0, label: "" };
  if (p.unit === "ml" && amount >= 3000) {
    return { count: Math.ceil(amount / 5000), each: shop.canDeposit, label: "5 literes kanna" };
  }
  return { count: Math.max(1, Math.ceil(amount / (p.perJar ?? 1000))), each: shop.jarDeposit, label: "literes üveg" };
}

/** Hány betétdíjas edény kell az adott mennyiséghez. */
export function jarsNeeded(p: Product, amount: number, packaging: Packaging): number {
  return containers(p, amount, packaging).count;
}

export function depositFor(p: Product, amount: number, packaging: Packaging): number {
  const c = containers(p, amount, packaging);
  return c.count * c.each;
}

export const CROSS_CONTACT =
  "Kimért áru: az adagolók közös térben állnak, ezért nyomokban glutént és dióféléket tartalmazhat. Cöliákia vagy súlyos allergia esetén nem ajánljuk.";

/** Allergén-összefoglaló a termékoldalra. null = nem élelmiszer. */
export function allergenNote(p: Product): string | null {
  if (!p.contains) return null;
  return p.contains.length
    ? `Tartalmaz: ${p.contains.join(", ")}.`
    : "Allergén összetevőt nem tartalmaz.";
}

/** Szűrőcímkék: a jelvényekből és az allergénadatokból. */
export const filterTags = ["Hazai", "Bio", "Vegán", "Glutént nem tartalmaz", "Diófélét nem tartalmaz"] as const;
export type FilterTag = (typeof filterTags)[number];

export function matchesTag(p: Product, tag: FilterTag): boolean {
  if (tag === "Glutént nem tartalmaz") return Boolean(p.contains && !p.contains.includes("glutén"));
  if (tag === "Diófélét nem tartalmaz") return Boolean(p.contains && !p.contains.includes("diófélék"));
  return p.badges.includes(tag);
}

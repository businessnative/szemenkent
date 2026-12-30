/**
 * Központi bolt-adatok. Minden elérhetőség, nyitvatartás és szállítási díj
 * innen jön – élesítés előtt elég ezt az egy fájlt átírni.
 */
/** Vercelen a projekt éles címe, máshol a tervezett saját domain. */
const liveUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://szemenkent.example";

export const site = {
  name: "Szemenként",
  tagline: "Szemenként kevesebb szemét.",
  description:
    "Csomagolásmentes bolt és webshop Budapesten. Kimért alapanyagok, tartós használati tárgyak és utántölthető háztartási szerek – műanyag nélkül, házhoz is.",
  url: liveUrl,
  email: "hello@szemenkent.example",
  phone: "+36 1 000 0000",
  address: {
    zip: "1114",
    city: "Budapest",
    street: "Minta utca 12.",
    district: "XI. kerület, Újbuda",
    note: "Mintacím, a bolt kitalált.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Budapest+Ujbuda",
  },
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
  founded: 2019,
  /**
   * Bemutató üzemmód: a pénztárnál jelezzük, hogy a rendelés nem jár fizetéssel
   * és kiszállítással. Valódi bolt indításakor állítsd false-ra.
   */
  demo: true,
} as const;

/** 0 = vasárnap … 6 = szombat. null = zárva. Órák tizedesben (9.5 = 9:30). */
export const openingHours: Record<number, [number, number] | null> = {
  0: null,
  1: [9, 19],
  2: [9, 19],
  3: [9, 19],
  4: [9, 19],
  5: [9, 19],
  6: [9, 14],
};

export const openingHoursDisplay = [
  { days: "Hétfő – péntek", hours: "9:00 – 19:00" },
  { days: "Szombat", hours: "9:00 – 14:00" },
  { days: "Vasárnap", hours: "zárva" },
];

export const shop = {
  freeShippingFrom: 15000,
  jarDeposit: 690,
  /** 3 litertől a folyadékot 5 literes betétdíjas kannában adjuk. */
  canDeposit: 1490,
  /** Mennyiségi kedvezmény kimért árura: ennyi grammtól / millilitertől ennyi százalék. */
  tiers: [
    { from: 5000, percent: 10 },
    { from: 3000, percent: 7 },
  ],
  /** Egyetlen, mindenhol ugyanígy megjelenő szabály a betétdíjas üvegről. */
  jarPolicy:
    "Literes csatos üveg, 690 Ft betéttel. Visszaadhatod a boltban, a futárnak a következő rendelésedkor, vagy – ha nem rendelsz újra – ingyenes visszaküldő címkével bármelyik csomagautomatából; a betétet ilyenkor visszautaljuk.",
  shippingMethods: [
    {
      id: "bolt",
      name: "Személyes átvétel a boltban",
      detail: "Minta utca 12. · másnaptól, a választott idősávban",
      price: 0,
    },
    {
      id: "bringa",
      name: "Bringás futár – csak Budapesten",
      detail: "Másnap, választható idősávban · kibocsátás nélkül",
      price: 990,
    },
    {
      id: "automata",
      name: "Csomagautomata",
      detail: "1–2 munkanap · Foxpost és GLS automaták országosan · SMS-értesítés",
      price: 1290,
    },
    {
      id: "futar",
      name: "Házhoz szállítás futárral",
      detail: "1–2 munkanap · GLS, előzetes SMS-sel és csomagkövetéssel",
      price: 1990,
    },
  ],
  paymentMethods: [
    { id: "kartya", name: "Bankkártya", detail: "Biztonságos online fizetés" },
    { id: "utalas", name: "Előre utalás", detail: "A visszaigazolásban küldjük az adatokat" },
    { id: "utanvet", name: "Fizetés átvételkor", detail: "Felár nélkül, kártyával is – automatánál is" },
  ],
  /** Választható idősávok bolti átvételhez és bringás futárhoz. */
  slots: {
    bolt: ["9–12", "12–15", "15–17", "17–19"],
    bringa: ["9–13", "13–17", "17–21"],
  },
} as const;

export const nav = [
  { href: "/webshop", label: "Webshop" },
  { href: "/csomagok", label: "Csomagok" },
  { href: "/bolt", label: "A bolt" },
  { href: "/hogyan-mukodik", label: "Így működik" },
  { href: "/termeloink", label: "Termelőink" },
  { href: "/naplo", label: "Napló" },
];

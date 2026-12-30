export interface Producer {
  id: string;
  name: string;
  place: string;
  /** Légvonalban, Budapesttől. */
  distanceKm: number;
  what: string;
  story: string;
  cert?: string;
  since: number;
}

/**
 * A hazai partnerek, akiktől közvetlenül vásárolunk. A termékoldalak innen
 * veszik a termelő nevét, a /termeloink oldal pedig mindet bemutatja.
 */
export const producers: Producer[] = [
  {
    id: "sarret",
    name: "Sárréti Biogazdaság",
    place: "Püspökladány, Hajdú-Bihar",
    distanceKm: 175,
    what: "Zab, zabpehely",
    story:
      "A Sárrét szélén negyven hektáron, vetésforgóban termelnek zabot, amelyet a saját kis üzemükben hengerelnek. Huszonöt kilós papírzsákban hozzák, a zsákokat a következő szállításkor visszavisszük.",
    cert: "Ökológiai tanúsítás: HU-ÖKO-00 (minta)",
    since: 2019,
  },
  {
    id: "kanyar",
    name: "Kanyar Malom és Tésztaműhely",
    place: "Nagymaros, Pest",
    distanceKm: 40,
    what: "Tönkölyliszt, tönkölytészta",
    story:
      "Családi vízimalomból lett kisüzem a Dunakanyarban. A tönkölyt a környékbeli gazdáktól veszik, kővel őrlik, a tésztát pedig bronzmatricán húzzák és lassan szárítják.",
    since: 2020,
  },
  {
    id: "perc",
    name: "Perc Pörkölő",
    place: "Budapest, XI. kerület",
    distanceKm: 1,
    what: "Szemes kávé",
    story:
      "Két utcányira tőlünk pörkölnek, kedden és pénteken. A kávét visszaváltható, rozsdamentes vödörben hozzák át biciklivel – ez a legrövidebb beszállítói utunk.",
    since: 2019,
  },
  {
    id: "fuszal",
    name: "Fűszál Gyógynövénykert",
    place: "Őriszentpéter, Vas",
    distanceKm: 215,
    what: "Szálas gyógyteák",
    story:
      "Az Őrségben, vegyszermentes kiskertben termesztik és kézzel szedik a kamillát, a citromfüvet és a levendulát; a hársat a saját fáikról gyűjtik. Árnyékban, természetes légmozgással szárítanak.",
    since: 2021,
  },
  {
    id: "kovirozsa",
    name: "Kövirózsa Manufaktúra",
    place: "Balatonfüred, Veszprém",
    distanceKm: 110,
    what: "Szilárd sampon, szappan, krémdezodor",
    story:
      "Egy gyógyszerész és egy vegyészmérnök közös műhelye. Minden receptúrájuk bejelentett kozmetikum, a teljes INCI-listát mi is kiírjuk. A termékeket csomagolás nélkül, ládában kapjuk.",
    since: 2019,
  },
  {
    id: "tisztaforras",
    name: "Tisztaforrás Műhely",
    place: "Vác, Pest",
    distanceKm: 32,
    what: "Mosogatószer, folyékony mosószer",
    story:
      "Növényi alapú, biológiailag lebomló tisztítószereket kevernek kis tételekben. Húszliteres kannákban szállítanak, amelyeket kimosva visszakapnak tőlünk – egy kanna átlagosan harmincszor fordul.",
    since: 2020,
  },
  {
    id: "bodza",
    name: "Bodza-tanya",
    place: "Kiskunfélegyháza, Bács-Kiskun",
    distanceKm: 105,
    what: "Luffa szivacs",
    story:
      "Alföldi kisgazdaság, ahol a luffatököt lugason nevelik, a termést a száron hagyják megszáradni, majd kézzel hámozzák. Fehérítés nélkül kerül hozzánk.",
    since: 2022,
  },
  {
    id: "oltes",
    name: "Öltés Műhely",
    place: "Pécs, Baranya",
    distanceKm: 170,
    what: "Vászontáska",
    story:
      "Megváltozott munkaképességű varrónőket foglalkoztató szociális műhely. A táskáinkat tőlük rendeljük, festetlen bio pamutvászonból.",
    since: 2021,
  },
];

export function getProducer(id?: string): Producer | undefined {
  return id ? producers.find((p) => p.id === id) : undefined;
}

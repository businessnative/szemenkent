import { linePrice } from "./format";
import { getProduct, type Packaging } from "./products";

export interface Bundle {
  slug: string;
  name: string;
  kind: "kezdo" | "ajandek";
  lead: string;
  image: string;
  imagePosition?: string;
  items: { slug: string; amount: number; packaging: Packaging }[];
  /** Ha meg van adva, a csomag létszámra és időre skálázható; ez az alapértelmezés. */
  scale?: { people: number; weeks: number };
}

/** Egy tétel mennyisége a választott létszámhoz és időtartamhoz igazítva. */
export function scaleItems(b: Bundle, people: number, weeks: number): Bundle["items"] {
  if (!b.scale) return b.items;
  const factor = (people / b.scale.people) * (weeks / b.scale.weeks);
  return b.items.map((i) => {
    const p = getProduct(i.slug);
    if (!p) return i;
    const raw = i.amount * factor;
    const stepped = Math.round(raw / p.step) * p.step;
    return { ...i, amount: Math.min(p.max, Math.max(p.min, stepped)) };
  });
}

export function itemsPrice(items: Bundle["items"]): number {
  return items.reduce((sum, i) => {
    const p = getProduct(i.slug);
    return p ? sum + linePrice(p, i.amount) : sum;
  }, 0);
}

/**
 * Összeállított csomagok: egy koppintással a kosárba kerül minden tétel,
 * ott viszont külön-külön módosíthatók. A csomag ára a tételek összege.
 */
export const bundles: Bundle[] = [
  {
    slug: "csaladi-kamra",
    name: "Családi kamra-alap",
    kind: "kezdo",
    lead: "Zab, rizs, tészta, lencse, liszt – állítsd be, hányan vagytok és mennyi időre kéritek.",
    image: "/images/sets/set-kamra.jpg",
    imagePosition: "center 55%",
    scale: { people: 4, weeks: 2 },
    items: [
      { slug: "zabpehely", amount: 1000, packaging: "papir" },
      { slug: "basmati-rizs", amount: 1000, packaging: "papir" },
      { slug: "tonkolyteszta", amount: 1000, packaging: "papir" },
      { slug: "voroslencse", amount: 500, packaging: "papir" },
      { slug: "tonkolyliszt", amount: 1000, packaging: "papir" },
    ],
  },
  {
    slug: "alberlet-kezdo",
    name: "Albérlet-kezdő",
    kind: "kezdo",
    lead: "Egy embernek, egy polcra, 5 000 Ft alatt: reggeli, két vacsoraalap, mosószóda és egy fogkefe.",
    image: "/images/sets/set-alberlet.jpg",
    imagePosition: "65% 60%",
    items: [
      { slug: "zabpehely", amount: 500, packaging: "papir" },
      { slug: "voroslencse", amount: 300, packaging: "papir" },
      { slug: "tonkolyteszta", amount: 500, packaging: "papir" },
      { slug: "mososzoda", amount: 500, packaging: "papir" },
      { slug: "bambusz-fogkefe", amount: 1, packaging: "nincs" },
    ],
  },
  {
    slug: "furdoszoba-valtas",
    name: "Fürdőszoba-váltás",
    kind: "kezdo",
    lead: "Négy csere, amivel a fürdőszobai flakonok nagy része eltűnik.",
    image: "/images/sets/set-furdo.jpg",
    imagePosition: "55% center",
    items: [
      { slug: "szilard-sampon", amount: 1, packaging: "nincs" },
      { slug: "kezmuves-szappan", amount: 1, packaging: "nincs" },
      { slug: "bambusz-fogkefe", amount: 2, packaging: "nincs" },
      { slug: "luffa", amount: 1, packaging: "nincs" },
    ],
  },
  {
    slug: "tiszta-otthon",
    name: "Tiszta otthon alapcsomag",
    kind: "kezdo",
    lead: "Mosószóda, citromsav, ecet, mosogatószer és egy kefe – ennyi kell a takarításhoz.",
    image: "/images/sets/set-otthon.jpg",
    imagePosition: "60% 55%",
    items: [
      { slug: "mososzoda", amount: 1000, packaging: "papir" },
      { slug: "citromsav", amount: 500, packaging: "papir" },
      { slug: "etelecet", amount: 1000, packaging: "uveg" },
      { slug: "mosogatoszer", amount: 500, packaging: "uveg" },
      { slug: "mosogatokefe", amount: 1, packaging: "nincs" },
    ],
  },
  {
    slug: "ajandek-kaveszunet",
    name: "Kávészünet",
    kind: "ajandek",
    lead: "Frissen pörkölt kávé, esti tea és egy marék mandula – tanárnak, kollégának, szomszédnak.",
    image: "/images/sets/gift-kaveszunet.jpg",
    items: [
      { slug: "szemes-kave", amount: 250, packaging: "uveg" },
      { slug: "gyogytea", amount: 50, packaging: "papir" },
      { slug: "mandula", amount: 200, packaging: "papir" },
    ],
  },
  {
    slug: "ajandek-kenyeztetes",
    name: "Kényeztetés",
    kind: "ajandek",
    lead: "Körömvirágos szappan, levendulás sampon, luffa és krémdezodor – kézműves, hazai, szép.",
    image: "/images/sets/gift-kenyeztetes.jpg",
    imagePosition: "center 55%",
    items: [
      { slug: "kezmuves-szappan", amount: 1, packaging: "nincs" },
      { slug: "szilard-sampon", amount: 1, packaging: "nincs" },
      { slug: "luffa", amount: 1, packaging: "nincs" },
      { slug: "dezodor", amount: 1, packaging: "nincs" },
    ],
  },
  {
    slug: "ajandek-elso-lepesek",
    name: "Első lépések",
    kind: "ajandek",
    lead: "Kulacs, vászontáska és hálós szatyor annak, aki most kezdené.",
    image: "/images/sets/gift-elso-lepesek.jpg",
    imagePosition: "center 45%",
    items: [
      { slug: "kulacs", amount: 1, packaging: "nincs" },
      { slug: "vaszontaska", amount: 1, packaging: "nincs" },
      { slug: "halos-szatyor", amount: 1, packaging: "nincs" },
    ],
  },
];

export function bundlePrice(b: Bundle): number {
  return itemsPrice(b.items);
}

import { articles } from "./journal";
import { containers, getProduct, type Allergen, type Packaging, type Product } from "./products";

/**
 * A „Kamrám” alkalmazás adatmodellje és számításai. Minden adat a vásárló
 * eszközén él (localStorage) – nincs fiók, nincs szerveroldali szinkron.
 */

export type Pace = "lassan" | "atlagosan" | "gyorsan";

export interface PantryItem {
  slug: string;
  /** Mennyiség az utolsó frissítéskor (g / ml / db). */
  amount: number;
  /** Ennyi volt tele – ehhez viszonyítjuk a szintet. */
  full: number;
  updatedAt: string;
  pace: Pace;
}

export interface ListItem {
  slug: string;
  amount: number;
  packaging: Packaging;
  /** Lakáskassza: kié a tétel (üres = közös). */
  who?: string;
}

export interface OwnJar {
  id: string;
  name: string;
  /** Űrtartalom ml-ben. */
  capacity: number;
  /** Üres súly grammban. */
  tare: number;
  slug?: string;
}

export interface Occasion {
  id: string;
  name: string;
  /** MM-DD */
  date: string;
  budget: number;
  given: { year: number; text: string }[];
}

export interface AppData {
  people: number;
  allergens: Allergen[];
  pantry: PantryItem[];
  list: ListItem[];
  jarsReturned: number;
  ownJars: OwnJar[];
  occasions: Occasion[];
  flatmates: string[];
  stamps: number;
  usedTokens: string[];
  orderDay: string | null;
}

export const emptyData: AppData = {
  people: 2,
  allergens: [],
  pantry: [],
  list: [],
  jarsReturned: 0,
  ownJars: [],
  occasions: [],
  flatmates: [],
  stamps: 0,
  usedTokens: [],
  orderDay: null,
};

export const APP_KEY = "szemenkent-kamram-v1";
export const STAMPS_FOR_REWARD = 10;

const paceFactor: Record<Pace, number> = { lassan: 0.5, atlagosan: 1, gyorsan: 2 };

/** Heti fogyás fejenként (g / ml); a `flat` tételek háztartásonként fogynak. */
const weekly: Record<string, { use: number; flat?: boolean }> = {
  zabpehely: { use: 200 },
  "basmati-rizs": { use: 150 },
  tonkolyteszta: { use: 200 },
  voroslencse: { use: 80 },
  csicseriborso: { use: 60 },
  quinoa: { use: 50 },
  tonkolyliszt: { use: 150 },
  mandula: { use: 60 },
  kesudio: { use: 40 },
  "aszalt-sargabarack": { use: 40 },
  "szemes-kave": { use: 110 },
  gyogytea: { use: 10 },
  olivaolaj: { use: 60 },
  mososzoda: { use: 90, flat: true },
  mosodio: { use: 15, flat: true },
  citromsav: { use: 40, flat: true },
  etelecet: { use: 120, flat: true },
  mosogatoszer: { use: 80, flat: true },
  "folyekony-mososzer": { use: 130, flat: true },
};

/** Darabos termékek várható élettartama napokban (egy darab, egy fő). */
const lifetime: Record<string, number> = {
  "szilard-sampon": 100,
  "kezmuves-szappan": 45,
  "bambusz-fogkefe": 90,
  luffa: 60,
  dezodor: 90,
  mosogatokefe: 120,
};

const DAY = 86_400_000;

/** Napi fogyás az adott háztartásban (g / ml / db naponta). 0 = nem fogyó tárgy. */
export function dailyUse(p: Product, people: number, pace: Pace): number {
  const f = paceFactor[pace];
  if (p.unit === "db") {
    const days = lifetime[p.slug];
    if (!days) return 0;
    const shared = p.slug === "mosogatokefe" || p.slug === "luffa";
    return ((shared ? 1 : people) / days) * f;
  }
  const w = weekly[p.slug];
  if (!w) return 0;
  // A háztartási szerek nem egyenes arányban fogynak a létszámmal.
  const scale = w.flat ? 1 + 0.35 * (people - 1) : people;
  return ((w.use * scale) / 7) * f;
}

export interface PantryStatus {
  item: PantryItem;
  product: Product;
  remaining: number;
  /** 0–1 */
  level: number;
  /** Hány nap múlva fogy el; null = nem fogyó tárgy. */
  daysLeft: number | null;
}

export function pantryStatus(item: PantryItem, people: number, now = Date.now()): PantryStatus | null {
  const product = getProduct(item.slug);
  if (!product) return null;
  const rate = dailyUse(product, people, item.pace);
  const elapsed = Math.max(0, (now - new Date(item.updatedAt).getTime()) / DAY);
  const remaining = Math.max(0, item.amount - rate * elapsed);
  return {
    item,
    product,
    remaining,
    level: item.full > 0 ? Math.min(1, remaining / item.full) : 0,
    // 0 csak akkor, ha tényleg üres; ami még van, az legalább egy napra elég.
    daysLeft: rate > 0 ? (remaining <= 0 ? 0 : Math.max(1, Math.round(remaining / rate))) : null,
  };
}

export function daysLabel(days: number | null): string {
  if (days === null) return "nem fogyó";
  if (days <= 0) return "elfogyott";
  if (days === 1) return "holnapig elég";
  if (days < 14) return `kb. ${days} napra elég`;
  if (days < 60) return `kb. ${Math.round(days / 7)} hétre elég`;
  return `kb. ${Math.round(days / 30)} hónapra elég`;
}

/** Hány betétes edény van a vásárlónál a korábbi rendelések alapján. */
export function jarsFromOrders(orders: { items: { slug: string; amount: number; packaging: Packaging }[] }[]) {
  let count = 0;
  let deposit = 0;
  for (const o of orders) {
    for (const i of o.items) {
      const p = getProduct(i.slug);
      if (!p) continue;
      const c = containers(p, i.amount, i.packaging);
      count += c.count;
      deposit += c.count * c.each;
    }
  }
  return { count, deposit };
}

/** Receptek a kamra tartalma szerint rangsorolva. */
export function recipesFromPantry(pantry: PantryItem[], people: number) {
  const have = new Map(
    pantry.flatMap((i) => {
      const s = pantryStatus(i, people);
      return s ? [[i.slug, s.remaining] as const] : [];
    }),
  );
  return articles
    .filter((a) => a.ingredients)
    .map((a) => {
      const missing = a.ingredients!.filter((i) => (have.get(i.slug) ?? 0) < (i.used ?? i.amount));
      return { article: a, missing, ready: missing.length === 0, owned: a.ingredients!.length - missing.length };
    })
    .sort((x, y) => x.missing.length - y.missing.length);
}

/** A következő előfordulás napjainak száma egy MM-DD dátumig. */
export function daysUntil(mmdd: string, now = new Date()): number {
  const [m, d] = mmdd.split("-").map(Number);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), m - 1, d);
  if (next < today) next = new Date(now.getFullYear() + 1, m - 1, d);
  return Math.round((next.getTime() - today.getTime()) / DAY);
}

export const MONTHS_LONG = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];

export function dateLabel(mmdd: string): string {
  const [m, d] = mmdd.split("-").map(Number);
  return `${MONTHS_LONG[m - 1]} ${d}.`;
}

/** Mosási adagoló: vízkeménység, töltet és szennyezettség alapján. */
export function washDose(hardness: "lagy" | "kozepes" | "kemeny", load: "fel" | "teli", dirt: "enyhe" | "atlagos" | "eros") {
  const base = load === "teli" ? 40 : 25;
  const dirtF = { enyhe: 0.8, atlagos: 1, eros: 1.3 }[dirt];
  const hardF = { lagy: 0.85, kozepes: 1, kemeny: 1.15 }[hardness];
  return {
    detergent: Math.round((base * dirtF * hardF) / 5) * 5,
    soda: hardness === "lagy" ? 0 : hardness === "kozepes" ? 1 : 2,
    citric: 1,
    sodaOnly: Math.round(((load === "teli" ? 2 : 1) * dirtF) * 2) / 2,
  };
}

/** A hónap kóstolója: három termék, 50 grammos próbaadagban. */
export function tastingOfMonth(now = new Date()): string[] {
  const pool = ["quinoa", "csicseriborso", "kesudio", "aszalt-sargabarack", "gyogytea", "mandula", "voroslencse", "szemes-kave", "tonkolyteszta"];
  const start = (now.getMonth() * 3) % pool.length;
  return [0, 1, 2].map((k) => pool[(start + k) % pool.length]);
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

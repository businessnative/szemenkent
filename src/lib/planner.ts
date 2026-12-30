import { linePrice } from "./format";
import { depositFor, getProduct, type CategoryId, type Packaging } from "./products";

export interface PlanItem {
  slug: string;
  amount: number;
  packaging: Packaging;
  cost: number;
}

interface Staple {
  slug: string;
  area: CategoryId;
  /** Mennyiség fejenként; `flat` esetén háztartásonként. */
  per: number;
  flat?: boolean;
  /** Fejenkénti darabszámnál: ennyi emberre jut egy darab. */
  share?: number;
  packaging: Packaging;
}

/** Fontossági sorrendben: ami a legtöbb csomagolást váltja ki és a legtöbbször fogy, az van elöl. */
const staples: Staple[] = [
  { slug: "zabpehely", area: "kamra", per: 500, packaging: "papir" },
  { slug: "tonkolyteszta", area: "kamra", per: 500, packaging: "papir" },
  { slug: "mososzoda", area: "haztartas", per: 500, flat: true, packaging: "papir" },
  { slug: "bambusz-fogkefe", area: "furdo", per: 1, packaging: "nincs" },
  { slug: "voroslencse", area: "kamra", per: 300, packaging: "papir" },
  { slug: "basmati-rizs", area: "kamra", per: 500, packaging: "papir" },
  { slug: "kezmuves-szappan", area: "furdo", per: 1, share: 2, packaging: "nincs" },
  { slug: "mosogatoszer", area: "haztartas", per: 500, flat: true, packaging: "uveg" },
  { slug: "tonkolyliszt", area: "kamra", per: 500, packaging: "papir" },
  { slug: "szilard-sampon", area: "furdo", per: 1, share: 2, packaging: "nincs" },
  { slug: "citromsav", area: "haztartas", per: 250, flat: true, packaging: "papir" },
  { slug: "csicseriborso", area: "kamra", per: 250, packaging: "papir" },
  { slug: "etelecet", area: "haztartas", per: 1000, flat: true, packaging: "uveg" },
  { slug: "mandula", area: "kamra", per: 100, packaging: "papir" },
  { slug: "mosogatokefe", area: "haztartas", per: 1, flat: true, packaging: "nincs" },
  { slug: "szemes-kave", area: "kamra", per: 250, flat: true, packaging: "papir" },
  { slug: "luffa", area: "furdo", per: 1, flat: true, packaging: "nincs" },
  { slug: "aszalt-sargabarack", area: "kamra", per: 100, packaging: "papir" },
  { slug: "folyekony-mososzer", area: "haztartas", per: 1000, flat: true, packaging: "uveg" },
];

export function buildPlan(budget: number, people: number, areas: CategoryId[]): { items: PlanItem[]; total: number } {
  const items: PlanItem[] = [];
  let total = 0;

  for (const s of staples) {
    if (!areas.includes(s.area)) continue;
    const p = getProduct(s.slug);
    if (!p) continue;

    const wanted = s.flat ? s.per : s.share ? Math.ceil(people / s.share) * s.per : s.per * people;
    // Ha a teljes adag nem fér bele, megpróbáljuk a felét – így a kis keret is ad értelmes kosarat.
    for (const raw of [wanted, wanted / 2]) {
      const amount = Math.min(p.max, Math.max(p.min, Math.round(raw / p.step) * p.step));
      const cost = linePrice(p, amount) + depositFor(p, amount, s.packaging);
      if (total + cost <= budget) {
        items.push({ slug: s.slug, amount, packaging: s.packaging, cost });
        total += cost;
        break;
      }
      if (amount <= p.min) break;
    }
  }
  return { items, total };
}

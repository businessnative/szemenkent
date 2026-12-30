import { linePrice } from "./format";
import { containers, getProduct, packagingOptions, type Packaging, type Product } from "./products";
import { shop } from "./site";

/**
 * A rendelés árazása és ellenőrzése. Ugyanezt a kódot futtatja a böngésző
 * (élő összesítő) és a szerver (/api/rendeles) – a szerver SOSEM a böngésző
 * által küldött árakban bízik, hanem a katalógusból számol újra.
 */

export interface OrderItemInput {
  slug: string;
  amount: number;
  packaging: Packaging;
}

export interface OrderInput {
  items: OrderItemInput[];
  name: string;
  email: string;
  phone: string;
  shipping: string;
  zip?: string;
  city?: string;
  street?: string;
  /** Bolti átvétel idősávja vagy a kért szállítási nap. */
  slot?: string;
  payment: string;
  note?: string;
  /** Ennyi korábbi betétdíjas üveget ad vissza a vásárló. */
  returnedJars?: number;
  gift?: boolean;
  giftMessage?: string;
  giftWrap?: string;
  /** Céges számla adatai, ha kérik. */
  company?: string;
  taxNumber?: string;
  billingAddress?: string;
  terms?: boolean;
}

export interface PricedLine extends OrderItemInput {
  key: string;
  product: Product;
  price: number;
  jars: number;
  /** A tételhez tartozó teljes betét (üveg vagy kanna). */
  deposit: number;
  containerLabel: string;
}

export interface PricedOrder {
  lines: PricedLine[];
  subtotal: number;
  deposit: number;
  /** A visszaadott üvegekért jóváírt betét (legfeljebb a fizetendő betét + részösszeg). */
  depositCredit: number;
  shipping: number;
  freeShipping: boolean;
  total: number;
}

export const MAX_RETURNED_JARS = 20;

export function priceLines(items: OrderItemInput[]): PricedLine[] {
  return items.flatMap((i) => {
    const product = getProduct(i.slug);
    if (!product) return [];
    const packaging = packagingOptions(product).includes(i.packaging) ? i.packaging : packagingOptions(product)[0];
    const stepped = Math.round(i.amount / product.step) * product.step;
    const amount = Math.min(product.max, Math.max(product.min, stepped || product.min));
    const c = containers(product, amount, packaging);
    return [
      {
        slug: product.slug,
        amount,
        packaging,
        key: `${product.slug}:${packaging}`,
        product,
        price: linePrice(product, amount),
        jars: c.count,
        deposit: c.count * c.each,
        containerLabel: c.label,
      },
    ];
  });
}

export function priceOrder(items: OrderItemInput[], shippingId: string, returnedJars = 0): PricedOrder {
  const lines = priceLines(items);
  const subtotal = lines.reduce((s, l) => s + l.price, 0);
  const deposit = lines.reduce((s, l) => s + l.deposit, 0);
  const method = shop.shippingMethods.find((m) => m.id === shippingId) ?? shop.shippingMethods[0];
  const freeShipping = subtotal >= shop.freeShippingFrom;
  const shipping = freeShipping ? 0 : method.price;
  const jars = Math.min(MAX_RETURNED_JARS, Math.max(0, Math.floor(returnedJars) || 0));
  const depositCredit = Math.min(jars * shop.jarDeposit, subtotal + deposit);
  return { lines, subtotal, deposit, depositCredit, shipping, freeShipping, total: subtotal + deposit + shipping - depositCredit };
}

export function validateOrder(input: Partial<OrderInput>): Record<string, string> {
  const e: Record<string, string> = {};
  if (!input.items?.length || priceLines(input.items).length === 0) e.items = "A kosár üres.";
  if (!input.name?.trim()) e.name = "Add meg a neved.";
  if (!/^\S+@\S+\.\S+$/.test(input.email ?? "")) e.email = "Érvényes e-mail-címet kérünk.";
  if (!/^[+\d][\d\s/()-]{7,}$/.test(input.phone ?? "")) e.phone = "Add meg a telefonszámod.";
  if (!shop.shippingMethods.some((m) => m.id === input.shipping)) e.shipping = "Válassz átvételi módot.";
  if (!shop.paymentMethods.some((m) => m.id === input.payment)) e.payment = "Válassz fizetési módot.";
  if (input.shipping && input.shipping !== "bolt") {
    if (!/^\d{4}$/.test(input.zip ?? "")) e.zip = "Négy számjegy.";
    if (!input.city?.trim()) e.city = "Add meg a települést.";
    if (!input.street?.trim()) {
      e.street = input.shipping === "automata" ? "Melyik automatába kéred?" : "Add meg a címet.";
    }
  }
  if (input.shipping === "bringa" && !e.zip && !/^1\d{3}$/.test(input.zip ?? "")) {
    e.zip = "A bringás futár csak Budapesten jár.";
  }
  if (input.shipping && input.shipping !== "bolt" && input.items?.some((i) => i.packaging === "sajat")) {
    e.shipping = "Saját edénybe csak bolti átvétellel tudunk kimérni.";
  }
  if (input.company !== undefined && input.company !== "") {
    if (!/^\d{8}-\d-\d{2}$/.test(input.taxNumber ?? "")) e.taxNumber = "Az adószám formátuma: 12345678-1-12.";
    if (!input.billingAddress?.trim()) e.billingAddress = "Add meg a számlázási címet.";
  }
  if (!input.terms) e.terms = "A rendeléshez el kell fogadnod a feltételeket.";
  return e;
}

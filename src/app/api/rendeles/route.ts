import { qty } from "@/lib/format";
import { MAX_RETURNED_JARS, priceOrder, validateOrder, type OrderInput, type OrderItemInput } from "@/lib/order";
import { shop } from "@/lib/site";
import { clean, saveRecord, shortId } from "@/lib/storage";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Hibás kérés." }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 60) : [];
  const items: OrderItemInput[] = rawItems.flatMap((i) => {
    if (!i || typeof i !== "object") return [];
    const r = i as Record<string, unknown>;
    if (typeof r.slug !== "string" || typeof r.amount !== "number" || !Number.isFinite(r.amount)) return [];
    return [{ slug: r.slug, amount: r.amount, packaging: (r.packaging as OrderItemInput["packaging"]) ?? "nincs" }];
  });

  const input: OrderInput = {
    items,
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    shipping: clean(body.shipping, 20),
    zip: clean(body.zip, 4),
    city: clean(body.city, 80),
    street: clean(body.street, 160),
    slot: clean(body.slot, 60),
    payment: clean(body.payment, 20),
    note: clean(body.note, 1000),
    returnedJars: Math.min(MAX_RETURNED_JARS, Math.max(0, Math.floor(Number(body.returnedJars)) || 0)),
    gift: body.gift === true,
    giftMessage: clean(body.giftMessage, 300),
    giftWrap: clean(body.giftWrap, 60),
    company: clean(body.company, 160),
    taxNumber: clean(body.taxNumber, 20),
    billingAddress: clean(body.billingAddress, 240),
    terms: body.terms === true,
  };

  const errors = validateOrder(input);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  // Az árakat a szerver számolja a katalógusból – a böngésző által küldött összeg nem számít.
  const priced = priceOrder(input.items, input.shipping, input.returnedJars);
  const number = `SZ-${shortId()}`;
  const shippingMethod = shop.shippingMethods.find((m) => m.id === input.shipping)!;
  const paymentMethod = shop.paymentMethods.find((m) => m.id === input.payment)!;

  const record = {
    number,
    createdAt: new Date().toISOString(),
    customer: { name: input.name, email: input.email, phone: input.phone },
    shipping: {
      method: shippingMethod.name,
      slot: input.slot || null,
      address: input.shipping === "bolt" ? null : { zip: input.zip, city: input.city, street: input.street },
    },
    payment: paymentMethod.name,
    note: input.note || null,
    gift: input.gift ? { message: input.giftMessage || null, wrap: input.giftWrap || null } : null,
    invoice: input.company
      ? { company: input.company, taxNumber: input.taxNumber, address: input.billingAddress }
      : null,
    returnedJars: input.returnedJars ?? 0,
    lines: priced.lines.map((l) => ({
      slug: l.slug,
      name: l.product.name,
      amount: l.amount,
      unit: l.product.unit,
      packaging: l.packaging,
      jars: l.jars,
      price: l.price,
    })),
    totals: {
      subtotal: priced.subtotal,
      deposit: priced.deposit,
      depositCredit: priced.depositCredit,
      shipping: priced.shipping,
      total: priced.total,
    },
  };

  try {
    await saveRecord("rendelesek", number, record);
  } catch (err) {
    console.error("[szemenkent:rendelesek] mentési hiba", err);
    return Response.json({ error: "Most nem sikerült rögzíteni a rendelést. Próbáld újra pár perc múlva." }, { status: 503 });
  }

  return Response.json({
    number,
    name: input.name.split(/\s+/).pop(),
    email: input.email,
    shipping: shippingMethod.name,
    slot: input.slot || null,
    payment: paymentMethod.name,
    gift: input.gift,
    total: priced.total,
    deposit: priced.deposit,
    depositCredit: priced.depositCredit,
    shippingPrice: priced.shipping,
    lines: priced.lines.map((l) => ({ name: l.product.name, amount: qty(l.amount, l.product.unit), price: l.price })),
  });
}

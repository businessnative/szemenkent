import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowRight, Box, Jar, Leaf, Refresh } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { ft, portionPrice, unitPriceLabel } from "@/lib/format";
import { articles } from "@/lib/journal";
import { getProducer } from "@/lib/producers";
import { CROSS_CONTACT, allergenNote, getCategory, getProduct, products } from "@/lib/products";
import { shop } from "@/lib/site";
import { PurchasePanel } from "./PurchasePanel";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.short,
    openGraph: { images: [{ url: p.image }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const producer = getProducer(product.producer);
  const allergens = allergenNote(product);
  const perPortion = portionPrice(product);
  const portionLabel = product.portion?.label ?? product.uses?.label;
  const recipes = articles.filter((a) => a.ingredients?.some((i) => i.slug === product.slug));
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category && p.bestseller),
  ].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    category: category.name,
    offers: {
      "@type": "Offer",
      priceCurrency: "HUF",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <div className="wrap pt-8 md:pt-10">
        <nav aria-label="Morzsamenü" className="text-sm text-ink/55">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/webshop" className="hover:text-ink">
                Webshop
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/webshop?kategoria=${category.id}`} className="hover:text-ink">
                {category.name}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      <section className="wrap grid gap-x-16 gap-y-10 pb-24 pt-8 md:pb-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <ViewTransition name={`termek-${product.slug}`} share="morph" default="none">
              <div id="termek-kep" className="arch relative mx-auto aspect-[4/5] max-w-[34rem] bg-oat">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 44vw, 92vw"
                  className="object-cover"
                  style={{ objectPosition: product.imagePosition ?? "center" }}
                />
              </div>
            </ViewTransition>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <ul className="flex flex-wrap gap-2" data-reveal="fade">
            {product.badges.map((b) => (
              <li key={b} className="badge !bg-mist">
                {b}
              </li>
            ))}
          </ul>
          <h1 className="display mt-5 text-[clamp(2.6rem,5.2vw,4.6rem)]">
            <span className="line-mask">
              <span>{product.name}</span>
            </span>
          </h1>
          <p className="mt-4 text-[1.12rem] text-ink/70" data-reveal style={{ ["--d" as string]: "150ms" }}>
            {product.short}
          </p>
          <p className="mt-6 flex items-baseline gap-3" data-reveal style={{ ["--d" as string]: "220ms" }}>
            <span className="font-display text-[2rem] tabular-nums">{unitPriceLabel(product)}</span>
            <span className="text-[0.9rem] text-ink/65">áfával</span>
          </p>
          {perPortion !== null && portionLabel && (
            <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-honey/25 px-4 py-2 text-[0.92rem]" data-reveal style={{ ["--d" as string]: "260ms" }}>
              <strong className="font-medium tabular-nums">kb. {ft(perPortion)}</strong>
              <span className="text-ink/75">
                egy {portionLabel}
                {product.uses && <> · {product.uses.count} {product.uses.label}ra elég</>}
              </span>
            </p>
          )}

          <div className="mt-8" data-reveal style={{ ["--d" as string]: "300ms" }}>
            <PurchasePanel slug={product.slug} />
          </div>

          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-mist/70 px-5 py-4 text-[0.94rem]">
            <Leaf className="mt-0.5 shrink-0 text-moss" />
            <span>
              <strong className="font-medium">Ezzel megspórolsz</strong> {product.saves}
            </span>
          </p>

          {product.howTo && (
            <div className="mt-3 rounded-2xl bg-oat/70 px-5 py-5">
              <p className="eyebrow text-moss">Így használd – három lépésben</p>
              <ol className="mt-3 space-y-3">
                {product.howTo.map((step, i) => (
                  <li key={i} className="flex gap-3.5 text-[0.95rem]">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest font-display text-sm text-paper">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {allergens && (
            <div className="mt-3 rounded-2xl border border-ink/12 px-5 py-4 text-[0.94rem]">
              <p>
                <strong className="font-medium">Allergének:</strong> {allergens}
              </p>
              {product.unit !== "db" && <p className="mt-1.5 text-[0.86rem] text-ink/70">{CROSS_CONTACT}</p>}
            </div>
          )}

          {producer && (
            <Link
              href={`/termeloink#${producer.id}`}
              className="group mt-3 flex items-center justify-between gap-4 rounded-2xl border border-ink/12 px-5 py-4 transition-colors hover:border-ink/40"
            >
              <span>
                <span className="eyebrow block text-moss">Akitől hozzuk</span>
                <span className="mt-1.5 block font-display text-[1.35rem] leading-tight">{producer.name}</span>
                <span className="mt-1 block text-[0.88rem] text-ink/70">
                  {producer.place} · {producer.distanceKm} km-re a bolttól
                </span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors group-hover:bg-forest group-hover:text-paper">
                <ArrowRight width={16} height={16} />
              </span>
            </Link>
          )}

          {recipes.length > 0 && (
            <div className="mt-3 rounded-2xl bg-oat/70 px-5 py-4">
              <p className="eyebrow text-moss">Recept hozzá</p>
              <ul className="mt-2 space-y-1.5">
                {recipes.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/naplo/${r.slug}`} className="link text-[0.98rem]">
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 border-b rule">
            <details className="group border-t rule" open>
              <summary className="flex items-center justify-between py-5 text-[1.05rem] font-medium">
                Leírás <PlusMinus />
              </summary>
              <div className="pb-6 text-ink/75">
                <p>{product.description}</p>
                <p className="mt-4 text-[0.9rem] text-ink/70">Származás: {product.origin}</p>
                {product.cert && <p className="mt-1 text-[0.9rem] text-ink/70">{product.cert}</p>}
              </div>
            </details>
            <details className="group border-t rule">
              <summary className="flex items-center justify-between py-5 text-[1.05rem] font-medium">
                Részletek <PlusMinus />
              </summary>
              <dl className="space-y-3 pb-6 text-[0.95rem]">
                {product.details.map((d) => (
                  <div key={d.label} className="grid grid-cols-[7.5rem_1fr] gap-4">
                    <dt className="text-ink/65">{d.label}</dt>
                    <dd className="text-ink/80">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details className="group border-t rule">
              <summary className="flex items-center justify-between py-5 text-[1.05rem] font-medium">
                Szállítás és csomagolás <PlusMinus />
              </summary>
              <ul className="space-y-4 pb-6 text-[0.95rem] text-ink/80">
                <li className="flex gap-3">
                  <Box className="mt-0.5 shrink-0 text-moss" />
                  Újrahasznált kartondobozban, papír ragasztószalaggal küldjük. {ft(shop.freeShippingFrom)}{" "}
                  felett a szállítás ingyenes.
                </li>
                <li className="flex gap-3">
                  <Jar className="mt-0.5 shrink-0 text-moss" />
                  <span>{shop.jarPolicy}</span>
                </li>
                <li className="flex gap-3">
                  <Refresh className="mt-0.5 shrink-0 text-moss" />
                  Bolti átvételnél a saját edényedbe is kimérjük: válaszd a „Saját edénybe” lehetőséget.
                </li>
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section className="border-t rule">
        <div className="wrap py-20 md:py-28">
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.8rem)]" data-reveal>
            Jól megférnek egy polcon
          </h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 md:gap-x-8 lg:grid-cols-4">
            {related.map((p, i) => (
              <li key={p.slug} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

function PlusMinus() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M5 12h14" strokeLinecap="round" />
      <path d="M12 5v14" strokeLinecap="round" className="plus-v origin-center transition-transform duration-300" />
    </svg>
  );
}

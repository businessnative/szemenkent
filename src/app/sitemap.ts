import type { MetadataRoute } from "next";
import { articles } from "@/lib/journal";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/webshop", "/bolt", "/hogyan-mukodik", "/rolunk", "/naplo", "/kapcsolat"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...products.map((p) => ({ url: `${site.url}/webshop/${p.slug}` })),
    ...articles.map((a) => ({ url: `${site.url}/naplo/${a.slug}` })),
  ];
}

import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { ListsProvider } from "@/components/ListsProvider";
import { openingHours, site } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – csomagolásmentes bolt és webshop Budapesten`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  appleWebApp: { capable: true, title: "Kamrám", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  // Bemutató üzemmódban a keresők ne indexeljék a kitalált boltot.
  robots: site.demo ? { index: false, follow: false } : undefined,
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: site.name,
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    images: [{ url: "/images/editorial/store-counter.jpg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2b382a",
  viewportFit: "cover",
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hh = (n: number) => `${String(Math.floor(n)).padStart(2, "0")}:${n % 1 ? "30" : "00"}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.zip,
    addressCountry: "HU",
  },
  openingHoursSpecification: Object.entries(openingHours)
    .filter(([, v]) => v)
    .map(([d, v]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayNames[Number(d)],
      opens: hh(v![0]),
      closes: hh(v![1]),
    })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={`${fraunces.variable} ${instrument.variable}`}>
      <body className="grain flex min-h-dvh flex-col">
        <ListsProvider>
          <CartProvider>{children}</CartProvider>
        </ListsProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Pénztár", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="wrap pb-24 pt-10 md:pb-36 md:pt-16">
      <p className="eyebrow flex items-center gap-3 text-moss">
        <span className="h-px w-10 bg-current" />
        Pénztár
      </p>
      <h1 className="display mt-5 text-[clamp(2.6rem,6vw,5rem)]">
        Már csak <em className="text-clay">pár adat.</em>
      </h1>
      <CheckoutForm />
    </div>
  );
}

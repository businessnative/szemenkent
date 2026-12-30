import type { Metadata } from "next";
import { ThankYou } from "./ThankYou";

export const metadata: Metadata = { title: "Köszönjük a rendelést", robots: { index: false } };

export default function ThankYouPage() {
  return <ThankYou />;
}

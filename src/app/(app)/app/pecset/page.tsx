import type { Metadata } from "next";
import { Stamp } from "./Stamp";

export const metadata: Metadata = { title: "Pecsét", robots: { index: false } };

export default function StampPage() {
  return <Stamp />;
}

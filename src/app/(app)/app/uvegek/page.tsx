import type { Metadata } from "next";
import { Jars } from "./Jars";

export const metadata: Metadata = { title: "Üvegek" };

export default function JarsPage() {
  return <Jars />;
}

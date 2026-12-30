import type { Metadata } from "next";
import { Suspense } from "react";
import { Pantry } from "./Pantry";

export const metadata: Metadata = { title: "Kamra" };

export default function PantryPage() {
  return (
    <Suspense>
      <Pantry />
    </Suspense>
  );
}

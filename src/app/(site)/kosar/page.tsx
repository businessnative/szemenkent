import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Kosár", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kosár"
        title={
          <>
            A te <em className="text-clay">kosarad.</em>
          </>
        }
      />
      <CartView />
    </>
  );
}

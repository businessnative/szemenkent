import type { Metadata } from "next";
import { CartToast } from "@/components/CartToast";
import { AppDataProvider } from "@/components/app/AppData";
import { AppShell } from "@/components/app/AppShell";

export const metadata: Metadata = {
  title: { default: "Kamrám", template: "%s · Kamrám" },
  description: "A Szemenként alkalmazása: kamraleltár fogyásbecsléssel, üvegnyilvántartás, következő kosár.",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppDataProvider>
      <AppShell>{children}</AppShell>
      <CartToast />
    </AppDataProvider>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BudgetPlanner } from "./BudgetPlanner";

export const metadata: Metadata = {
  title: "Keret-tervező",
  description: "Írd be, mennyit költenél és hányan vagytok – összerakunk egy csomagolásmentes kosarat, ami belefér.",
};

export default function PlannerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Keret-tervező"
        title={
          <>
            Mennyiből <em className="text-clay">mire futja?</em>
          </>
        }
        lead="Mondd meg, mennyit szánnál rá és hányan vagytok. Összerakunk egy kosarat a leggyakrabban fogyó alapokból – te pedig bármit kivehetsz vagy módosíthatsz belőle."
      />
      <BudgetPlanner />
    </>
  );
}

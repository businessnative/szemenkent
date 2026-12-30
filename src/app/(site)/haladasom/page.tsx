import type { Metadata } from "next";
import { Progress } from "./Progress";

export const metadata: Metadata = {
  title: "Haladásom",
  description: "Mennyi csomagolást spóroltál meg eddig – a rendeléseidből számolva.",
  robots: { index: false },
};

export default function ProgressPage() {
  return <Progress />;
}

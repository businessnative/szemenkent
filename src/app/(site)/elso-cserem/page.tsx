import type { Metadata } from "next";
import { Quiz } from "./Quiz";

export const metadata: Metadata = {
  title: "Első cserém – kvíz",
  description: "Négy kérdés, és megmondjuk, melyik három cserével érdemes kezdened a hulladékcsökkentést.",
};

export default function QuizPage() {
  return <Quiz />;
}

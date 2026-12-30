import type { Metadata } from "next";
import { Counter } from "./Counter";

export const metadata: Metadata = {
  title: "Pult – bolti nézet",
  description: "A Szemenként pultjánál használt segéd: a vásárló üvegkódjából nettó súlyt és árat számol.",
  robots: { index: false },
};

export default function CounterPage() {
  return <Counter />;
}

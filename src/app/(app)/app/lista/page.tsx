import type { Metadata } from "next";
import { NextList } from "./NextList";

export const metadata: Metadata = { title: "Következő kosár" };

export default function ListPage() {
  return <NextList />;
}

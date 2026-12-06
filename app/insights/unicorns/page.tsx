import type { Metadata } from "next";
import { unicorns, listsUpdated } from "@/content/lists";
import { UnicornsView } from "./UnicornsView";
import "../lists.css";

export const metadata: Metadata = {
  title: "Unicorns",
  description: "Private companies valued at $1bn or more — by region and sector, with Latin America’s fastest risers. From the Private Wealth Institute.",
  alternates: { canonical: "/insights/unicorns" },
};

export default function UnicornsPage() {
  return <UnicornsView data={unicorns} updated={listsUpdated} />;
}

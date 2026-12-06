import type { Metadata } from "next";
import { getUnicorns } from "@/lib/founder-data";
import { UnicornsView } from "./UnicornsView";
import "../lists.css";

export const metadata: Metadata = {
  title: "Unicorns",
  description: "Private companies valued at $1bn or more — by region and sector, with Latin America’s fastest risers. From the Private Wealth Institute.",
  alternates: { canonical: "/insights/unicorns" },
};

export const revalidate = 300;

export default async function UnicornsPage() {
  const { items, updated } = await getUnicorns();
  return <UnicornsView data={items} updated={updated} />;
}

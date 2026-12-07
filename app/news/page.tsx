import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { NewsIndex } from "./NewsIndex";

export const metadata: Metadata = { title: "Daily brief", alternates: { canonical: "/news" }, description: "The daily brief from the Private Wealth Institute: fortunes, new companies and failures that matter to owners and families, by region.", ...shareMeta({ title: "Daily brief", cardTitle: "Today in private wealth", kicker: "Daily brief", path: "/news" }) };
export const revalidate = 300;

// /news?region=… is served by /news/r/[region] (see next.config.ts), so this page and each region are built ahead and cached.
export default function News() {
  return <NewsIndex />;
}

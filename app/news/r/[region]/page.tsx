import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { notFound } from "next/navigation";
import { REGIONS, regionLabel } from "@/lib/news";
import { NewsIndex } from "../../NewsIndex";

type P = { params: Promise<{ region: string }> };
export const revalidate = 300;
export const dynamicParams = false;
export const generateStaticParams = () => REGIONS.map((r) => ({ region: r.key }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { region } = await params;
  return { title: `Daily brief · ${regionLabel(region)}`, alternates: { canonical: `/news?region=${region}` }, ...shareMeta({ title: `Daily brief · ${regionLabel(region)}`, cardTitle: "Today in private wealth", kicker: `Daily brief · ${regionLabel(region)}`, path: `/news?region=${region}` }), description: `The Private Wealth Institute’s daily brief for ${regionLabel(region)}: fortunes, new companies and failures that matter to owners and families.` };
}

/** One region of the daily brief. Visitors reach it as /news?region=… */
export default async function NewsRegion({ params }: P) {
  const { region } = await params;
  if (!REGIONS.some((r) => r.key === region)) notFound();
  return <NewsIndex region={region} />;
}

import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { getLatam } from "@/lib/founder-data";
import { RichListView } from "./RichListView";
import { JsonLd, abs, breadcrumbLd, orgId } from "@/lib/seo";
import "../../lists.css";

export const metadata: Metadata = {
  title: "Rich lists: Latin America",
  description: "The largest fortunes in Brazil, Mexico, Chile, Colombia, Argentina and Peru — who holds them, where the money came from, built or inherited.",
  alternates: { canonical: "/insights/rich-lists/latin-america" },
  ...shareMeta({ title: "Rich lists: Latin America", kicker: "Insights · Lists", path: "/insights/rich-lists/latin-america", description: "The largest fortunes in Brazil, Mexico, Chile, Colombia, Argentina and Peru." }),
};

export const revalidate = 300;

export default async function RichListPage() {
  const { lists, updated } = await getLatam();
  const people = Object.values(lists).flat();
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Insights", "/insights"], ["Rich lists: Latin America", "/insights/rich-lists/latin-america"]]), {
        "@context": "https://schema.org", "@type": "Dataset", "@id": abs("/insights/rich-lists/latin-america#dataset"), url: abs("/insights/rich-lists/latin-america"), name: "Rich lists: Latin America",
        description: `The largest fortunes in ${Object.keys(lists).join(", ")}: ${people.length} people, the source of each fortune, the industry, whether it was built or inherited, and net worth.${updated ? ` Updated ${updated}.` : ""}`,
        creator: { "@id": orgId }, publisher: { "@id": orgId }, isAccessibleForFree: true, inLanguage: "en-GB", spatialCoverage: Object.keys(lists).map((c) => ({ "@type": "Country", name: c })), keywords: ["rich list", "billionaires", "Latin America"],
      }, ...Object.entries(lists).map(([c, l]) => ({ "@context": "https://schema.org", "@type": "ItemList", name: `Richest people in ${c}`, itemListElement: l.map((f, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Person", name: f.name, description: `${f.source} (${f.industry}) · ${f.origin.toLowerCase()} · net worth US$${f.worthBn}bn` } })) }))]} />
      <RichListView data={lists} updated={updated} />
    </>
  );
}

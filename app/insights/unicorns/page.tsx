import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { getUnicorns } from "@/lib/founder-data";
import { UnicornsView } from "./UnicornsView";
import { JsonLd, abs, breadcrumbLd, orgId } from "@/lib/seo";
import "../lists.css";

export const metadata: Metadata = {
  title: "Unicorns",
  description: "Private companies valued at $1bn or more — by region and sector, with Latin America’s fastest risers. From the Private Wealth Institute.",
  alternates: { canonical: "/insights/unicorns" },
  ...shareMeta({ title: "Unicorns", kicker: "Insights · Lists", path: "/insights/unicorns", description: "Private companies valued at $1bn or more — by region and sector." }),
};

export const revalidate = 300;

export default async function UnicornsPage() {
  const { items, updated } = await getUnicorns();
  const top = [...items].sort((a, b) => b.valueBn - a.valueBn);
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Insights", "/insights"], ["Unicorns", "/insights/unicorns"]]), {
        "@context": "https://schema.org", "@type": "Dataset", "@id": abs("/insights/unicorns#dataset"), url: abs("/insights/unicorns"), name: "Unicorns — private companies valued at $1bn or more",
        description: `${items.length} private companies valued at US$1bn or more, by region and sector, with valuation and the year each became a unicorn.${updated ? ` Updated ${updated}.` : ""}`,
        creator: { "@id": orgId }, publisher: { "@id": orgId }, isAccessibleForFree: true, inLanguage: "en-GB", keywords: ["unicorns", "startups", "valuations", "venture capital"],
        variableMeasured: [{ "@type": "PropertyValue", name: "Valuation", unitText: "USD billion" }, { "@type": "PropertyValue", name: "Year it became a unicorn" }],
      }, { "@context": "https://schema.org", "@type": "ItemList", name: "Most valuable unicorns", itemListElement: top.slice(0, 25).map((u, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Organization", name: u.name, description: `${u.what} · ${u.country} · ${u.sector} · valued at US$${u.valueBn}bn` } })) }]} />
      <UnicornsView data={items} updated={updated} />
    </>
  );
}

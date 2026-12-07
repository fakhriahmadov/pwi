import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import Link from "next/link";
import { getCountries, getWeights, getCalcSettings, reviewed } from "@/lib/founder-data";
import { MoveTools } from "./MoveTools";
import "../founders.css";
import { JsonLd, abs, breadcrumbLd, orgId } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Founder visas & residence routes in 34 countries" },
  description: "Compare startup, investment, digital nomad and talent visas in 34 countries: cost, company tax, minimum stay, permanent residence and citizenship.",
  alternates: { canonical: "/founders/move" },
  ...shareMeta({ title: "Founder visas & residence routes in 34 countries", cardTitle: "Move & build", kicker: "Founder hub · 34 countries", path: "/founders/move", description: "Compare startup, investment, digital nomad and talent visas in 34 countries." }),
};

export const revalidate = 300;

export default async function Move() {
  const [countries, weights, cfg] = await Promise.all([getCountries(), getWeights(), getCalcSettings()]);
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Founder hub", "/founders"], ["Move & build", "/founders/move"]]), { "@context": "https://schema.org", "@type": "CollectionPage", "@id": abs("/founders/move"), url: abs("/founders/move"), name: "Founder visas and residence routes", description: `Startup, investment, digital nomad and talent residence routes in ${countries.length} countries, compared and ranked.`, isPartOf: { "@id": abs("/#website") }, publisher: { "@id": orgId }, lastReviewed: reviewed, mainEntity: { "@type": "ItemList", itemListElement: countries.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/founders/move/${c.slug}`), name: `${c.name}: ${c.route}` })) } }]} />
      <section className="fh-ink">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(40px, 6vw, 64px)", ["--g" as string]: "24px" }}>
          <Link href="/founders" className="fh-k" style={{ textDecoration: "none" }}>← Founder hub</Link>
          <h1 className="fh-h1" style={{ fontSize: "clamp(44px, 10vw, 136px)", lineHeight: .92 }}>Move &amp; build<span className="dot">.</span></h1>
          <p className="fh-lead">Compare founder residence routes side by side, estimate what the move costs, and see what you keep from your company’s profit in each country.</p>
          <div className="row" style={{ ["--g" as string]: "8px 24px", paddingTop: 8 }}>
            {[["#finder", "Find your route"], ["#compare", "Compare countries"], ["#cost", "Relocation cost"], ["#tax", "What you keep"], ["#guide", "Country guides"]].map(([h, l]) => <a key={h} href={h} style={{ color: "var(--paper)", fontSize: 14 }}>{l}</a>)}
          </div>
        </div>
      </section>
      <MoveTools countries={countries} reviewed={reviewed} weights={weights} cfg={cfg} />
    </>
  );
}

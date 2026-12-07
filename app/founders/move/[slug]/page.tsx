import type { Metadata } from "next";
import { shareMeta } from "@/lib/og";
import { IntroLink } from "../../IntroLink";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countries as BASE, type AltRoute } from "@/content/founders";
import { getCountries, reviewed } from "@/lib/founder-data";
import { mainType, slugify, theName } from "@/lib/founder-score";
import { eur, eurK } from "@/lib/money";
import { JsonLd, abs, breadcrumbLd, orgId, seoTitle, seoDesc } from "@/lib/seo";
import "../../founders.css";

export const revalidate = 300;
export const generateStaticParams = () => BASE.map((x) => ({ slug: slugify(x.name) }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCountries()).find((x) => x.slug === slug);
  if (!c) return {};
  const n = 1 + c.alts.filter((a) => a.open).length;
  return {
    title: seoTitle(`${c.name} founder visa & residence options`),
    description: seoDesc(`${c.route} and ${n - 1 ? `${n - 1} other route${n > 2 ? "s" : ""}` : "no other routes"} to live and build a company in ${theName(c.name)}: investment, permanent residence (${yrs(c.prYears).toLowerCase()}), company tax ${c.cit}%, stay and citizenship.`),
    alternates: { canonical: `/founders/move/${slug}` },
    ...shareMeta({ title: `${c.name} founder visa & residence options`, cardTitle: c.name, kicker: "Founder hub · Visas & residence", path: `/founders/move/${slug}` }),
  };
}

const altFacts = (a: AltRoute): [string, string][] => ([
  ["Investment", a.invNote || (a.inv ? `From ${eurK(a.inv)}` : "None")],
  ["Government fee", a.fee != null ? (a.fee ? `${eur(a.fee)} per person` : "None") : ""],
  ["Processing", a.time || ""],
  ["Valid for", a.valid || ""],
  ["Renewal needs", a.renew || ""],
  ["Permanent residence", a.pr || yrs(a.prYears)],
  ["Minimum stay", a.stay || "—"],
  ["What you need", (a.need || []).map((n) => `• ${n}`).join("\n")],
] as [string, string][]).filter(([, v]) => v);

const yrs = (n: number) => (n >= 99 ? "No path" : n === 0 ? "From the start" : `After ${n} year${n > 1 ? "s" : ""}`);

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getCountries();
  const i = all.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = all[i], prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
  const routes = [
    { id: "main", type: mainType(c), name: c.route, open: true, note: c.who, facts: [["Investment", c.invNote], ["Government fee", `${eur(c.fee)} per person`], ["Processing", c.time], ["Valid for", c.valid], ["Renewal needs", c.renew], ["Permanent residence", c.pr], ["Minimum stay", c.stay]] as [string, string][] },
    ...c.alts.map((a) => ({ id: slugify(a.name), type: a.type, name: a.name, open: a.open, note: a.note, facts: altFacts(a) })),
  ];
  const url = abs(`/founders/move/${slug}`);
  const faq: [string, string][] = [
    [`What is the founder visa in ${theName(c.name)}?`, `${c.route}. ${c.who} Investment: ${c.invNote}. Government fee: ${eur(c.fee)} per person. Processing: ${c.time}. Valid for: ${c.valid}.`],
    [`How long until permanent residence in ${theName(c.name)}?`, `${c.pr}. Minimum stay: ${c.stay}.`],
    [`When can you get citizenship in ${theName(c.name)}?`, `${c.citizen}. Dual citizenship: ${c.dual}. Language test: ${c.lang}.`],
    [`What is company tax in ${theName(c.name)}?`, `${c.cit}%${c.retained ? ", charged only when profit is paid out" : ""}. Top personal income tax: ${c.pit}. Dividend tax: ${c.div}%.`],
    ...(c.alts.some((a) => a.open) ? [[`What other residence routes does ${c.name} offer?`, c.alts.filter((a) => a.open).map((a) => `${a.name} (${a.type.toLowerCase()}): ${a.note}${a.invNote ? `. Investment: ${a.invNote}` : a.inv ? `. From ${eurK(a.inv)}` : ""}`).join(". ") + "."] as [string, string]] : []),
  ];
  const ld = [
    breadcrumbLd([["Founder hub", "/founders"], ["Move & build", "/founders/move"], [c.name, `/founders/move/${slug}`]]),
    { "@context": "https://schema.org", "@type": "WebPage", "@id": url, url, name: `${c.name}: founder visa and residence options`, description: `Ways to live and build a company in ${theName(c.name)}, compared.`, inLanguage: "en-GB", isPartOf: { "@id": abs("/#website") }, publisher: { "@id": orgId }, about: { "@type": "Country", name: c.name }, lastReviewed: reviewed },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const tags = [c.eu ? "EU member" : "Outside the EU", c.english ? "English widely used" : null, `Company tax ${c.cit}%${c.retained ? " (on paid-out profit)" : ""}`].filter(Boolean) as string[];
  return (
    <>
      <JsonLd data={ld} />
      <section className="fh-ink">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(40px, 5vw, 64px)", ["--g" as string]: "22px" }}>
          <nav aria-label="Breadcrumb" className="row" style={{ ["--g" as string]: "6px", fontSize: 13 }}><Link href="/founders" className="fh-k" style={{ textDecoration: "none" }}>Founder hub</Link><span className="fh-k" aria-hidden="true">/</span><Link href="/founders/move" className="fh-k" style={{ textDecoration: "none" }}>Move &amp; build</Link></nav>
          <h1 className="fh-h1" style={{ fontSize: "clamp(48px, 10vw, 136px)", lineHeight: .92 }}>{c.name}<span className="dot">.</span></h1>
          <p className="fh-lead">{routes.filter((r) => r.open).length === 1 ? "One way" : `${routes.filter((r) => r.open).length} ways`} to live and build a company in {theName(c.name)} — what {routes.filter((r) => r.open).length === 1 ? "it asks" : "each asks"} for, how long until you can stay for good, and what you pay in tax.</p>
          <div className="row" style={{ ["--g" as string]: "8px" }}>{tags.map((t) => <span key={t} className="cp-tag">{t}</span>)}</div>
        </div>
      </section>

      <section>
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(32px, 4vw, 56px)", ["--g" as string]: "24px" }}>
          <div className="stack" style={{ ["--g" as string]: "8px" }}><span className="fh-k">Visa options</span><h2 className="fh-h2">Ways to live there<span className="dot">.</span></h2></div>
          <div className="cp-grid al" style={{ ["--rows" as string]: "4" }}>
            {routes.map((r, k) => (
              <article key={r.id} id={r.id} className={`cp-route${k === 0 ? " main" : ""}${r.open ? "" : " closed"}`}>
                <div className="row between" style={{ ["--g" as string]: "8px", alignItems: "center" }}><span className="mv-badge">{r.type}</span>{k === 0 && <span className="cp-flag">Main founder route</span>}{!r.open && <span className="cp-flag closed">Closed to new applicants</span>}</div>
                <h3 className="cp-h3">{r.name}</h3>
                <p className="cp-note">{r.note}</p>
                <dl className="cp-dl">{r.facts.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--sand)" }}>
        <div className="fh-wrap" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(40px, 5vw, 72px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "32px 48px" }}>
          {([
            ["Citizenship", [["Permanent residence", c.pr], ["Citizenship", c.citizen], ["Dual citizenship", c.dual], ["Language test", c.lang]]],
            ["Tax", [["Company tax", `${c.cit}%${c.retained ? " — only on profit paid out" : ""}`], ["Top personal tax", c.pit], ["Dividend tax", `${c.div}%`]]],
            ["First-year costs", [["Company set-up and lawyers", eur(c.setup)], ["Accounting per year", eur(c.acct)], ["Permit fee per person", eur(c.fee)], ["Family", c.cost.family]]],
          ] as [string, [string, string][]][]).map(([t, rows]) => (
            <div key={t} className="stack" style={{ ["--g" as string]: "10px" }}>
              <h2 className="cp-h3" style={{ borderBottom: "1px solid var(--ink)", paddingBottom: 8 }}>{t}</h2>
              <dl className="cp-dl">{rows.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(40px, 5vw, 72px)", ["--g" as string]: "32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "24px 40px" }}>
            {([["What you usually need", c.need, "var(--ink)"], ["Pros", c.pros, "var(--ink)"], ["Cons", c.cons, "var(--red)"]] as [string, string[], string][]).map(([t, list, col]) => (
              <div key={t} className="stack" style={{ borderTop: `1px solid ${col}`, paddingTop: 12, ["--g" as string]: "8px" }}>
                <span className="fh-lbl">{t}</span>
                <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6, fontSize: 15 }}>{list.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="fh-card row between" style={{ ["--g" as string]: "16px", alignItems: "center", padding: "clamp(20px, 3vw, 32px)" }}>
            <div className="stack" style={{ ["--g" as string]: "4px", maxWidth: "52ch" }}><span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500 }}>Planning a move to {theName(c.name)}?</span><span style={{ fontSize: 14, color: "var(--ink-body)" }}>We introduce you to lawyers, banks and accountants we work with there.</span></div>
            <div className="row" style={{ ["--g" as string]: "10px" }}><IntroLink country={c.name} route={c.route} /><Link href="/founders/move#compare" className="fh-btn ghost">Compare countries</Link></div>
          </div>
          <nav aria-label="More countries" className="row between" style={{ ["--g" as string]: "12px", borderTop: "1px solid var(--line)", paddingTop: 16, fontSize: 15 }}>
            <Link href={`/founders/move/${prev.slug}`} className="mv-link">← {prev.name}</Link>
            <Link href="/founders/move#finder" className="mv-link">Back to your ranking</Link>
            <Link href={`/founders/move/${next.slug}`} className="mv-link">{next.name} →</Link>
          </nav>
          <p className="fh-note">An overview, not legal or tax advice. Rules, fees and processing times change — always confirm with the official source before you apply. Last reviewed: {reviewed}.</p>
        </div>
      </section>
    </>
  );
}

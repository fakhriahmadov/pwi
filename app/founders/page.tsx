import type { Metadata } from "next";
import Link from "next/link";
import { getCountries } from "@/lib/founder-data";
import { ProfileForm } from "./ProfileForm";
import { CompanyCost } from "./CompanyCost";
import { RaisePlanner } from "./RaisePlanner";
import "./founders.css";

export const metadata: Metadata = {
  title: "Founder hub",
  description: "Add your company, cost a company set-up in 34 countries — incorporation, accounting, tax and the residence permit that comes with it — and plan your raise.",
  alternates: { canonical: "/founders" },
};

const ROUTES = ["Portugal", "Spain", "UAE", "United Kingdom"];

export const revalidate = 300;

export default async function FounderHub() {
  const countries = await getCountries();
  const routes = ROUTES.map((n) => countries.find((c) => c.name === n)).filter(Boolean);
  return (
    <>
      <section className="fh-ink">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(40px, 6vw, 72px)", ["--g" as string]: "clamp(30px, 6vw, 64px)" }}>
          <div className="stack" style={{ ["--g" as string]: "24px" }}>
            <span className="fh-k">For founders</span>
            <h1 className="fh-h1">Founder hub<span className="dot">.</span></h1>
            <p className="fh-lead">Put your company in front of the institute’s network of owners, family offices and investors — and find the country to build it in.</p>
          </div>
          <div className="fh-steps">
            <a href="#start" className="fh-step"><span className="n">01 · Create</span><b>Add your company</b><span>A short profile: what you build, your stage and what you need.</span></a>
            <a href="#cost" className="fh-step"><span className="n">02 · Cost it</span><b>Set up the company</b><span>Incorporation, accounting and tax — and the residence permit that comes with it.</span></a>
            <Link href="/founders/move" className="fh-step"><span className="n">03 · Move</span><b>Build in another country</b><span>Founder visas and residence routes, country by country.</span></Link>
          </div>
        </div>
      </section>

      <section id="start" className="fh-sec">
        <div className="fh-wrap stack" style={{ ["--g" as string]: "32px" }}>
          <div className="stack" style={{ ["--g" as string]: "10px", maxWidth: 720 }}>
            <span className="fh-k">Create</span>
            <h2 className="fh-h2">Add your company<span className="dot">.</span></h2>
            <p style={{ margin: 0, color: "var(--ink-body)" }}>Our team reviews every profile before it is shared with the institute’s network.</p>
          </div>
          <ProfileForm />
        </div>
      </section>

      <CompanyCost countries={countries} />
      <RaisePlanner />

      <section className="fh-ink fh-sec">
        <div className="fh-wrap stack" style={{ ["--g" as string]: "28px" }}>
          <div className="row between" style={{ ["--g" as string]: "16px", alignItems: "flex-end" }}>
            <div className="stack" style={{ ["--g" as string]: "10px" }}><span className="fh-k">Move</span><h2 className="fh-h2">Build in another country<span className="dot">.</span></h2></div>
            <Link href="/founders/move" className="fh-btn">Find your route →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0 32px" }}>
            {routes.map((r) => (
              <Link key={r!.name} href="/founders/move" style={{ borderTop: "1px solid var(--ink-line)", padding: "18px 0", display: "flex", flexDirection: "column", gap: 4, textDecoration: "none", color: "var(--paper)" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500 }}>{r!.name}</span>
                <span style={{ fontSize: 14, color: "var(--stone)" }}>{r!.route}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

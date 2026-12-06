import type { Metadata } from "next";
import Link from "next/link";
import { getCountries, getCalcSettings } from "@/lib/founder-data";
import { ProfileForm } from "./ProfileForm";
import { CompanyCost } from "./CompanyCost";
import { RaisePlanner } from "./RaisePlanner";
import "./founders.css";

export const metadata: Metadata = {
  title: "Founder hub",
  description: "Cost a company set-up in 34 countries — incorporation, accounting, tax and the residence permit that comes with it — find where to build, and join a network of partners, suppliers and customers at Future. Summit and our events.",
  alternates: { canonical: "/founders" },
};

const ROUTES = ["Portugal", "Spain", "UAE", "United Kingdom"];

export const revalidate = 300;

export default async function FounderHub() {
  const [countries, cfg] = await Promise.all([getCountries(), getCalcSettings()]);
  const routes = ROUTES.map((n) => countries.find((c) => c.name === n)).filter(Boolean);
  return (
    <>
      <section className="fh-ink">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(40px, 6vw, 72px)", ["--g" as string]: "clamp(30px, 6vw, 64px)" }}>
          <div className="stack" style={{ ["--g" as string]: "24px" }}>
            <span className="fh-k">For founders</span>
            <h1 className="fh-h1">Founder hub<span className="dot">.</span></h1>
            <p className="fh-lead">Cost your company set-up, find the country to build it in, and meet partners, suppliers and customers through the institute’s network — at Future. Summit and our events.</p>
          </div>
          <div className="fh-steps al" style={{ ["--rows" as string]: "3" }}>
            <a href="#cost" className="fh-step"><span className="n">01 · Cost it</span><b>Set up the company</b><span>Incorporation, accounting and tax — and the residence permit that comes with it.</span></a>
            <Link href="/founders/move" className="fh-step"><span className="n">02 · Move</span><b>Build in another country</b><span>Founder visas and residence routes, country by country.</span></Link>
            <a href="#start" className="fh-step"><span className="n">03 · Create</span><b>Add your company</b><span>Join the network — partners, suppliers and customers — and get invited to Future. Summit and our events.</span></a>
          </div>
        </div>
      </section>

      <CompanyCost countries={countries} cfg={cfg} />
      <RaisePlanner cfg={cfg} />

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

      <section id="start" className="fh-sec">
        <div className="fh-wrap stack" style={{ ["--g" as string]: "32px" }}>
          <div className="stack" style={{ ["--g" as string]: "10px", maxWidth: 720 }}>
            <span className="fh-k">Create · join the network</span>
            <h2 className="fh-h2">Add your company<span className="dot">.</span></h2>
            <p style={{ margin: 0, color: "var(--ink-body)" }}>Tell us what you build and who you want to meet. We introduce founders to partners, suppliers and customers in the institute’s network, and invite the best fits to Future. Summit and our private events. Our team reviews every profile first.</p>
          </div>
          <ProfileForm />
        </div>
      </section>
    </>
  );
}

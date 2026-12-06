import type { Metadata } from "next";
import Link from "next/link";
import { getCountries, getWeights, getCalcSettings, reviewed } from "@/lib/founder-data";
import { MoveTools } from "./MoveTools";
import "../founders.css";

export const metadata: Metadata = {
  title: "Move & build — founder visas and residence routes",
  description: "Find your residence route in 34 countries: startup visas, real estate and investment routes, digital nomad and talent visas — with costs, taxes, minimum stay and citizenship compared.",
  alternates: { canonical: "/founders/move" },
};

export const revalidate = 300;

export default async function Move() {
  const [countries, weights, cfg] = await Promise.all([getCountries(), getWeights(), getCalcSettings()]);
  return (
    <>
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

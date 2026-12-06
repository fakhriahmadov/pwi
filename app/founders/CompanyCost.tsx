"use client";
import { useState } from "react";
import type { Country } from "@/content/founders";
import { eur, eurK } from "@/lib/money";

/** "Set up your company": one-off and yearly costs of a company in each country, and the residence rights it brings. */
export function CompanyCost({ countries }: { countries: Country[] }) {
  const [ci, setCi] = useState(0);
  const [people, setPeople] = useState(2);
  const [team, setTeam] = useState(3);
  const [profit, setProfit] = useState(250000);
  const c = countries[ci], k = c.cost;
  const once: [string, number][] = [["Incorporation and registration", k.inc], ["Lawyers and residence application", k.legal], ["Residence permit fees", c.fee * people]];
  const tax = c.retained ? 0 : (c.cit / 100) * profit;
  const year: [string, number, string][] = [["Registered office", k.office, "address and mail"], ["Accounting and filings", k.acct, "bookkeeping, annual accounts, tax returns"], ["Payroll administration", k.pay * team, `${team} people`], ["Company tax", tax, c.retained ? `€0 while profit stays in the company; ${c.cit}% when paid out` : `${c.cit}% of ${eurK(profit)} profit`]];
  const mx = Math.max(1, ...once.map((l) => l[1]), ...year.map((l) => l[1]));
  const bar = (v: number, col: string) => ({ display: "block", height: 10, width: `${v ? Math.max(1, (v / mx) * 100) : 0}%`, background: col });
  const yearly = year.reduce((a, l) => a + l[1], 0);
  const ben: [string, string][] = [["Residence permit", k.permit], ["Permanent residence", c.pr], ["Family", k.family], ["Market access", k.market], ["Company tax", c.cit + "%" + (c.retained ? " on profit paid out" : "")], ["Top personal tax", c.pit], ["Renewal needs", c.renew], ["Minimum stay", c.stay], ["Citizenship", c.citizen + (c.dual === "Yes" ? " · dual allowed" : c.dual === "No" ? " · dual not allowed" : " · dual limited")]];
  return (
    <section id="cost" className="fh-ink fh-sec" style={{ borderTop: "1px solid var(--ink-line)" }}>
      <div className="fh-wrap stack" style={{ ["--g" as string]: "32px" }}>
        <div className="row between" style={{ ["--g" as string]: "16px", alignItems: "flex-end" }}>
          <div className="stack" style={{ ["--g" as string]: "10px", maxWidth: 680 }}><span className="fh-k">Calculator</span><h2 className="fh-h2">Set up your company<span className="dot">.</span></h2><p style={{ margin: 0, color: "var(--sand-2)" }}>What it costs to incorporate and run a company in each country for a year — and the residence rights it gives you.</p></div>
          <span className="fh-badge">Indicative figures</span>
        </div>
        <div role="group" aria-label="Country" className="row" style={{ ["--g" as string]: "6px" }}>{countries.map((x, i) => <button key={x.name} type="button" className="fh-cbtn" aria-pressed={i === ci} onClick={() => setCi(i)}>{x.name}</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "20px 40px" }}>
          <div className="fh-sl"><div className="fh-sl-top"><label className="fh-lbl" htmlFor="cc-ppl">Residence permits needed</label><span className="fh-sl-v">{people}</span></div><input id="cc-ppl" type="range" min={1} max={6} value={people} onChange={(e) => setPeople(+e.target.value)} /></div>
          <div className="fh-sl"><div className="fh-sl-top"><label className="fh-lbl" htmlFor="cc-team">People on payroll</label><span className="fh-sl-v">{team}</span></div><input id="cc-team" type="range" min={0} max={30} value={team} onChange={(e) => setTeam(+e.target.value)} /></div>
          <div className="fh-sl"><div className="fh-sl-top"><label className="fh-lbl" htmlFor="cc-profit">Expected profit per year</label><span className="fh-sl-v">{eurK(profit)}</span></div><input id="cc-profit" type="range" min={0} max={2000000} step={25000} value={profit} onChange={(e) => setProfit(+e.target.value)} /></div>
        </div>
        <div className="row" style={{ ["--g" as string]: "24px clamp(32px, 5vw, 64px)", alignItems: "flex-start" }}>
          <div className="fh-panel min0" style={{ flex: "999 1 520px" }}>
            <div className="stack" style={{ ["--g" as string]: "4px" }}><span className="fh-lbl">First year in {c.name}</span><span className="fh-big">{eur(once.reduce((a, l) => a + l[1], 0) + yearly)}</span><span style={{ fontSize: 14, color: "var(--ink-muted)" }}>then about {eur(yearly)} a year to keep it running</span></div>
            <div className="stack" style={{ ["--g" as string]: "0" }}>
              <span className="fh-lbl" style={{ padding: "6px 0", borderBottom: "1px solid var(--ink)" }}>Setting up · once</span>
              {once.map(([l, v]) => <div key={l} className="fh-line"><span style={{ fontSize: 14 }}>{l}</span><span className="fh-track"><span style={bar(v, "var(--ink)")} /></span><span className="v">{eur(v)}</span></div>)}
              <span className="fh-lbl" style={{ padding: "18px 0 6px", borderBottom: "1px solid var(--ink)" }}>Running · each year</span>
              {year.map(([l, v, n]) => <div key={l} className="fh-line"><span style={{ fontSize: 14, display: "flex", flexDirection: "column" }}><span>{l}</span><span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{n}</span></span><span className="fh-track"><span style={bar(v, l === "Company tax" ? "var(--red)" : "#B5B0A8")} /></span><span className="v">{eur(v)}</span></div>)}
            </div>
          </div>
          <div className="stack min0" style={{ flex: "1 1 320px", ["--g" as string]: "8px" }}>
            <span className="fh-k">What you get</span>
            {ben.map(([l, v]) => <div key={l} className="fh-ben"><span>{l}</span><span>{v}</span></div>)}
            <a href="/founders/move" style={{ color: "var(--paper)", fontSize: 14, fontWeight: 600, paddingTop: 10 }}>Compare all countries, pros and cons →</a>
          </div>
        </div>
        <p className="fh-note">Indicative, not legal or tax advice. Lawyers and residence application cover a standard set-up with one founder visa; permit fees are government fees per person. Company tax uses the headline rate on your profit — in Estonia and Latvia it is due only when profit is paid out. Salaries and social security are not included.</p>
      </div>
    </section>
  );
}

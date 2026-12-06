"use client";
import { useState } from "react";
import type { Country } from "@/content/founders";
import { eur, eurK } from "@/lib/money";
import { CountryPicker } from "./CountryPicker";
import { CalcSlider } from "./CalcSlider";
import Link from "next/link";
import { NextStep } from "./NextStep";
import { contactHref } from "@/lib/enquiry-topics";
import { slugify, theName } from "@/lib/founder-score";
import type { CalcSettings } from "@/lib/founder-calc";

/** "Set up your company": one-off and yearly costs of a company in each country, and the residence rights it brings. */
export function CompanyCost({ countries, cfg }: { countries: Country[]; cfg: CalcSettings }) {
  const [ci, setCi] = useState(0);
  const [people, setPeople] = useState(cfg.ccPeople.def);
  const [team, setTeam] = useState(cfg.ccTeam.def);
  const [profit, setProfit] = useState(cfg.ccProfit.def);
  const c = countries[ci], k = c.cost;
  const once: [string, number][] = [["Incorporation and registration", k.inc], ["Lawyers and residence application", k.legal], ["Residence permit fees", c.fee * people]];
  const tax = c.retained || profit <= 0 ? 0 : (c.cit / 100) * profit;
  const year: [string, number, string][] = [["Registered office", k.office, "address and mail"], ["Accounting and filings", k.acct, "bookkeeping, annual accounts, tax returns"], ["Payroll administration", k.pay * team, team === 1 ? "1 person" : `${team} people`], ["Company tax", tax, profit < 0 ? "no tax on a loss" : profit === 0 ? "nothing to pay without a profit" : c.retained ? `€0 while profit stays in the company; ${c.cit}% when paid out` : `${c.cit}% of ${eurK(profit)} profit`]];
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
        <CountryPicker id="cc" countries={countries} index={ci} onPick={setCi} />
        <div className="al" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "20px 40px", ["--rows" as string]: "3" }}>
          <CalcSlider id="cc-ppl" cfg={cfg.ccPeople} value={people} show={String(people)} set={setPeople} />
          <CalcSlider id="cc-team" cfg={cfg.ccTeam} value={team} show={String(team)} set={setTeam} />
          <CalcSlider id="cc-profit" cfg={cfg.ccProfit} value={profit} show={profit === 0 ? "€0" : eurK(profit)} set={setProfit} />
        </div>
        <div className="row" style={{ ["--g" as string]: "24px clamp(32px, 5vw, 64px)", alignItems: "flex-start" }}>
          <div className="fh-panel min0" style={{ flex: "999 1 520px" }}>
            <div className="stack" style={{ ["--g" as string]: "4px" }}><span className="fh-lbl">First year in {theName(c.name)}</span><span className="fh-big">{eur(once.reduce((a, l) => a + l[1], 0) + yearly)}</span><span style={{ fontSize: 14, color: "var(--ink-muted)" }}>then about {eur(yearly)} a year to keep it running</span></div>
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
        <NextStep
          title={`Ready to set up in ${theName(c.name)}?`}
          text="We introduce you to company-formation partners, accountants and immigration lawyers we work with there. Your numbers go with the request, and you can edit everything before sending."
          primary={<Link className="fh-btn" href={contactHref({ topic: "move", subject: `Company set-up in ${theName(c.name)}`, about: c.name, message: ["Hello,", `I’d like to set up a company in ${theName(c.name)} and would like introductions to company-formation partners, accountants and immigration lawyers.`, [`Residence permits needed: ${people}`, `People on payroll: ${team}`, `Expected profit per year: ${eur(profit)}`, `Estimated first year (from your calculator): ${eur(once.reduce((a, l) => a + l[1], 0) + yearly)}, then about ${eur(yearly)} a year`].join("\n"), "When I’d like to start: \nAnything else: "].join("\n\n") })}>Get introductions in {theName(c.name)} →</Link>}
          secondary={{ href: `/founders/move/${slugify(c.name)}`, label: `Visa options in ${theName(c.name)}` }}
        />
        <p className="fh-note">Indicative, not legal or tax advice. Lawyers and residence application cover a standard set-up with one founder visa; permit fees are government fees per person. Company tax uses the headline rate on your profit — in Estonia and Latvia it is due only when profit is paid out. Salaries and social security are not included.</p>
      </div>
    </section>
  );
}

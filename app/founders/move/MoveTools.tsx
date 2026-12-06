"use client";
import Link from "next/link";
import { useState } from "react";
import type { Country } from "@/content/founders";
import { eur, eurK } from "@/lib/money";

type Route = { country: string; route: string; type: string; inv: number; pr: number; open: boolean; x: Country; cost: number; stayDays: number; stayText: string; cit: number };
const PLAN: Record<string, string[]> = { start: ["Startup", "Self-employed", "Investment", "Talent", "Free movement"], remote: ["Remote work", "Passive income", "Talent", "Free movement"], invest: ["Real estate", "Investment", "Passive income", "Free movement"] };
const TYPE_DESC: Record<string, string> = { Startup: "Visas for founders building a company", "Real estate": "Residence through buying property", Investment: "Residence through investing in companies or funds", "Remote work": "Live there while earning from abroad", "Passive income": "Live there on pensions, rents or dividends", Talent: "For people with a job offer or recognised talent", "Self-employed": "Permits for the self-employed", "Free movement": "EU citizens: just register as a resident" };
const PRI: [string, string][] = [["tax", "Low taxes"], ["pr", "Fast permanent residence"], ["cost", "Low running costs"], ["en", "English-speaking"], ["eu", "EU access"], ["budget", "Lowest investment"], ["stay", "Low minimum stay"], ["citizen", "Fast citizenship"], ["dual", "Keep my passport (dual citizenship)"]];
const pitN = (x: Country) => parseFloat(x.pit) || 0;
const altLine = (x: Country) => { const a = x.alts.find((r) => (r.type === "Real estate" || r.type === "Investment") && r.open); return a ? `${a.name} · from ${eurK(a.inv)}` : "—"; };
const ROWS: [string, (x: Country) => string][] = [["Investment", (x) => x.invNote], ["Gov. fee per person", (x) => eur(x.fee)], ["Processing", (x) => x.time], ["Valid for", (x) => x.valid], ["Real estate or investment route", altLine], ["Permanent residence", (x) => x.pr], ["Renewal needs", (x) => x.renew], ["Minimum stay", (x) => x.stay], ["Citizenship", (x) => x.citizen], ["Dual citizenship", (x) => x.dual], ["Language test", (x) => x.lang], ["Company tax", (x) => x.cit + "%" + (x.retained ? " (paid out only)" : "")], ["Top personal tax", (x) => x.pit], ["Dividend tax", (x) => x.div + "%"]];
const GROUPS: [string, string[]][] = [["The route", ["Investment", "Gov. fee per person", "Processing", "Valid for", "Real estate or investment route"]], ["Staying", ["Permanent residence", "Renewal needs", "Minimum stay"]], ["Citizenship", ["Citizenship", "Dual citizenship", "Language test"]], ["Tax", ["Company tax", "Top personal tax", "Dividend tax"]]];
const BEST: Record<string, (x: Country) => number> = { "Gov. fee per person": (x) => x.fee, "Company tax": (x) => x.cit, "Top personal tax": pitN, "Dividend tax": (x) => x.div };

function Slider({ id, label, value, min, max, step, show, set, hint }: { id: string; label: string; value: number; min: number; max: number; step: number; show: string; set: (n: number) => void; hint?: string }) {
  return <div className="fh-sl"><div className="fh-sl-top"><label className="fh-lbl" htmlFor={id}>{label}</label><span className="fh-sl-v">{show}</span></div>{hint && <span className="fh-hint">{hint}</span>}<input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} /></div>;
}

function Opt({ v, cur, set, label }: { v: string; cur: string; set: (s: string) => void; label: string }) {
  return <button type="button" className="fh-chip" aria-pressed={cur === v} onClick={() => set(v)}>{label}</button>;
}

export function MoveTools({ countries: C, reviewed }: { countries: Country[]; reviewed: string }) {
  const [i, setI] = useState(0);
  const [nat, setNat] = useState("non"), [plan, setPlan] = useState("start"), [budget, setBudget] = useState(100000), [fam, setFam] = useState("yes"), [pri, setPri] = useState<string[]>(["tax", "pr"]), [mode, setMode] = useState("country");
  const [cmp, setCmp] = useState(["Portugal", "Spain", "Greece"]);
  const [people, setPeople] = useState(2), [live, setLive] = useState(4000), [runway, setRunway] = useState(9);
  const [profit, setProfit] = useState(300000), [payout, setPayout] = useState(50);
  const c = C[i];

  // ---- Find your route ----
  const routes: Route[] = [];
  C.forEach((x) => {
    const cost = x.setup + x.acct;
    if (nat === "eu" && x.eu) { routes.push({ country: x.name, route: "Free movement — register as a resident", type: "Free movement", inv: 0, pr: 5, open: true, x, cost: x.acct, stayDays: 0, stayText: "Register after 3 months", cit: x.citYears }); return; }
    routes.push({ country: x.name, route: x.route, type: x.inv >= 100000 ? "Investment" : "Startup", inv: x.inv, pr: x.prYears, open: true, x, cost, stayDays: x.stayDays, stayText: x.stay, cit: x.citYears });
    x.alts.forEach((a) => routes.push({ country: x.name, route: a.name, type: a.type, inv: a.inv, pr: a.prYears, open: a.open, x, cost, stayDays: a.stayDays, stayText: a.stay, cit: a.prYears >= 99 ? 99 : x.citYears }));
  });
  const maxCost = Math.max(...routes.map((r) => r.cost)), maxInv = Math.max(1, ...routes.map((r) => r.inv));
  const score = (r: Route) => {
    const parts: Record<string, number> = { tax: 1 - ((r.x.cit / 35) * 0.5 + (pitN(r.x) / 56) * 0.5), pr: r.pr >= 99 ? 0 : 1 - Math.min(r.pr, 10) / 10, cost: 1 - r.cost / maxCost, en: r.x.english ? 1 : 0.2, eu: r.x.eu ? 1 : 0.1, budget: 1 - Math.sqrt(r.inv / maxInv), stay: 1 - Math.min(r.stayDays, 183) / 183, citizen: r.cit >= 99 ? 0 : 1 - Math.min(r.cit, 12) / 12, dual: r.x.dual === "Yes" ? 1 : r.x.dual === "Limited" ? 0.4 : 0 };
    const sel = pri.length ? pri : ["tax", "pr"];
    let sc = sel.reduce((a, k) => a + parts[k], 0) / sel.length;
    if (fam === "yes" && r.type === "Remote work") sc *= 0.92;
    return Math.max(0.05, Math.min(1, sc));
  };
  const ranked = routes.filter((r) => r.open && PLAN[plan].includes(r.type)).map((r) => ({ ...r, ok: r.inv <= budget, sc: score(r) })).sort((a, b) => Number(b.ok) - Number(a.ok) || b.sc - a.sc);
  const why = (r: (typeof ranked)[number]) => [r.inv ? `Needs ${eurK(r.inv)}${r.ok ? "" : " — over your budget"}` : "No investment needed", r.pr >= 99 ? "no permanent residence path" : r.pr === 0 ? "permanent from the start" : `permanent residence after ${r.pr} years`, `stay: ${r.stayText.toLowerCase()}`, `citizenship ${r.cit >= 99 ? "not generally available" : `after ${r.cit} years`}`, `company tax ${r.x.cit}%`].join(" · ");
  const best: typeof ranked = []; const seen = new Set<string>();
  ranked.forEach((r) => { if (!seen.has(r.country)) { seen.add(r.country); best.push(r); } });
  const types: Record<string, typeof ranked> = {};
  ranked.forEach((r) => { (types[r.type] = types[r.type] || []).push(r); });

  // ---- Compare ----
  const sel = cmp.map((n) => C.find((y) => y.name === n) || C[0]);
  const GL: [string, (x: Country) => number, (x: Country) => string][] = [["Investment", (x) => x.inv, (x) => (x.inv ? eurK(x.inv) : "None")], ["Permanent residence", (x) => (x.prYears >= 99 ? 999 : x.prYears), (x) => (x.prYears >= 99 ? "No path" : x.prYears === 0 ? "Day one" : x.prYears + " yrs")], ["Citizenship", (x) => x.citYears, (x) => (x.citYears >= 99 ? "Rare" : x.citYears + " yrs")], ["Company tax", (x) => x.cit, (x) => x.cit + "%"]];
  const isBest = (f: (x: Country) => number, k: number) => { const vals = sel.map(f), min = Math.min(...vals); return !vals.every((v) => v === min) && vals[k] === min; };

  // ---- Relocation cost ----
  const lines: [string, number][] = [[`Residence permits (${people} ${people === 1 ? "person" : "people"})`, c.fee * people], ["Company set-up and lawyers", c.setup], ["Accounting for the first year", c.acct], [`Living costs for ${runway} months`, live * runway]];
  const tot = lines.reduce((a, l) => a + l[1], 0), mx = Math.max(...lines.map((l) => l[1]));

  // ---- What you keep ----
  const sh = payout / 100;
  const tax = C.map((x) => {
    const corp = x.retained ? (x.cit / 100) * sh * profit : (x.cit / 100) * profit;
    const paid = x.retained ? sh * profit - corp : sh * (profit - corp);
    const divT = (x.div / 100) * paid;
    return { name: x.name, keep: paid - divT, tax: corp + divT, left: Math.max(0, profit - corp - paid) };
  }).sort((a, b) => b.keep - a.keep || a.tax - b.tax);
  const seg = (v: number, col: string) => ({ display: v > 0 ? "block" : "none", height: 14, width: `${(v / Math.max(1, profit)) * 100}%`, background: col });

  return (
    <>
      <section id="finder" className="fh-raised">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(40px, 5vw, 72px)", ["--g" as string]: "28px" }}>
          <div className="stack" style={{ ["--g" as string]: "10px", maxWidth: 680 }}><span className="fh-k">Find your route</span><h2 className="fh-h2">Tell us about you<span className="dot">.</span></h2><p style={{ margin: 0, color: "var(--sand-2)" }}>Answer five questions and we rank every country and residence route for you — startup visas, real estate and investment routes, digital nomad and talent visas.</p></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "24px 48px" }}>
            <div className="fh-sl"><span className="fh-lbl" id="f-nat">Your passport</span><div role="group" aria-labelledby="f-nat" className="row" style={{ ["--g" as string]: "8px" }}><Opt v="non" cur={nat} set={setNat} label="Outside the EU" /><Opt v="eu" cur={nat} set={setNat} label="EU / EEA" /></div></div>
            <div className="fh-sl"><span className="fh-lbl" id="f-plan">What you want to do there</span><div role="group" aria-labelledby="f-plan" className="row" style={{ ["--g" as string]: "8px" }}><Opt v="start" cur={plan} set={setPlan} label="Start a company" /><Opt v="remote" cur={plan} set={setPlan} label="Keep working remotely" /><Opt v="invest" cur={plan} set={setPlan} label="Invest and live there" /></div></div>
            <Slider id="f-bud" label="Money you can invest" value={budget} min={0} max={2000000} step={25000} show={budget ? eurK(budget) : "€0"} set={setBudget} />
            <div className="fh-sl"><span className="fh-lbl" id="f-fam">Moving with family</span><div role="group" aria-labelledby="f-fam" className="row" style={{ ["--g" as string]: "8px" }}><Opt v="no" cur={fam} set={setFam} label="Just me" /><Opt v="yes" cur={fam} set={setFam} label="With family" /></div></div>
            <div className="fh-sl" style={{ gridColumn: "1 / -1" }}><span className="fh-lbl" id="f-pri">What matters most — pick any</span><div role="group" aria-labelledby="f-pri" className="row" style={{ ["--g" as string]: "8px" }}>{PRI.map(([k, l]) => <button key={k} type="button" className="fh-chip" aria-pressed={pri.includes(k)} onClick={() => setPri(pri.includes(k) ? pri.filter((x) => x !== k) : [...pri, k])}>{l}</button>)}</div></div>
          </div>
          <div className="fh-panel">
            <div className="row between" style={{ ["--g" as string]: "12px", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 500 }}>Your ranking</span>
              <div role="group" aria-label="Rank by" style={{ display: "flex" }}><button type="button" className="mv-seg" aria-pressed={mode === "country"} onClick={() => setMode("country")}>By country</button><button type="button" className="mv-seg" aria-pressed={mode === "type"} onClick={() => setMode("type")}>By visa type</button></div>
            </div>
            {mode === "country" ? (
              <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {best.slice(0, 12).map((r, n) => (
                  <li key={r.country} className="mv-fit" style={{ opacity: r.ok ? 1 : 0.45 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "var(--ink-muted)" }}>{n + 1}</span>
                    <span className="stack min0" style={{ ["--g" as string]: "2px" }}><span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 500, lineHeight: 1.2 }}>{r.country}</span><span style={{ fontSize: 13, color: "var(--ink-body)" }}>{r.route} <span className="mv-badge">{r.type}</span></span></span>
                    <span className="mv-why" style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.45 }}>{why(r)}</span>
                    <span className="stack" style={{ ["--g" as string]: "6px" }}><span style={{ textAlign: "right", fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500 }}>{Math.round(r.sc * 100)}%</span><span style={{ height: 6, background: "var(--sand)" }}><span style={{ display: "block", height: 6, width: `${Math.round(r.sc * 100)}%`, background: r.ok ? "var(--red)" : "#B5B0A8" }} /></span></span>
                  </li>
                ))}
              </ol>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 16 }}>
                {Object.keys(types).map((t) => (
                  <div key={t} className="stack" style={{ borderTop: "2px solid var(--ink)", paddingTop: 12, ["--g" as string]: "8px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 500 }}>{t}</span>
                    <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>{TYPE_DESC[t] || ""}</span>
                    <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
                      {types[t].slice(0, 4).map((r, n) => <li key={r.country + r.route} style={{ display: "grid", gridTemplateColumns: "24px minmax(0,1fr) auto", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--line)", opacity: r.ok ? 1 : 0.45 }}><span style={{ color: "var(--ink-muted)", fontSize: 13 }}>{n + 1}</span><span className="stack" style={{ ["--g" as string]: "0" }}><span style={{ fontWeight: 500 }}>{r.country}</span><span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{r.route}</span></span><span style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}>{Math.round(r.sc * 100)}%</span></li>)}
                    </ol>
                  </div>
                ))}
              </div>
            )}
            <p className="fh-note">Match score from your answers: routes you can afford and that fit your plan come first; routes needing more than your budget are shown faded at the end. Indicative — a starting point for a conversation with our legal partners.</p>
          </div>
        </div>
      </section>

      <section id="compare">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: 24, ["--g" as string]: "20px" }}>
          <div className="row between" style={{ ["--g" as string]: "16px", alignItems: "flex-end" }}>
            <div className="stack" style={{ ["--g" as string]: "10px" }}><span className="fh-k">Compare</span><h2 className="fh-h2">Side by side<span className="dot">.</span></h2></div>
            <span className="fh-badge">Indicative figures · reviewed {reviewed}</span>
          </div>
          <div className="cg cg-head">
            <span className="cg-l cg-hl">Comparing</span>
            {sel.map((x, k) => (
              <div key={k} className={`cg-card${k === 2 ? " c3" : ""}`}>
                <span className="cg-slot">Change country</span>
                <span className="cg-name">{x.name}</span>
                <span className="cg-route">{x.route}</span>
                <select className="cg-sel" aria-label={`Country ${k + 1}`} value={x.name} onChange={(e) => { const n = cmp.slice(); n[k] = e.target.value; setCmp(n); }}>{C.map((o) => <option key={o.name}>{o.name}</option>)}</select>
                <svg className="cg-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </div>
            ))}
          </div>
          <div className="cg-glance">
            <span className="cg-l cg-hl" style={{ alignSelf: "start", paddingTop: 18 }}>At a glance</span>
            {sel.map((x, k) => (
              <div key={k} className={`cg-gcol${k === 2 ? " c3" : ""}`}>
                {GL.map(([l, f, show]) => <div key={l} className="cg-stat"><span className="cg-sl">{l}</span><span className="cg-sv">{show(x)}</span><span style={{ visibility: isBest(f, k) ? "visible" : "hidden" }}><span className="cg-tag">Best</span></span></div>)}
              </div>
            ))}
          </div>
          {GROUPS.map(([title, labels]) => (
            <details key={title} className="cg-grp" open>
              <summary className="cg-g"><span>{title}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
              {labels.map((l) => {
                const f = ROWS.find((r) => r[0] === l)![1], num = BEST[l];
                return <div key={l} className="cg cg-row"><span className="cg-l">{l}</span>{sel.map((x, k) => <span key={k} className={`cg-v${k === 2 ? " c3" : ""}`}>{f(x)}{num && isBest(num, k) && <span className="cg-tag">Best</span>}</span>)}</div>;
              })}
            </details>
          ))}
          <p className="fh-note">Investment is the capital or funding a route usually expects; fees are government fees per applicant, before lawyers. Euro equivalents, rounded. On a phone two countries are shown side by side.</p>
        </div>
      </section>

      <section id="cost" className="fh-sand">
        <div className="fh-wrap row" style={{ paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)", ["--g" as string]: "32px clamp(32px, 5vw, 72px)", alignItems: "flex-start" }}>
          <div className="stack min0" style={{ flex: "1 1 360px", ["--g" as string]: "22px" }}>
            <div className="stack" style={{ ["--g" as string]: "10px" }}><span className="fh-k">Calculator</span><h2 className="fh-h2">What the move costs<span className="dot">.</span></h2><p style={{ margin: 0, color: "var(--ink-body)" }}>How much money you need for your first year in {c.name}: permits, setting up the company, accounting, and your living costs until the company can pay you a salary. Pick a country, then answer three questions.</p></div>
            <div role="group" aria-label="Country" className="row" style={{ ["--g" as string]: "6px" }}>{C.map((x, k) => <button key={x.name} type="button" className="fh-cbtn light" aria-pressed={k === i} onClick={() => setI(k)}>{x.name}</button>)}</div>
            <Slider id="mv-people" label="How many people are moving?" hint="You, plus a partner or children. Each person needs a residence permit." value={people} min={1} max={6} step={1} show={`${people} ${people === 1 ? "person" : "people"}`} set={setPeople} />
            <Slider id="mv-live" label="Your household’s living costs" hint="Rent, food, schools and transport for everyone moving." value={live} min={1500} max={15000} step={500} show={`${eur(live)} a month`} set={setLive} />
            <Slider id="mv-run" label="Months before you take a salary" hint="How long you will live on savings while the company gets going. We add your living costs for these months." value={runway} min={3} max={24} step={1} show={`${runway} months`} set={setRunway} />
          </div>
          <div className="fh-panel min0" style={{ flex: "999 1 520px" }}>
            <div className="stack" style={{ ["--g" as string]: "4px" }}><span className="fh-lbl">Money you need for year one · {c.name}</span><span className="fh-big">{eur(tot)}</span><span style={{ fontSize: 14, color: "var(--ink-muted)" }}>Money to have ready before the company pays you{c.inv ? ` — plus ${eur(c.inv)} that you invest in your company` : ""}</span></div>
            <div>{lines.map(([l, v]) => <div key={l} className="mv-bar-row"><span style={{ fontSize: 14 }}>{l}</span><span style={{ height: 12, background: "var(--sand)" }}><span style={{ display: "block", height: 12, width: `${Math.max(1, (v / mx) * 100)}%`, background: l.startsWith("Living") ? "#B5B0A8" : "var(--ink)" }} /></span><span style={{ textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 500 }}>{eur(v)}</span></div>)}</div>
            <p className="fh-note">An estimate, not a quote. If the country asks you to invest in your company, that money is still yours — it is shown separately, not as a cost.</p>
          </div>
        </div>
      </section>

      <section id="tax">
        <div className="fh-wrap stack" style={{ paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)", ["--g" as string]: "28px" }}>
          <div className="stack" style={{ ["--g" as string]: "10px", maxWidth: 640 }}><span className="fh-k">Calculator</span><h2 className="fh-h2">What you keep<span className="dot">.</span></h2><p style={{ margin: 0, color: "var(--ink-body)" }}>Your company makes a profit and pays part of it out to you as a dividend. Here is what is left for you after company tax and dividend tax in each country.</p></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px 48px" }}>
            <Slider id="tx-p" label="Company profit per year" value={profit} min={50000} max={2000000} step={50000} show={eurK(profit)} set={setProfit} />
            <Slider id="tx-s" label="Share paid out to you" value={payout} min={0} max={100} step={10} show={payout + "%"} set={setPayout} />
          </div>
          <div>
            <div className="mv-bar-row" aria-hidden="true" style={{ fontSize: 11, fontWeight: 500, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-muted)", borderBottom: "1px solid var(--ink)" }}><span>Country</span><span>Kept by you · tax · left in company</span><span style={{ textAlign: "right" }}>You keep</span></div>
            {tax.map((t) => (
              <div key={t.name} className="mv-bar-row" style={{ borderBottom: "1px solid var(--line)" }}>
                <span className="stack" style={{ ["--g" as string]: "0" }}><span style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 500 }}>{t.name}</span><span style={{ fontSize: 12, color: "var(--ink-muted)" }}>tax {Math.round((t.tax / profit) * 100)}%</span></span>
                <span style={{ display: "flex", height: 14, gap: 2 }}><span style={seg(t.keep, "var(--ink)")} /><span style={seg(t.tax, "var(--red)")} /><span style={seg(t.left, "#B5B0A8")} /></span>
                <span style={{ textAlign: "right", fontFamily: "var(--font-display)", fontSize: 20, fontVariantNumeric: "tabular-nums" }}>{eurK(t.keep)}</span>
              </div>
            ))}
          </div>
          <div className="row" style={{ ["--g" as string]: "8px 20px", fontSize: 13, color: "var(--ink-muted)" }}>{([["var(--ink)", "Kept by you"], ["var(--red)", "Company and dividend tax"], ["#B5B0A8", "Left in the company"]] as [string, string][]).map(([col, l]) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 12, height: 12, background: col }} />{l}</span>)}</div>
          <p className="fh-note">Simplified: headline rates only, no social security, salaries, regimes for new residents, regional rates or tax treaties. In Estonia and Latvia company tax is due only on profit paid out. Use it to compare, then speak to an adviser.</p>
        </div>
      </section>

      <section id="guide" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="fh-wrap row" style={{ paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)", ["--g" as string]: "32px clamp(32px, 5vw, 72px)", alignItems: "flex-start" }}>
          <div className="mv-side stack min0" role="group" aria-label="Country" style={{ flex: "1 1 240px", ["--g" as string]: "2px" }}>
            <span className="fh-k" style={{ paddingBottom: 10 }}>Country guides</span>
            {C.map((x, k) => <button key={x.name} type="button" className="mv-ctry" aria-pressed={k === i} onClick={() => setI(k)}><span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500 }}>{x.name}</span><small style={{ fontSize: 13, color: "var(--ink-muted)" }}>{x.route}</small></button>)}
          </div>
          <article className="stack min0" style={{ flex: "999 1 560px", ["--g" as string]: "28px" }}>
            <div className="stack" style={{ ["--g" as string]: "10px" }}><span className="fh-k">{c.name}</span><h2 className="fh-h2">{c.route}<span className="dot">.</span></h2><p style={{ margin: 0, fontSize: 18, fontWeight: 300, color: "var(--ink-body)", maxWidth: "60ch" }}>{c.who}</p></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px 28px" }}>
              {([["Investment", c.invNote], ["Processing", c.time], ["Valid for", c.valid], ["Permanent residence", c.pr], ["Renewal needs", c.renew], ["Minimum stay", c.stay], ["Citizenship", c.citizen], ["Dual citizenship", c.dual], ["Language test", c.lang]] as [string, string][]).map(([l, v]) => <div key={l} className="stack" style={{ borderTop: "1px solid var(--ink)", paddingTop: 12, ["--g" as string]: "4px" }}><span className="fh-lbl" style={{ fontSize: 11 }}>{l}</span><span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500, lineHeight: 1.3 }}>{v}</span></div>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "24px 40px" }}>
              {([["What you usually need", c.need, "var(--ink)"], ["Pros", c.pros, "var(--ink)"], ["Cons", c.cons, "var(--red)"]] as [string, string[], string][]).map(([t, list, col]) => <div key={t} className="stack" style={{ borderTop: `1px solid ${col}`, paddingTop: 14, ["--g" as string]: "10px" }}><span className="fh-lbl" style={{ fontSize: 11, color: t === "Cons" ? "var(--red)" : undefined }}>{t}</span><ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>{list.map((n) => <li key={n}>{n}</li>)}</ul></div>)}
            </div>
            <div>
              <span className="fh-lbl" style={{ display: "block", fontSize: 11, paddingBottom: 8, borderBottom: "1px solid var(--ink)" }}>Other ways to live there — real estate, investment, remote work, talent</span>
              {c.alts.map((a) => <div key={a.name} className="mv-alt"><span className="stack" style={{ ["--g" as string]: "0" }}><span style={{ fontWeight: 500 }}>{a.name}</span><span style={{ fontSize: 13, color: "var(--ink-muted)" }}>{a.note} · Stay: {a.stay.toLowerCase()}</span></span><span style={{ fontSize: 14 }}>{a.inv ? `From ${eurK(a.inv)}` : "No investment"}</span><span className="row" style={{ ["--g" as string]: "6px" }}><span className="mv-badge">{a.type}</span><span className={`mv-badge${a.open ? "" : " off"}`}>{a.open ? "Open" : "Closed"}</span></span></div>)}
              {c.alts.length === 0 && <p style={{ margin: "10px 0 0", fontSize: 14, color: "var(--ink-muted)" }}>No property or investment route at the moment — the founder route above is the main option.</p>}
            </div>
            <div className="fh-card row between" style={{ ["--g" as string]: "16px", alignItems: "center", padding: "clamp(20px, 3vw, 32px)" }}>
              <div className="stack" style={{ ["--g" as string]: "4px", maxWidth: "52ch" }}><span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500 }}>Planning a move to {c.name}?</span><span style={{ fontSize: 14, color: "var(--ink-body)" }}>We introduce members to immigration lawyers, company-formation partners and local founders.</span></div>
              <Link href="/contact?topic=partner" className="fh-btn">Ask for an introduction →</Link>
            </div>
            <p className="fh-note">An overview, not legal or tax advice. Rules, fees and processing times change — always confirm with the official source before you apply. Last reviewed: {reviewed}.</p>
          </article>
        </div>
      </section>
    </>
  );
}

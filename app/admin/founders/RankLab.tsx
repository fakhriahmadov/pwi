"use client";
import Link from "next/link";
import { useState } from "react";
import type { Country } from "@/content/founders";
import { CRITERIA, PLAN_LABEL, rank, type Plan } from "@/lib/founder-score";
import { eurK } from "@/lib/money";

/** Admin: run the ranking for any profile and see every step — criterion scores, weights, adjustments, exclusions. */
export function RankLab({ countries: C, weights }: { countries: Country[]; weights: Record<string, number> }) {
  const [nat, setNat] = useState<"non" | "eu">("non"), [plan, setPlan] = useState<Plan>("start"), [budget, setBudget] = useState(100000), [fam, setFam] = useState(true), [pri, setPri] = useState<string[]>(["tax", "pr"]);
  const [showAll, setShowAll] = useState(false);
  const { ranked, excluded } = rank(C, { nat, plan, budget, family: fam, priorities: pri }, weights);
  const sel = CRITERIA.filter((c) => (pri.length ? pri : ["tax", "pr"]).includes(c.key));
  const rows = showAll ? ranked : ranked.slice(0, 25);
  const chip = (on: boolean, label: string, f: () => void) => <button key={label} type="button" className="chip" aria-pressed={on} onClick={f}>{label}</button>;
  return (
    <div className="stack" style={{ ["--g" as string]: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "14px 28px" }}>
        <div className="field"><span className="label-s">Passport</span><div className="row" style={{ ["--g" as string]: "6px" }}>{chip(nat === "non", "Outside the EU", () => setNat("non"))}{chip(nat === "eu", "EU / EEA", () => setNat("eu"))}</div></div>
        <div className="field"><span className="label-s">Plan</span><div className="row" style={{ ["--g" as string]: "6px" }}>{(Object.keys(PLAN_LABEL) as Plan[]).map((k) => chip(plan === k, PLAN_LABEL[k], () => setPlan(k)))}</div></div>
        <div className="field"><label className="label-s" htmlFor="lab-bud">Budget: {budget ? eurK(budget) : "€0"}</label><input id="lab-bud" type="range" min={0} max={2000000} step={25000} value={budget} onChange={(e) => setBudget(+e.target.value)} /></div>
        <div className="field"><span className="label-s">Family</span><div className="row" style={{ ["--g" as string]: "6px" }}>{chip(!fam, "Just me", () => setFam(false))}{chip(fam, "With family", () => setFam(true))}</div></div>
        <div className="field" style={{ gridColumn: "1 / -1" }}><span className="label-s">Priorities</span><div className="row" style={{ ["--g" as string]: "6px" }}>{CRITERIA.map((c) => chip(pri.includes(c.key), `${c.label} ×${weights[c.key]}`, () => setPri(pri.includes(c.key) ? pri.filter((x) => x !== c.key) : [...pri, c.key])))}</div></div>
      </div>
      <p className="muted" style={{ fontSize: 13, margin: 0 }}>Score = ({sel.map((c) => `${c.short} × ${weights[c.key]}`).join(" + ")}) ÷ {sel.reduce((a, c) => a + weights[c.key], 0) || 1}, then adjustments. Routes over budget go to the end. Ties: country name, then route name.</p>
      <div className="table-box" style={{ background: "var(--paper)" }}>
        <table className="table" style={{ fontSize: 13, minWidth: 900 }}>
          <thead><tr><th style={{ paddingLeft: 12 }}>#</th><th>Country — route</th><th>Type</th><th>Budget</th>{sel.map((c) => <th key={c.key} style={{ textAlign: "right" }} title={c.scale}>{c.short}</th>)}<th style={{ textAlign: "right" }}>Base</th><th>Adjustments</th><th style={{ textAlign: "right" }}>Score</th></tr></thead>
          <tbody>
            {rows.map((r, n) => (
              <tr key={r.country + r.route} style={{ opacity: r.ok ? 1 : 0.55 }}>
                <td style={{ paddingLeft: 12 }}>{n + 1}</td>
                <td><Link href={`/founders/move/${r.slug}`} target="_blank" style={{ fontWeight: 500 }}>{r.country}</Link><br /><span className="muted">{r.route}</span></td>
                <td>{r.type}</td>
                <td>{r.inv ? eurK(r.inv) : "—"}{r.ok ? "" : " · over"}</td>
                {sel.map((c) => <td key={c.key} style={{ padding: 0 }}>{cellFrom(r.parts[c.key])}</td>)}
                <td style={{ textAlign: "right" }}>{Math.round(r.base * 100)}</td>
                <td className="muted">{r.adj.join(", ") || "—"}</td>
                <td style={{ textAlign: "right", fontWeight: 600 }}>{Math.round(r.sc * 100)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {ranked.length > 25 && <button type="button" className="btn btn-ghost" style={{ alignSelf: "flex-start" }} onClick={() => setShowAll(!showAll)}>{showAll ? "Show top 25" : `Show all ${ranked.length} routes`}</button>}
      <details>
        <summary style={{ cursor: "pointer", fontWeight: 500 }}>Not ranked for this profile ({excluded.length})</summary>
        <ul style={{ fontSize: 13, columns: "2 320px", margin: "10px 0 0", paddingLeft: 18 }}>{excluded.map((e) => <li key={e.r.country + e.r.route}>{e.r.country} — {e.r.route}: <span className="muted">{e.reason}</span></li>)}</ul>
      </details>
    </div>
  );
}

const cellFrom = (v: number) => <span style={{ display: "block", padding: "8px 10px", textAlign: "right", fontVariantNumeric: "tabular-nums", background: `rgba(183,52,52,${(v * 0.28).toFixed(3)})` }}>{Math.round(v * 100)}</span>;

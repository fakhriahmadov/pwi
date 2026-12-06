"use client";
import Link from "next/link";
import { useState } from "react";
import type { Fortune } from "@/content/lists";

const bn = (v: number) => "$" + v + "bn";

/** Latin American rich lists: a country picker (with combined wealth bars) and that country's ranked list. */
export function RichListView({ data, updated }: { data: Record<string, Fortune[]>; updated: string }) {
  const names = Object.keys(data);
  const [c, setC] = useState(names[0]);
  const totals = Object.fromEntries(names.map((k) => [k, data[k].reduce((s, p) => s + p.worthBn, 0)]));
  const max = Math.max(...Object.values(totals));
  const list = data[c].slice().sort((a, b) => b.worthBn - a.worthBn);
  const ind: Record<string, number> = {};
  list.forEach((p) => { ind[p.industry] = (ind[p.industry] || 0) + p.worthBn; });
  const topInd = Object.entries(ind).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const founders = list.filter((p) => p.origin === "Founder").length;
  const facts = [["Fortunes listed", String(list.length)], ["Combined wealth", bn(totals[c])], ["Largest source", topInd], ["Built by founders", `${founders} of ${list.length}`]];
  return (
    <>
      <section className="ls-hero">
        <div className="ls-wrap" style={{ paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(40px, 6vw, 72px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "40px clamp(32px, 5vw, 80px)", alignItems: "end" }}>
          <div className="stack" style={{ ["--g" as string]: "24px" }}>
            <Link href="/insights" className="ls-back">← Insights · Lists</Link>
            <h1 className="ls-h1" style={{ fontSize: "clamp(44px, 9vw, 120px)", lineHeight: .92 }}>Rich lists: Latin America<span className="dot">.</span></h1>
            <p className="ls-lead">The largest fortunes in six countries — who holds them, where the money came from, and whether it was built or inherited.</p>
          </div>
          <div role="group" aria-label="Country" style={{ display: "flex", flexDirection: "column" }}>
            {names.map((k) => (
              <button key={k} type="button" className="ls-cty" aria-pressed={k === c} onClick={() => setC(k)}>
                <span className="ls-cn">{k}</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 300, fontVariantNumeric: "tabular-nums" }}>{bn(totals[k])}</span>
                <span style={{ gridColumn: "1 / -1", height: 6, background: "var(--ink-raised)" }}><span style={{ display: "block", height: 6, width: `${Math.max(3, (totals[k] / max) * 100)}%`, background: k === c ? "var(--red-dark)" : "var(--stone)" }} /></span>
              </button>
            ))}
            <span style={{ fontSize: 12, color: "var(--stone)", paddingTop: 12 }}>Combined wealth of each country’s listed fortunes</span>
          </div>
        </div>
      </section>
      <section>
        <div className="ls-wrap stack" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(40px, 5vw, 72px)", ["--g" as string]: "28px" }}>
          <div className="row between" style={{ ["--g" as string]: "16px", alignItems: "flex-end" }}>
            <div className="stack" style={{ ["--g" as string]: "8px" }}><span className="kicker">Rich list</span><h2 className="h2" style={{ margin: 0 }}>{c}<span className="dot">.</span></h2></div>
            <span className="ls-note">Indicative figures, updated {updated}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px 32px" }}>
            {facts.map(([l, v]) => <div key={l} style={{ borderTop: "1px solid var(--ink)", paddingTop: 14, display: "flex", flexDirection: "column", gap: 4 }}><span style={{ fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ink-muted)" }}>{l}</span><span style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 300, lineHeight: 1.1 }}>{v}</span></div>)}
          </div>
          <div>
            <div className="ls-row rl ls-head" aria-hidden="true"><span>#</span><span>Name</span><span>Source of wealth</span><span>Origin</span><span className="ls-num">Net worth</span></div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {list.map((p, i) => (
                <li key={p.name} className="ls-row rl">
                  <span className="ls-rank">{i + 1}</span>
                  <span className="ls-name" style={{ lineHeight: 1.25 }}>{p.name}</span>
                  <span className="ls-desk" style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontSize: 14 }}>{p.source}</span><span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{p.industry}</span></span>
                  <span className="ls-desk"><span className={`ls-pill${p.origin === "Founder" ? " f" : ""}`}>{p.origin}</span></span>
                  <span className="ls-val ls-num">{bn(p.worthBn)}</span>
                  <span className="ls-meta"><span>{p.source}</span><span>{p.industry}</span><span>{p.origin}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", maxWidth: "72ch" }}>Net worth in US dollars, approximate, for individuals and the families that hold their fortune together. “Founder” means the person built the fortune; “Inherited” means it was passed down.</p>
        </div>
      </section>
      <section className="ls-also">
        <div className="ls-wrap" style={{ paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "32px clamp(32px, 5vw, 80px)", alignItems: "end" }}>
          <div className="stack" style={{ ["--g" as string]: "12px" }}>
            <span className="kicker">Also in Lists</span>
            <h2 className="h2" style={{ margin: 0 }}>Unicorns<span className="dot">.</span></h2>
            <p style={{ margin: 0, color: "var(--ink-body)", maxWidth: "46ch" }}>Private companies valued at $1bn or more, by region — including Latin America’s fastest risers.</p>
          </div>
          <div className="row" style={{ ["--g" as string]: "16px" }}><Link href="/insights/unicorns" className="ls-btn">See the unicorns →</Link></div>
        </div>
      </section>
    </>
  );
}

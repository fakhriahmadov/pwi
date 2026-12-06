"use client";
import Link from "next/link";
import { useState } from "react";
import { regions, type Unicorn } from "@/content/lists";

const bn = (v: number) => "$" + (v >= 10 ? Math.round(v) : String(v)) + "bn";

/** Unicorns list: region tabs, sector chips, ranked by valuation. Totals in the header follow the filters. */
export function UnicornsView({ data, updated }: { data: Unicorn[]; updated: string }) {
  const [region, setRegion] = useState<string>("all");
  const [sector, setSector] = useState("all");
  const inRegion = data.filter((d) => region === "all" || d.region === region);
  const sectors = ["all", ...Array.from(new Set(inRegion.map((d) => d.sector))).sort()];
  const sec = sectors.includes(sector) ? sector : "all";
  const list = inRegion.filter((d) => sec === "all" || d.sector === sec).sort((a, b) => b.valueBn - a.valueBn);
  const total = list.reduce((s, d) => s + d.valueBn, 0);
  const byC: Record<string, number> = {};
  list.forEach((d) => { byC[d.country] = (byC[d.country] || 0) + 1; });
  const top = Object.entries(byC).sort((a, b) => b[1] - a[1])[0];
  const scope = regions.find((r) => r[0] === region)![1] + (sec === "all" ? "" : " · " + sec);
  return (
    <>
      <section className="ls-hero">
        <div className="ls-wrap stack" style={{ paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(28px, 6vw, 56px)", ["--g" as string]: "clamp(30px, 6vw, 64px)" }}>
          <div className="stack" style={{ ["--g" as string]: "24px" }}>
            <Link href="/insights" className="ls-back">← Insights · Lists</Link>
            <h1 className="ls-h1">Unicorns<span className="dot">.</span></h1>
            <p className="ls-lead">Private companies valued at $1bn or more — where they are, what they do, and who founded them.</p>
          </div>
          <div className="ls-stats">
            <div className="ls-stat"><span className="ls-k">Companies</span><span className="ls-big">{list.length}</span><span className="ls-sub">{scope}</span></div>
            <div className="ls-stat"><span className="ls-k">Combined value</span><span className="ls-big">${Math.round(total)}bn</span><span className="ls-sub">at last valuation</span></div>
            <div className="ls-stat"><span className="ls-k">Countries</span><span className="ls-big">{Object.keys(byC).length}</span><span className="ls-sub">{top ? `Most: ${top[0]} (${top[1]})` : "—"}</span></div>
          </div>
        </div>
      </section>
      <section>
        <div className="ls-wrap stack" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(40px, 5vw, 72px)", ["--g" as string]: "24px" }}>
          <div className="row between" style={{ ["--g" as string]: "12px", alignItems: "center" }}>
            <span className="kicker">The list</span>
            <span className="ls-note">Indicative figures, updated {updated}</span>
          </div>
          <div role="group" aria-label="Region" style={{ display: "flex", gap: 4, overflowX: "auto", borderBottom: "1px solid var(--line)" }}>
            {regions.map(([k, l]) => <button key={k} type="button" className="ls-tab" aria-pressed={region === k} onClick={() => { setRegion(k); setSector("all"); }}>{l}</button>)}
          </div>
          <div role="group" aria-label="Sector" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {sectors.map((s) => <button key={s} type="button" className="ls-chip" aria-pressed={sec === s} onClick={() => setSector(s)}>{s === "all" ? "All sectors" : s}</button>)}
          </div>
          <div>
            <div className="ls-row ls-head" aria-hidden="true"><span>#</span><span>Company</span><span>Country</span><span>Sector</span><span className="ls-num">Value</span><span className="ls-num">Unicorn since</span></div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {list.map((u, i) => (
                <li key={u.name} className="ls-row">
                  <span className="ls-rank">{i + 1}</span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}><span className="ls-name">{u.name}</span><span style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.4 }}>{u.what}</span></span>
                  <span className="ls-desk" style={{ fontSize: 14 }}>{u.country}</span>
                  <span className="ls-desk" style={{ fontSize: 14, color: "var(--ink-body)" }}>{u.sector}</span>
                  <span className="ls-val ls-num">{bn(u.valueBn)}</span>
                  <span className="ls-desk ls-num" style={{ fontSize: 14, color: "var(--ink-muted)" }}>{u.since}</span>
                  <span className="ls-meta"><span>{u.country}</span><span>{u.sector}</span><span>since {u.since}</span></span>
                </li>
              ))}
            </ol>
            {list.length === 0 && <p style={{ margin: "24px 0 0", color: "var(--ink-muted)" }}>No companies in this view yet.</p>}
          </div>
          <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--ink-muted)", maxWidth: "70ch" }}>Unicorns are privately held companies with a valuation of at least $1bn at their latest funding round. Companies leave the list when they go public, are acquired or fall below $1bn. Valuations are approximate.</p>
        </div>
      </section>
      <section className="ls-also">
        <div className="ls-wrap" style={{ paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "32px clamp(32px, 5vw, 80px)", alignItems: "end" }}>
          <div className="stack" style={{ ["--g" as string]: "12px" }}>
            <span className="kicker">Also in Lists</span>
            <h2 className="h2" style={{ margin: 0 }}>Rich lists: Latin America<span className="dot">.</span></h2>
            <p style={{ margin: 0, color: "var(--ink-body)", maxWidth: "46ch" }}>The largest fortunes in Brazil, Mexico, Chile, Colombia, Argentina and Peru — country by country.</p>
          </div>
          <div className="row" style={{ ["--g" as string]: "16px" }}>
            <Link href="/insights/rich-lists/latin-america" className="ls-btn">See the rich lists →</Link>
            <Link href="/founders" className="ls-btn ghost">Building one? Founder hub →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";
import { useState } from "react";
import { eurK } from "@/lib/money";

const pct = (v: number) => (v * 100).toFixed(1).replace(/\.0$/, "") + "%";

function S({ id, label, value, min, max, step, show, set, hint }: { id: string; label: string; value: number; min: number; max: number; step: number; show: string; set: (n: number) => void; hint?: string }) {
  return (
    <div className="fh-sl"><div className="fh-sl-top"><label className="fh-lbl" htmlFor={id}>{label}</label><span className="fh-sl-v">{show}</span></div>{hint && <span className="fh-hint">{hint}</span>}<input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} /></div>
  );
}

/** "Plan your raise": raise = monthly spend × months; dilution, option pool and what the founders keep. */
export function RaisePlanner() {
  const [burn, setBurn] = useState(80000);
  const [months, setMonths] = useState(18);
  const [pre, setPre] = useState(8000000);
  const [own, setOwn] = useState(100);
  const [pool, setPool] = useState(10);
  const raise = burn * months, post = pre + raise, inv = raise / post, p = pool / 100;
  const before = Math.max(0, 1 - inv - p), f = (own / 100) * before, others = (1 - own / 100) * before;
  const parts = ([["Founders", f, "var(--red)"], ["Earlier investors", others, "#B5B0A8"], ["New investors", inv, "var(--ink)"], ["Staff shares", p, "#8A847B"]] as [string, number, string][]).filter((x) => x[1] > 0.0005);
  return (
    <section id="raise" className="fh-sec">
      <div className="fh-wrap row" style={{ ["--g" as string]: "32px clamp(32px, 5vw, 72px)", alignItems: "flex-start" }}>
        <div className="stack min0" style={{ flex: "1 1 360px", ["--g" as string]: "22px" }}>
          <div className="stack" style={{ ["--g" as string]: "10px" }}><span className="fh-k">Calculator</span><h2 className="fh-h2">Plan your raise<span className="dot">.</span></h2><p style={{ margin: 0, color: "var(--ink-body)" }}>Work out how much money to raise from investors, and how much of the company you still own afterwards. Answer five questions.</p></div>
          <S id="rz-burn" label="How much does the company spend each month?" hint="Salaries, rent, marketing — everything the company pays out in a month." value={burn} min={10000} max={400000} step={10000} show={`${eurK(burn)} a month`} set={setBurn} />
          <S id="rz-run" label="How many months should the money last?" hint="Most founders raise enough for 18 to 24 months, so there is time to grow before raising again." value={months} min={6} max={36} step={1} show={`${months} months`} set={setMonths} />
          <S id="rz-pre" label="What is the company worth today?" hint="The value you agree with investors before their money comes in (the “pre-money valuation”)." value={pre} min={1000000} max={60000000} step={500000} show={eurK(pre)} set={setPre} />
          <S id="rz-own" label="How much do the founders own today?" hint="100% if no one else has invested yet. Less if earlier investors or partners hold shares." value={own} min={20} max={100} step={5} show={own + "%"} set={setOwn} />
          <S id="rz-pool" label="Shares set aside for future staff" hint="Investors usually ask for 10 to 15% of the company to be kept for employee share options." value={pool} min={0} max={20} step={1} show={pool + "%"} set={setPool} />
        </div>
        <div className="fh-card min0" style={{ flex: "999 1 520px", padding: "clamp(20px, 3vw, 36px)", gap: 22 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px 28px" }}>
            {([["Amount to raise", eurK(raise), ""], ["Company worth after", eurK(post), ""], ["Founders own after", pct(f), "var(--red)"]] as [string, string, string][]).map(([l, v, col]) => <div key={l} className="stack" style={{ ["--g" as string]: "4px" }}><span className="fh-lbl">{l}</span><span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, lineHeight: 1, color: col || undefined }}>{v}</span></div>)}
          </div>
          <div className="stack" style={{ ["--g" as string]: "8px" }}>
            <span className="fh-lbl">Ownership after the round</span>
            <div style={{ display: "flex", height: 28, gap: 2 }}>{parts.map(([l, v, col]) => <span key={l} style={{ display: "block", height: 28, width: `${v * 100}%`, background: col }} />)}</div>
            <div className="row" style={{ ["--g" as string]: "8px 20px", fontSize: 13 }}>{parts.map(([l, v, col]) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ display: "inline-block", width: 12, height: 12, background: col }} />{l} {pct(v)}</span>)}</div>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)" }}>Amount to raise = monthly spend × months. For that money, new investors get {pct(inv)} of the company, and the staff shares are set aside at the same time. A simple model: it leaves out convertible notes, investor preferences and later rounds.</p>
          <div className="row" style={{ ["--g" as string]: "12px" }}><a href="#start" className="fh-btn">Add your company</a><a href="/contact?topic=partner" className="fh-btn ghost">Talk to us about investors</a></div>
        </div>
      </div>
    </section>
  );
}

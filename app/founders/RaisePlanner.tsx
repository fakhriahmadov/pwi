"use client";
import { useState } from "react";
import { eurK } from "@/lib/money";
import { CalcSlider } from "./CalcSlider";
import { NextStep } from "./NextStep";
import { contactHref } from "@/lib/enquiry-topics";
import type { CalcSettings } from "@/lib/founder-calc";

const pct = (v: number) => (v * 100).toFixed(1).replace(/\.0$/, "") + "%";


/** "Plan your raise": raise = monthly spend × months; dilution, option pool and what the founders keep. */
export function RaisePlanner({ cfg }: { cfg: CalcSettings }) {
  const [burn, setBurn] = useState(cfg.rzBurn.def);
  const [months, setMonths] = useState(cfg.rzMonths.def);
  const [pre, setPre] = useState(cfg.rzPre.def);
  const [own, setOwn] = useState(cfg.rzOwn.def);
  const [pool, setPool] = useState(cfg.rzPool.def);
  const raise = burn * months, post = pre + raise, inv = raise / post, p = pool / 100;
  const before = Math.max(0, 1 - inv - p), f = (own / 100) * before, others = (1 - own / 100) * before;
  const parts = ([["Founders", f, "var(--red)"], ["Earlier investors", others, "#B5B0A8"], ["New investors", inv, "var(--ink)"], ["Staff shares", p, "#8A847B"]] as [string, number, string][]).filter((x) => x[1] > 0.0005);
  return (
    <section id="raise" className="fh-sec">
      <div className="fh-wrap row" style={{ ["--g" as string]: "32px clamp(32px, 5vw, 72px)", alignItems: "flex-start" }}>
        <div className="stack min0" style={{ flex: "1 1 360px", ["--g" as string]: "22px" }}>
          <div className="stack" style={{ ["--g" as string]: "10px" }}><span className="fh-k">Calculator</span><h2 className="fh-h2">Plan your raise<span className="dot">.</span></h2><p style={{ margin: 0, color: "var(--ink-body)" }}>Work out how much money to raise from investors, and how much of the company you still own afterwards. Answer five questions.</p></div>
          <CalcSlider id="rz-burn" cfg={cfg.rzBurn} value={burn} show={`${eurK(burn)} a month`} set={setBurn} />
          <CalcSlider id="rz-run" cfg={cfg.rzMonths} value={months} show={`${months} months`} set={setMonths} />
          <CalcSlider id="rz-pre" cfg={cfg.rzPre} value={pre} show={eurK(pre)} set={setPre} />
          <CalcSlider id="rz-own" cfg={cfg.rzOwn} value={own} show={own + "%"} set={setOwn} />
          <CalcSlider id="rz-pool" cfg={cfg.rzPool} value={pool} show={pool + "%"} set={setPool} />
        </div>
        <div className="fh-card min0" style={{ flex: "999 1 520px", padding: "clamp(20px, 3vw, 36px)", gap: 22 }}>
          <div className="al al-end" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px 28px", ["--rows" as string]: "2" }}>
            {([["Amount to raise", eurK(raise), ""], ["Company worth after", eurK(post), ""], ["Founders own after", pct(f), "var(--red)"]] as [string, string, string][]).map(([l, v, col]) => <div key={l} className="stack" style={{ ["--g" as string]: "4px" }}><span className="fh-lbl">{l}</span><span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, lineHeight: 1, color: col || undefined }}>{v}</span></div>)}
          </div>
          <div className="stack" style={{ ["--g" as string]: "8px" }}>
            <span className="fh-lbl">Ownership after the round</span>
            <div style={{ display: "flex", height: 28, gap: 2 }}>{parts.map(([l, v, col]) => <span key={l} style={{ display: "block", height: 28, width: `${v * 100}%`, background: col }} />)}</div>
            <div className="row" style={{ ["--g" as string]: "8px 20px", fontSize: 13 }}>{parts.map(([l, v, col]) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ display: "inline-block", width: 12, height: 12, background: col }} />{l} {pct(v)}</span>)}</div>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)" }}>Amount to raise = monthly spend × months. For that money, new investors get {pct(inv)} of the company, and the staff shares are set aside at the same time. A simple model: it leaves out convertible notes, investor preferences and later rounds.</p>
        </div>
      </div>
      <div className="fh-wrap" style={{ paddingTop: 0 }}>
        <NextStep
          title="Raising this round?"
          text="Tell us about your company and we’ll introduce you to investors in the institute’s network. These numbers go with your message, and you can edit everything before sending."
          primary={<a className="fh-btn" href={contactHref({ topic: "invest", subject: "Introductions to investors", message: ["Hello,", "I’m planning a funding round and would like introductions to investors.", [`Amount to raise: ${eurK(raise)} (${eurK(burn)} a month for ${months} months)`, `Company worth today (pre-money): ${eurK(pre)}`, `Founders own today: ${own}% — after the round: ${pct(f)}`, `Shares set aside for staff: ${pool}%`].join("\n"), "Company: \nWebsite: \nStage: \nAnything else: "].join("\n\n") })}>Talk to us about investors →</a>}
          secondary={{ href: "#start", label: "Add your company" }}
        />
      </div>
    </section>
  );
}

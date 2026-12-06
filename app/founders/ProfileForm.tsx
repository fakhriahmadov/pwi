"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const STAGES = ["Idea", "Pre-seed", "Seed", "Series A", "Growth"];
const NEEDS = ["Partners", "Suppliers", "Customers", "Investors", "Advisors", "Invitations to events"];
const SECTORS = ["Software & AI", "Fintech", "Consumer & retail", "Health", "Climate & energy", "Real estate", "Hospitality", "Industry"];

/** "Add your company": a short profile with a live preview. Sent to the team as a Founder hub enquiry (Admin → Enquiries). */
export function ProfileForm() {
  const [f, setF] = useState({ name: "", line: "", sector: SECTORS[0], country: "", web: "", stage: "Pre-seed", you: "", email: "" });
  const [needs, setNeeds] = useState<string[]>(["Partners"]);
  const [state, setState] = useState<{ s: "idle" | "sending" | "done" | "error"; msg?: string }>({ s: "idle" });
  useEffect(() => {
    fetch("/api/me", { cache: "no-store" }).then((r) => r.json()).then((me) => { if (me) setF((x) => ({ ...x, you: x.you || me.name || "", email: x.email || me.email || "" })); }).catch(() => {});
  }, []);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.line.trim()) return setState({ s: "error", msg: "Please add a name and a one-sentence description." });
    setState({ s: "sending" });
    const message = [`Company: ${f.name.trim()}`, `What it builds: ${f.line.trim()}`, `Sector: ${f.sector}`, `Stage: ${f.stage}`, `Based in: ${f.country.trim() || "—"}`, `Website: ${f.web.trim() || "—"}`, `Looking for: ${needs.join(", ") || "—"}`].join("\n");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ topic: "founder", name: f.you.trim(), email: f.email.trim(), company: f.name.trim(), country: f.country.trim() || undefined, message }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.ok === false) return setState({ s: "error", msg: j.message || "Something went wrong. Please try again." });
      setState({ s: "done" });
    } catch { setState({ s: "error", msg: "We couldn't reach the server. Check your connection and try again." }); }
  }
  if (state.s === "done") {
    return (
      <div className="fh-card" style={{ padding: "clamp(24px, 4vw, 40px)", maxWidth: 720 }}>
        <span className="fh-k">Received</span>
        <h3 className="h3" style={{ margin: 0, fontSize: 32, fontWeight: 400 }}>Thank you — {f.name.trim()} is with our team<span className="dot">.</span></h3>
        <p style={{ margin: 0, color: "var(--ink-body)" }}>We review profiles within a few working days and reply to {f.email.trim()}.</p>
        <div className="row" style={{ ["--g" as string]: "12px" }}><button type="button" className="fh-btn ghost" onClick={() => setState({ s: "idle" })}>Edit the profile</button></div>
      </div>
    );
  }
  return (
    <div className="row" style={{ ["--g" as string]: "40px clamp(32px, 5vw, 72px)", alignItems: "flex-start" }}>
      <form onSubmit={submit} className="stack min0" style={{ flex: "999 1 520px", ["--g" as string]: "20px" }} noValidate>
        <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-name">Company or project name</label><input id="fh-name" className="fh-inp" value={f.name} onChange={set("name")} placeholder="e.g. Atlas Robotics" maxLength={160} /></div>
        <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-line">In one sentence, what do you build?</label><textarea id="fh-line" className="fh-inp" maxLength={140} value={f.line} onChange={set("line")} placeholder="e.g. Warehouse robots that pick fresh food without damage." /><span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{140 - f.line.length} characters left</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: 20 }}>
          <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-sector">Sector</label><select id="fh-sector" className="fh-inp" value={f.sector} onChange={set("sector")}>{SECTORS.map((o) => <option key={o}>{o}</option>)}</select></div>
          <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-country">Based in</label><input id="fh-country" className="fh-inp" value={f.country} onChange={set("country")} placeholder="Country" maxLength={80} /></div>
          <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-web">Website</label><input id="fh-web" className="fh-inp" value={f.web} onChange={set("web")} placeholder="https://" maxLength={200} /></div>
        </div>
        <div className="fh-fld"><span className="fh-lbl" id="fh-stage-l">Stage</span><div role="group" aria-labelledby="fh-stage-l" className="row" style={{ ["--g" as string]: "8px" }}>{STAGES.map((s) => <button key={s} type="button" className="fh-chip" aria-pressed={f.stage === s} onClick={() => setF({ ...f, stage: s })}>{s}</button>)}</div></div>
        <div className="fh-fld"><span className="fh-lbl" id="fh-need-l">Looking for — pick any</span><div role="group" aria-labelledby="fh-need-l" className="row" style={{ ["--g" as string]: "8px" }}>{NEEDS.map((n) => <button key={n} type="button" className="fh-chip" aria-pressed={needs.includes(n)} onClick={() => setNeeds(needs.includes(n) ? needs.filter((x) => x !== n) : [...needs, n])}>{n}</button>)}</div></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 20 }}>
          <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-you">Your name</label><input id="fh-you" className="fh-inp" value={f.you} onChange={set("you")} autoComplete="name" required maxLength={120} /></div>
          <div className="fh-fld"><label className="fh-lbl" htmlFor="fh-email">Your email</label><input id="fh-email" type="email" className="fh-inp" value={f.email} onChange={set("email")} autoComplete="email" required /></div>
        </div>
        <div className="row" style={{ ["--g" as string]: "16px", alignItems: "center", paddingTop: 8 }}>
          <button type="submit" className="fh-btn" disabled={state.s === "sending"}>{state.s === "sending" ? "Sending…" : "Send for review"}</button>
          <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>Members can <Link href="/signin">sign in</Link> to fill in their details.</span>
        </div>
        {state.s === "error" && <p role="alert" style={{ margin: 0, color: "var(--red)", fontSize: 14 }}>{state.msg}</p>}
      </form>
      <div className="stack min0" style={{ flex: "1 1 340px", ["--g" as string]: "12px" }}>
        <span className="fh-lbl">Preview of your profile</span>
        <div className="fh-card">
          <div className="row between" style={{ ["--g" as string]: "12px", alignItems: "flex-start" }}><span style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 500, lineHeight: 1.15 }}>{f.name.trim() || "Your company"}</span><span className="fh-tag dark">{f.stage}</span></div>
          <p style={{ margin: 0, color: "var(--ink-body)" }}>{f.line.trim() || "Your one-sentence description appears here."}</p>
          <div className="row" style={{ ["--g" as string]: "8px" }}><span className="fh-tag">{f.sector}</span><span className="fh-tag">{f.country.trim() || "Country"}</span></div>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 6 }}><span className="fh-lbl">Looking for</span><span style={{ fontSize: 14 }}>{needs.length ? needs.join(", ") : "—"}</span></div>
        </div>
      </div>
    </div>
  );
}

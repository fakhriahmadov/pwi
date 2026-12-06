import Link from "next/link";
import type { Metadata } from "next";
import { db, dbConfigured } from "@/lib/db";
import { blockStatus } from "@/lib/content";
import { getCountries, getWeights, reviewed } from "@/lib/founder-data";
import { ADJUSTMENTS, ANCHORS, BENCHMARKS, CRITERIA, METHOD_VERSION, PLAN_LABEL, PLAN_TYPES, buildRoutes, compareSnapshot, dataHash, ruleChecks, scoreRoute, type Snapshot } from "@/lib/founder-score";
import { countries as BASE } from "@/content/founders";
import snapshot from "@/content/founder-ranking-snapshot.json";
import { AdminNav } from "../AdminNav";
import { RankLab } from "./RankLab";

export const metadata: Metadata = { title: "Admin — Founder hub", robots: { index: false } };
export const dynamic = "force-dynamic";

const STATUS = { default: ["Original data", "pill"], published: ["Edited", "pill PAID"], changes: ["Unpublished changes", "pill PENDING_APPROVAL"] } as const;

export default async function AdminFounders() {
  const [shown, all, weights] = await Promise.all([getCountries(), getCountries({ includeHidden: true }), getWeights()]);
  const rows = dbConfigured() ? await db.contentBlock.findMany({ where: { OR: [{ key: { startsWith: "founder-" } }, { key: { startsWith: "list-" } }] } }) : [];
  const byKey = new Map(rows.map((r) => [r.key, r]));
  const snap = snapshot as Snapshot;
  const rules = ruleChecks(shown, weights);
  const bt = compareSnapshot(shown, snap, weights);
  const liveHash = dataHash(shown.map(({ slug: _s, ...c }) => c)), builtIn = dataHash(BASE);
  const weightsChanged = CRITERIA.some((c) => weights[c.key] !== snap.weights[c.key]);

  // Scorecard: every country's main route for a non-EU founder.
  const card = shown.map((x) => { const r = buildRoutes([x], "non")[0]; return { x, r, parts: scoreRoute(r, { nat: "non", plan: "start", budget: 1e12, family: false, priorities: CRITERIA.map((c) => c.key) }, weights) }; });
  const csv = ["Country,Main route," + CRITERIA.map((c) => c.short).join(",") + ",All criteria (weighted)", ...card.map(({ x, r, parts }) => [x.name, r.route, ...CRITERIA.map((c) => Math.round(parts.parts[c.key] * 100)), Math.round(parts.sc * 100)].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))].join("\n");
  const heat = (v: number) => ({ background: `rgba(183,52,52,${(v * 0.3).toFixed(3)})` });
  const passed = rules.filter((r) => !r.problems.length).length, same = bt.filter((b) => b.same).length;
  const sec = { ["--g" as string]: "14px", scrollMarginTop: 24 };

  return (
    <section className="admin">
      <div className="wrap stack" style={{ ["--g" as string]: "36px", paddingTop: 40, maxWidth: 1200 }}>
        <div className="stack" style={{ ["--g" as string]: "16px" }}>
          <h1 className="h2">Founder hub<span className="dot">.</span></h1>
          <AdminNav current="founders" />
          <p className="muted" style={{ maxWidth: "76ch" }}>How the route ranking on <a href="/founders/move#finder" target="_blank">Move &amp; build</a> works, the score of every country, the back-tests that check it, and the data behind the country pages and lists.</p>
          <div className="row" style={{ ["--g" as string]: "8px" }}>
            {[["#method", "Methodology"], ["#scorecard", "Scorecard"], ["#backtest", `Back-tests · ${passed}/${rules.length} rules, ${same}/${bt.length} unchanged`], ["#lab", "Try a profile"], ["#data", "Edit data"]].map(([h, l]) => <a key={h} href={h} className="chip">{l}</a>)}
          </div>
        </div>

        <div id="method" className="stack" style={sec}>
          <h2 className="h3">Methodology <span className="muted" style={{ fontSize: 14, fontWeight: 400 }}>· version {METHOD_VERSION} · data reviewed {reviewed}</span></h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, maxWidth: "90ch", fontSize: 15 }}>
            <li><b>Routes.</b> Each country’s main founder route plus its other routes (real estate, investment, remote work, passive income, talent). With an EU passport, EU countries offer free movement instead.</li>
            <li><b>Filters.</b> Only routes that are open and fit the visitor’s plan are ranked — {(Object.keys(PLAN_TYPES) as (keyof typeof PLAN_TYPES)[]).map((k) => `${PLAN_LABEL[k]}: ${PLAN_TYPES[k].join(", ")}`).join("; ")}.</li>
            <li><b>Criteria.</b> Every route gets a 0–100 score on each criterion below, on fixed scales — adding or editing one country never moves another country’s score.</li>
            <li><b>Match score.</b> The weighted average of the criteria the visitor picks (default: low taxes and fast permanent residence). Weights are set under Edit data → Ranking weights.</li>
            <li><b>Adjustments.</b> {ADJUSTMENTS.join(" ")}</li>
            <li><b>Order.</b> Routes within the visitor’s budget first, then by score, then by country and route name. The country list shows each country’s best route.</li>
          </ol>
          <div className="table-box" style={{ background: "var(--paper)" }}>
            <table className="table" style={{ fontSize: 13, minWidth: 900 }}>
              <thead><tr><th style={{ paddingLeft: 12 }}>Criterion</th><th>Data used</th><th>Scale (0–100)</th><th>Why it matters</th><th style={{ textAlign: "right", paddingRight: 12 }}>Weight</th></tr></thead>
              <tbody>{CRITERIA.map((c) => <tr key={c.key}><td style={{ paddingLeft: 12, fontWeight: 500 }}>{c.label}</td><td>{c.source}</td><td>{c.scale}</td><td className="muted">{c.why}</td><td style={{ textAlign: "right", paddingRight: 12, fontWeight: 600 }}>×{weights[c.key]}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 13, margin: 0 }}>Fixed scale anchors: {Object.entries(ANCHORS).map(([k, v]) => `${k} ${v.toLocaleString("en-GB")}`).join(" · ")}. Changing a scale means a new method version and a new snapshot.</p>
        </div>

        <div id="scorecard" className="stack" style={sec}>
          <div className="row between" style={{ ["--g" as string]: "12px", alignItems: "baseline" }}>
            <h2 className="h3">Scorecard</h2>
            <a className="btn btn-ghost" download={`founder-scorecard-${new Date().toISOString().slice(0, 10)}.csv`} href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}>Download CSV</a>
          </div>
          <p className="muted" style={{ fontSize: 13, margin: 0 }}>Each country’s main route for a founder from outside the EU. Darker = better. The last column weighs every criterion.</p>
          <div className="table-box" style={{ background: "var(--paper)" }}>
            <table className="table" style={{ fontSize: 13, minWidth: 980 }}>
              <thead><tr><th style={{ paddingLeft: 12 }}>Country</th>{CRITERIA.map((c) => <th key={c.key} style={{ textAlign: "right" }} title={c.label}>{c.short}</th>)}<th style={{ textAlign: "right", paddingRight: 12 }}>All</th></tr></thead>
              <tbody>
                {card.sort((a, b) => b.parts.sc - a.parts.sc).map(({ x, r, parts }) => (
                  <tr key={x.name}>
                    <td style={{ paddingLeft: 12 }}><Link href={`/admin/pages/${`founder-country-${x.slug}`}`} style={{ fontWeight: 500 }}>{x.name}</Link><br /><span className="muted">{r.route}</span></td>
                    {CRITERIA.map((c) => <td key={c.key} style={{ textAlign: "right", fontVariantNumeric: "tabular-nums", ...heat(parts.parts[c.key]) }}>{Math.round(parts.parts[c.key] * 100)}</td>)}
                    <td style={{ textAlign: "right", paddingRight: 12, fontWeight: 600 }}>{Math.round(parts.sc * 100)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div id="backtest" className="stack" style={sec}>
          <h2 className="h3">Back-tests</h2>
          <p className="muted" style={{ fontSize: 13, margin: 0, maxWidth: "90ch" }}>
            Rules the method must always keep, run now on the live data. Then fixed test profiles, compared with the snapshot saved on {snap.made} (method {snap.method}, data {snap.data}{CRITERIA.every((c) => snap.weights[c.key] === 1) ? ", all weights 1" : ""}).
            Live data: {liveHash}{liveHash !== snap.data ? " — differs from the snapshot (data edited in admin or in the code)" : " — same as the snapshot"}{liveHash !== builtIn ? "; admin edits are live" : ""}.{weightsChanged ? " Weights differ from the snapshot." : ""} A developer saves a new snapshot with <code>npm run ranking:snapshot</code> after a deliberate change; <code>npm run ranking:check</code> runs the same checks.
          </p>
          <div className="table-box" style={{ background: "var(--paper)" }}>
            <table className="table" style={{ fontSize: 13, minWidth: 640 }}>
              <tbody>{rules.map((r) => <tr key={r.rule}><td style={{ paddingLeft: 12, width: 90 }}><span className={`pill ${r.problems.length ? "PENDING_APPROVAL" : "PAID"}`}>{r.problems.length ? "Fails" : "Passes"}</span></td><td>{r.rule}{r.problems.length > 0 && <><br /><span className="muted">{r.problems.slice(0, 6).join(" · ")}</span></>}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="table-box" style={{ background: "var(--paper)" }}>
            <table className="table" style={{ fontSize: 13, minWidth: 900 }}>
              <thead><tr><th style={{ paddingLeft: 12 }}>Test profile</th><th>Top 5 in the snapshot</th><th>Top 5 now</th><th></th></tr></thead>
              <tbody>
                {bt.map(({ b, was, now, same }) => (
                  <tr key={b.id}>
                    <td style={{ paddingLeft: 12, fontWeight: 500, maxWidth: 260 }}>{b.label}</td>
                    <td><ol style={{ margin: 0, paddingLeft: 18 }}>{was.map((w) => <li key={w}>{w}</li>)}</ol></td>
                    <td><ol style={{ margin: 0, paddingLeft: 18 }}>{now.map((w) => <li key={w} style={was.includes(w) ? undefined : { color: "var(--red)", fontWeight: 500 }}>{w}</li>)}</ol></td>
                    <td><span className={`pill ${same ? "PAID" : "PENDING_APPROVAL"}`}>{same ? "Same" : "Changed"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 12, margin: 0 }}>Benchmarks: {BENCHMARKS.length} profiles. Red = a line that was not in the snapshot.</p>
        </div>

        <div id="lab" className="stack" style={sec}>
          <h2 className="h3">Try a profile</h2>
          <p className="muted" style={{ fontSize: 13, margin: 0 }}>The same ranking visitors see, with every step shown. Click a country to open its page.</p>
          <RankLab countries={shown} weights={weights} />
        </div>

        <div id="data" className="stack" style={sec}>
          <h2 className="h3">Edit data</h2>
          <p className="muted" style={{ fontSize: 13, margin: 0 }}>Changes stay private until you publish them. Each country edit updates its page, the comparison, the calculators and the ranking.</p>
          <div className="table-box" style={{ background: "var(--paper)" }}>
            <table className="table" style={{ fontSize: 14, minWidth: 640 }}>
              <tbody>
                {[["founder-calculators", "Calculator settings", "Every slider: question, help text, starting value and range", "/founders#cost"], ["founder-ranking", "Ranking weights", "How much each criterion counts", "/founders/move#finder"], ["list-unicorns", "Unicorns list", "Companies and valuations", "/insights/unicorns"], ["list-latam", "Rich list — Latin America", "People and net worth by country", "/insights/rich-lists/latin-america"]].map(([k, l, d, p]) => {
                  const st = blockStatus(byKey.get(k));
                  return <tr key={k}><td style={{ paddingLeft: 16 }}><Link href={`/admin/pages/${k}`} style={{ fontWeight: 500 }}>{l}</Link><br /><span className="muted" style={{ fontSize: 13 }}>{d}</span></td><td><span className={STATUS[st][1]}>{STATUS[st][0]}</span></td><td style={{ whiteSpace: "nowrap" }}><Link href={`/admin/pages/${k}`}>Edit</Link> · <a href={p} target="_blank">View ↗</a></td></tr>;
                })}
              </tbody>
            </table>
          </div>
          <div className="table-box" style={{ background: "var(--paper)" }}>
            <table className="table" style={{ fontSize: 14, minWidth: 640 }}>
              <thead><tr><th style={{ paddingLeft: 16 }}>Country ({all.length})</th><th>Routes</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {all.map((x) => {
                  const k = `founder-country-${x.slug}`, st = blockStatus(byKey.get(k)), hidden = !shown.some((s) => s.slug === x.slug);
                  return (
                    <tr key={x.slug}>
                      <td style={{ paddingLeft: 16 }}><Link href={`/admin/pages/${k}`} style={{ fontWeight: 500 }}>{x.name}</Link></td>
                      <td className="muted" style={{ fontSize: 13 }}>{x.route}{x.alts.length ? ` + ${x.alts.length} more` : ""}</td>
                      <td><span className={STATUS[st][1]}>{STATUS[st][0]}</span>{hidden && <> <span className="pill">Hidden</span></>}</td>
                      <td style={{ whiteSpace: "nowrap" }}><Link href={`/admin/pages/${k}`}>Edit</Link> · <a href={`/founders/move/${x.slug}`} target="_blank">View ↗</a></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import { db, dbConfigured } from "@/lib/db";
import { countries } from "@/content/founders";
import { AdminNav, AdminIcon } from "../AdminNav";
import { STAGES, CATEGORIES, COUNTRY_CATEGORIES, HUB_CATEGORIES, OWNER_CATEGORIES, GLOBAL, categoryLabel, eur, host, safeUrl } from "@/lib/sponsors";
import { researchMissing, researchedFirms } from "@/lib/sponsor-import";
import { importProspects } from "./actions";
import { StageSelect } from "./StageSelect";

export const metadata: Metadata = { title: "Admin — Sponsors", robots: { index: false } };
export const dynamic = "force-dynamic";

type SP = Promise<{ view?: string; country?: string; category?: string; stage?: string; q?: string; msg?: string; due?: string }>;
const VIEWS = [["list", "List"], ["board", "Board"], ["coverage", "Coverage"]] as const;
const day = (d: Date) => d.toISOString().slice(0, 10);
const short = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const ACTIVE = ["contacted", "talking", "proposal"];
const money = (n: number) => `€${n.toLocaleString("en-GB")}`;
const stageOpts = STAGES.map((s) => ({ id: s.id, label: s.label }));

export default async function AdminSponsors({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (!dbConfigured()) return <section className="admin"><div className="wrap"><p className="notice err">Set DATABASE_URL to use the admin area.</p></div></section>;
  const view = VIEWS.some(([k]) => k === sp.view) ? sp.view! : "list";
  const country = sp.country && (sp.country === GLOBAL || countries.some((c) => c.name === sp.country)) ? sp.country : undefined;
  const category = CATEGORIES.some((c) => c.id === sp.category) ? sp.category : undefined;
  const stage = STAGES.some((s) => s.id === sp.stage) ? sp.stage : undefined;
  const q = (sp.q ?? "").trim().slice(0, 80);
  const today = day(new Date());
  const due = sp.due === "1";

  // An empty list fills itself with the researched companies the first time the page opens.
  if ((await db.sponsor.count()) === 0 && researchedFirms.length) { const { importResearch } = await import("@/lib/sponsor-import"); await importResearch(); }

  const where: Prisma.SponsorWhereInput = {
    ...(country ? { country } : {}), ...(category ? { category } : {}), ...(stage ? { stage } : {}),
    ...(due ? { nextDate: { lte: new Date(`${today}T23:59:59Z`) }, stage: { notIn: ["won", "lost"] } } : {}),
    ...(q ? { OR: [{ company: { contains: q, mode: "insensitive" } }, { city: { contains: q, mode: "insensitive" } }, { services: { contains: q, mode: "insensitive" } }, { contactName: { contains: q, mode: "insensitive" } }] } : {}),
  };
  const [rows, all, missing] = await Promise.all([
    db.sponsor.findMany({ where, orderBy: [{ priority: "asc" }, { nextDate: { sort: "asc", nulls: "last" } }, { country: "asc" }, { company: "asc" }], take: 600 }),
    db.sponsor.findMany({ select: { country: true, category: true, stage: true, value: true, nextDate: true } }),
    researchMissing(),
  ]);

  const n = (f: (s: (typeof all)[number]) => boolean) => all.filter(f).length;
  const sum = (f: (s: (typeof all)[number]) => boolean) => all.filter(f).reduce((a, s) => a + (s.value ?? 0), 0);
  const dueCount = n((s) => !!s.nextDate && day(s.nextDate) <= today && !["won", "lost"].includes(s.stage));
  const stats = [
    { label: "Companies", big: String(all.length), text: `${n((s) => s.stage === "prospect")} not contacted yet` },
    { label: "In conversation", big: String(n((s) => ACTIVE.includes(s.stage))), text: `${n((s) => s.stage === "proposal")} with a proposal` },
    { label: "Open pipeline", big: money(sum((s) => ACTIVE.includes(s.stage))), text: "expected per year, not yet won" },
    { label: "Won", big: String(n((s) => s.stage === "won")), text: `${money(sum((s) => s.stage === "won"))} per year`, good: true },
  ];

  const filters = { view, country, category, stage, q: q || undefined, due: due ? "1" : undefined };
  const link = (p: Partial<Record<keyof typeof filters, string | undefined>>) => `/admin/sponsors?${new URLSearchParams(Object.entries({ ...filters, ...p }).filter(([, v]) => v) as [string, string][])}`;
  const here = link({});
  const any = !!(country || category || stage || q || due);
  const countryOpts = [GLOBAL, ...countries.map((c) => c.name).sort()];

  return (
    <section className="admin">
      <div className="wrap stack" style={{ ["--g" as string]: "22px" }}>
        <div className="adm-head">
          <div className="stack" style={{ ["--g" as string]: "6px" }}>
            <span className="adm-kicker">Founder hub · Partnerships</span>
            <h1 className="h2">Sponsors<span className="dot">.</span></h1>
            <p className="muted">Companies that could sponsor the Founder hub or take a partner listing on a country page — and where each conversation stands.</p>
          </div>
          <div className="row" style={{ ["--g" as string]: "8px" }}>
            <a className="btn btn-ghost" href="/api/admin/export?type=sponsors">Export CSV</a>
            <Link className="btn btn-ghost" href="/admin/sponsors/email">Email kit</Link>
            <Link className="btn btn-dark" href={`/admin/sponsors/send?${new URLSearchParams(Object.entries({ country, category, stage, q: q || undefined }).filter(([, v]) => v) as [string, string][])}`}>{any ? "Email these" : "Email several"}</Link>
            <Link className="btn btn-red" href="/admin/sponsors/new">Add sponsor</Link>
          </div>
        </div>
        <AdminNav current="sponsors" />
        {sp.msg && <p className="notice okay" role="status">{sp.msg}</p>}
        {missing > 0 && (
          <form action={importProspects} className="sp-import">
            <input type="hidden" name="back" value={here} />
            <span><b>{missing} researched compan{missing === 1 ? "y is" : "ies are"} not in your list yet.</b> Law and accounting firms, agencies and accelerators in each country, plus site-wide sponsors for startup and established founders.</span>
            <button className="btn btn-dark">Add them</button>
          </form>
        )}

        <div className="adm-stats">
          {stats.map((s) => <div key={s.label} className={`adm-stat${s.good ? " good" : ""}`}><span className="adm-stat-l">{s.label}</span><span className="adm-stat-b">{s.big}</span><span className="adm-stat-x">{s.text}</span></div>)}
        </div>
        {dueCount > 0 && !due && <Link href={link({ due: "1", stage: undefined })} className="sp-due"><AdminIcon name="calendar" size={18} /><span><b>{dueCount} follow-up{dueCount > 1 ? "s" : ""} due</b> — next steps dated today or earlier</span><AdminIcon name="arrow" size={16} /></Link>}

        <div className="adm-toolbar">
          <div className="adm-seg" role="tablist" aria-label="View">
            {VIEWS.map(([k, l]) => <Link key={k} href={link({ view: k })} className="adm-seg-b" aria-current={view === k ? "page" : undefined}>{l}</Link>)}
          </div>
          {view !== "coverage" && (
            <form method="get" action="/admin/sponsors" className="adm-filters">
              <input type="hidden" name="view" value={view} />
              {due && <input type="hidden" name="due" value="1" />}
              <label className="sr" htmlFor="sp-q">Search</label>
              <input id="sp-q" name="q" defaultValue={q} placeholder="Search company, city, service…" className="input adm-search" />
              <label className="sr" htmlFor="sp-c">Country</label>
              <select id="sp-c" name="country" defaultValue={country ?? ""} className="input adm-sel"><option value="">All countries</option>{countryOpts.map((c) => <option key={c} value={c}>{c === GLOBAL ? "Global (site-wide)" : c}</option>)}</select>
              <label className="sr" htmlFor="sp-k">Category</label>
              <select id="sp-k" name="category" defaultValue={category ?? ""} className="input adm-sel"><option value="">All categories</option><optgroup label="Country pages">{COUNTRY_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</optgroup><optgroup label="Founder hub — startups">{HUB_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</optgroup><optgroup label="Founder hub — established founders">{OWNER_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</optgroup></select>
              {view === "list" && <><label className="sr" htmlFor="sp-s">Stage</label><select id="sp-s" name="stage" defaultValue={stage ?? ""} className="input adm-sel"><option value="">All stages</option>{STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></>}
              <button className="btn btn-dark">Filter</button>
              {any && <Link href={`/admin/sponsors?view=${view}`} className="adm-clear">Clear</Link>}
            </form>
          )}
        </div>
        {due && <p className="muted" style={{ margin: "-8px 0 0", fontSize: 14 }}>Showing follow-ups due today or earlier. <Link href={link({ due: undefined })}>Show all</Link></p>}

        {view === "list" && (
          <div className="table-box">
            <table className="table sp-table">
              <thead><tr><th>Company</th><th>Country</th><th>Category</th><th>Stage</th><th>Value / yr</th><th>Next step</th></tr></thead>
              <tbody>
                {rows.map((s) => {
                  const late = s.nextDate && day(s.nextDate) <= today && !["won", "lost"].includes(s.stage);
                  const web = safeUrl(s.website);
                  return (
                    <tr key={s.id} className={s.stage === "lost" ? "sp-lost" : undefined}>
                      <td className="sp-co">
                        <Link href={`/admin/sponsors/${s.id}`} className="sp-name">{s.priority === 1 && <span className="sp-hi" title="High priority">●</span>}{s.company}</Link>
                        <span className="sp-sub">{[s.city, web ? host(web) : null].filter(Boolean).join(" · ")}</span>
                      </td>
                      <td className="sp-nowrap">{s.country === GLOBAL ? <span className="pill sp-global">Global</span> : s.country}</td>
                      <td><span className={`pill sp-cat sp-c-${s.category}`}>{categoryLabel(s.category)}</span></td>
                      <td><StageSelect id={s.id} stage={s.stage} back={here} label={s.company} stages={stageOpts} /></td>
                      <td className="sp-nowrap sp-num">{eur(s.value)}</td>
                      <td className="sp-next">{s.nextDate || s.nextStep ? <>{s.nextDate && <b className={late ? "sp-late" : undefined}>{short(s.nextDate)}</b>}<span>{s.nextStep ?? ""}</span></> : <span className="muted">—</span>}</td>
                    </tr>
                  );
                })}
                {rows.length === 0 && <tr><td colSpan={6} className="sp-empty">{any ? "No sponsors match these filters." : "No sponsors yet. Add one, or add the researched companies above."}</td></tr>}
              </tbody>
            </table>
          </div>
        )}
        {view === "list" && rows.length > 0 && <p className="muted" style={{ margin: "-8px 0 0", fontSize: 13 }}>{rows.length} compan{rows.length === 1 ? "y" : "ies"}{rows.length === 600 ? " (first 600 — narrow the filters to see more)" : ""}. High-priority companies (●) come first, then the nearest follow-up.</p>}

        {view === "board" && (
          <div className="sp-board">
            {STAGES.map((st) => {
              const col = rows.filter((s) => s.stage === st.id);
              const v = col.reduce((a, s) => a + (s.value ?? 0), 0);
              return (
                <div key={st.id} className={`sp-col sp-col-${st.id}`}>
                  <div className="sp-col-h"><b>{st.label}</b><span>{col.length}{v ? ` · ${eur(v)}` : ""}</span></div>
                  <div className="sp-col-b">
                    {col.slice(0, 60).map((s) => (
                      <Link key={s.id} href={`/admin/sponsors/${s.id}`} className="sp-card">
                        <b>{s.priority === 1 && <span className="sp-hi">●</span>}{s.company}</b>
                        <span>{s.country === GLOBAL ? "Global" : s.country} · {categoryLabel(s.category)}</span>
                        {(s.value || s.nextDate) && <span className="sp-card-f">{s.value ? <em>{eur(s.value)}</em> : <i />}{s.nextDate && <em className={day(s.nextDate) <= today && !["won", "lost"].includes(s.stage) ? "sp-late" : undefined}>{short(s.nextDate)}</em>}</span>}
                      </Link>
                    ))}
                    {col.length > 60 && <Link className="sp-more" href={link({ view: "list", stage: st.id })}>+ {col.length - 60} more in the list</Link>}
                    {col.length === 0 && <span className="sp-col-e">{st.hint}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {view === "coverage" && (
          <>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>Each country page has five partner slots: three for law and accounting firms, one for an investment or startup agency and one for an accelerator. A cell shows how many companies you have for that slot, and turns green when one has signed.</p>
            <div className="table-box">
              <table className="table sp-cov">
                <thead><tr><th>Country</th>{COUNTRY_CATEGORIES.map((c) => <th key={c.id}>{c.long}</th>)}<th>Won</th></tr></thead>
                <tbody>
                  {[...countries].sort((a, b) => a.name.localeCompare(b.name)).map((c) => {
                    const mine = all.filter((s) => s.country === c.name);
                    return (
                      <tr key={c.name}>
                        <td><Link href={link({ view: "list", country: c.name, category: undefined, stage: undefined })} className="sp-name">{c.name}</Link></td>
                        {COUNTRY_CATEGORIES.map((k) => {
                          const cell = mine.filter((s) => s.category === k.id);
                          const won = cell.some((s) => s.stage === "won"), talking = cell.filter((s) => ACTIVE.includes(s.stage)).length;
                          return (
                            <td key={k.id}>
                              <Link href={link({ view: "list", country: c.name, category: k.id, stage: undefined })} className={`sp-cell${won ? " won" : cell.length ? "" : " none"}`}>
                                {won ? "Signed" : cell.length ? `${cell.length} compan${cell.length === 1 ? "y" : "ies"}` : "None yet"}
                                {!won && talking > 0 && <small>{talking} in talks</small>}
                              </Link>
                            </td>
                          );
                        })}
                        <td className="sp-num">{mine.filter((s) => s.stage === "won").length || "—"}</td>
                      </tr>
                    );
                  })}
                  <tr className="sp-cov-g" key="g1">
                    <td><Link href={link({ view: "list", country: GLOBAL, category: undefined, stage: undefined })} className="sp-name">Founder hub — startups</Link></td>
                    <td colSpan={COUNTRY_CATEGORIES.length}>
                      <div className="row" style={{ ["--g" as string]: "6px" }}>
                        {HUB_CATEGORIES.filter((k) => k.id !== "other").map((k) => {
                          const cell = all.filter((s) => s.category === k.id);
                          const won = cell.some((s) => s.stage === "won");
                          return <Link key={k.id} href={link({ view: "list", country: undefined, category: k.id, stage: undefined })} className={`sp-cell sp-cell-s${won ? " won" : cell.length ? "" : " none"}`}>{k.label}<small>{won ? "Signed" : `${cell.length}`}</small></Link>;
                        })}
                      </div>
                    </td>
                    <td className="sp-num">{all.filter((s) => s.country === GLOBAL && HUB_CATEGORIES.some((k) => k.id === s.category) && s.stage === "won").length || "—"}</td>
                  </tr>
                  <tr className="sp-cov-g" key="g2">
                    <td><Link href={link({ view: "list", country: GLOBAL, category: undefined, stage: undefined })} className="sp-name">Founder hub — established founders</Link></td>
                    <td colSpan={COUNTRY_CATEGORIES.length}>
                      <div className="row" style={{ ["--g" as string]: "6px" }}>
                        {OWNER_CATEGORIES.map((k) => {
                          const cell = all.filter((s) => s.category === k.id);
                          const won = cell.some((s) => s.stage === "won");
                          return <Link key={k.id} href={link({ view: "list", country: undefined, category: k.id, stage: undefined })} className={`sp-cell sp-cell-s${won ? " won" : cell.length ? "" : " none"}`}>{k.label}<small>{won ? "Signed" : `${cell.length}`}</small></Link>;
                        })}
                      </div>
                    </td>
                    <td className="sp-num">{all.filter((s) => s.country === GLOBAL && OWNER_CATEGORIES.some((k) => k.id === s.category) && s.stage === "won").length || "—"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

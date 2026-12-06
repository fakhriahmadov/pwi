/**
 * Founder hub ranking: one documented, deterministic method shared by the public route finder,
 * the admin scorecard and the back-test script (scripts/ranking-check.mjs).
 *
 * No runtime imports on purpose — the back-test script loads this file directly with Node.
 *
 * How a score is made:
 *  1. Routes: every country's main founder route plus its other routes (real estate, investment, remote work…).
 *     With an EU passport, EU countries offer "free movement" instead of the main route.
 *  2. Filters: only open routes whose type fits the visitor's plan are ranked.
 *  3. Criteria: each route gets a 0–100 score on every criterion, on FIXED scales (anchors below),
 *     so adding or editing one country never changes another country's score.
 *  4. Match score: weighted average of the criteria the visitor picked (weights set by admins).
 *  5. Adjustments: written down in ADJUSTMENTS and shown with every result.
 *  6. Order: routes within budget first, then by score, then country and route name (no random ties).
 */
import type { Country } from "../content/founders";

export const METHOD_VERSION = "1.0";

export type Plan = "start" | "remote" | "invest";
export type Profile = { nat: "eu" | "non"; plan: Plan; budget: number; family: boolean; priorities: string[] };
export type Route = { country: string; slug: string; route: string; type: string; inv: number; pr: number; open: boolean; x: Country; cost: number; stayDays: number; stayText: string; cit: number; main: boolean };
export type Criterion = { key: string; label: string; short: string; source: string; scale: string; why: string; score: (r: Route) => number };
export type Scored = Route & { ok: boolean; parts: Record<string, number>; base: number; adj: string[]; sc: number };

/** Regions for the country pickers. A country's own `region` (set in admin) wins; otherwise this map. */
export const REGIONS = ["Southern Europe", "Western Europe", "Northern Europe & Baltics", "Central & Eastern Europe", "Beyond Europe"];
const REGION_OF: Record<string, string> = {
  Portugal: "Southern Europe", Spain: "Southern Europe", Italy: "Southern Europe", Greece: "Southern Europe", Malta: "Southern Europe", Cyprus: "Southern Europe",
  "United Kingdom": "Western Europe", Ireland: "Western Europe", Netherlands: "Western Europe", Belgium: "Western Europe", Luxembourg: "Western Europe", Germany: "Western Europe", France: "Western Europe", Austria: "Western Europe", Switzerland: "Western Europe",
  Denmark: "Northern Europe & Baltics", Sweden: "Northern Europe & Baltics", Norway: "Northern Europe & Baltics", Finland: "Northern Europe & Baltics", Estonia: "Northern Europe & Baltics", Latvia: "Northern Europe & Baltics", Lithuania: "Northern Europe & Baltics",
  Poland: "Central & Eastern Europe", "Czech Republic": "Central & Eastern Europe", Hungary: "Central & Eastern Europe", Slovenia: "Central & Eastern Europe", Croatia: "Central & Eastern Europe", Romania: "Central & Eastern Europe", Bulgaria: "Central & Eastern Europe", Montenegro: "Central & Eastern Europe",
};
export const regionOf = (x: { name: string; region?: string }) => (x.region && REGIONS.includes(x.region) ? x.region : REGION_OF[x.name] ?? "Beyond Europe");

export const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Routes allowed for each plan. */
export const PLAN_TYPES: Record<Plan, string[]> = {
  start: ["Startup", "Self-employed", "Investment", "Talent", "Free movement"],
  remote: ["Remote work", "Passive income", "Talent", "Free movement"],
  invest: ["Real estate", "Investment", "Passive income", "Free movement"],
};
export const PLAN_LABEL: Record<Plan, string> = { start: "Start a company", remote: "Keep working remotely", invest: "Invest and live there" };

const lin = (v: number, best: number, worst: number) => Math.max(0, Math.min(1, (worst - v) / (worst - best)));
export const pitN = (x: Country) => parseFloat(x.pit) || 0;

/** Fixed scales. Change them here only with a new METHOD_VERSION and a fresh back-test snapshot. */
export const ANCHORS = { cit: 35, pit: 56, prYears: 10, citYears: 12, costBest: 2000, costWorst: 15000, invCap: 2000000, stayDays: 183 };

export const CRITERIA: Criterion[] = [
  { key: "tax", label: "Low taxes", short: "Tax", source: "Company tax %, top personal tax %", scale: `Half company tax (0% = 100, ${ANCHORS.cit}% = 0), half top personal tax (0% = 100, ${ANCHORS.pit}% = 0)`, why: "What the company and the founder pay on profit and salary; the two biggest recurring costs of being based there.", score: (r) => 0.5 * lin(r.x.cit, 0, ANCHORS.cit) + 0.5 * lin(pitN(r.x), 0, ANCHORS.pit) },
  { key: "pr", label: "Fast permanent residence", short: "PR", source: "Years to permanent residence for the route", scale: `From the start = 100, ${ANCHORS.prYears}+ years or no path = 0, straight line between`, why: "Permanent residence ends renewals and the risk of losing the right to stay.", score: (r) => (r.pr >= 99 ? 0 : lin(r.pr, 0, ANCHORS.prYears)) },
  { key: "cost", label: "Low running costs", short: "Cost", source: "Company set-up and legal + first-year accounting", scale: `€${ANCHORS.costBest.toLocaleString("en-GB")} or less = 100, €${ANCHORS.costWorst.toLocaleString("en-GB")} or more = 0`, why: "The fixed cost of having a company there in year one, before any living costs.", score: (r) => lin(r.cost, ANCHORS.costBest, ANCHORS.costWorst) },
  { key: "en", label: "English-speaking", short: "English", source: "English widely used in business and government", scale: "Yes = 100, no = 20", why: "Paperwork, banks, hiring and daily life without a translator.", score: (r) => (r.x.english ? 1 : 0.2) },
  { key: "eu", label: "EU access", short: "EU", source: "Country is in the EU", scale: "EU member = 100, otherwise 10", why: "Sell and travel across the single market, and EU long-term residence later.", score: (r) => (r.x.eu ? 1 : 0.1) },
  { key: "budget", label: "Lowest investment", short: "Invest", source: "Investment the route asks for", scale: `None = 100, €${(ANCHORS.invCap / 1e6).toFixed(0)}m or more = 0, on a square-root curve (the first euros count most)`, why: "Money tied up to get the permit. Routes above the visitor's budget are also moved to the end of the list.", score: (r) => 1 - Math.sqrt(Math.min(r.inv, ANCHORS.invCap) / ANCHORS.invCap) },
  { key: "stay", label: "Low minimum stay", short: "Stay", source: "Days a year you must live there", scale: `No minimum = 100, ${ANCHORS.stayDays}+ days = 0`, why: "Freedom to keep living or travelling elsewhere while holding the permit.", score: (r) => lin(Math.min(r.stayDays, ANCHORS.stayDays), 0, ANCHORS.stayDays) },
  { key: "citizen", label: "Fast citizenship", short: "Citizen", source: "Years to citizenship", scale: `From the start = 100, ${ANCHORS.citYears}+ years or no path = 0`, why: "A passport is the final, permanent outcome of a move.", score: (r) => (r.cit >= 99 ? 0 : lin(r.cit, 0, ANCHORS.citYears)) },
  { key: "dual", label: "Keep my passport (dual citizenship)", short: "Dual", source: "Dual citizenship allowed", scale: "Yes = 100, limited = 40, no = 0", why: "Whether becoming a citizen means giving up your current passport.", score: (r) => (r.x.dual === "Yes" ? 1 : r.x.dual === "Limited" ? 0.4 : 0) },
];
export const DEFAULT_PRIORITIES = ["tax", "pr"];
export const ADJUSTMENTS = ["Moving with family and the route is a remote-work visa: score × 0.92 (these visas often make family members apply separately)."];
export const DEFAULT_WEIGHTS: Record<string, number> = Object.fromEntries(CRITERIA.map((c) => [c.key, 1]));

/** Every route a visitor with this passport could use. */
export function buildRoutes(C: Country[], nat: Profile["nat"]): Route[] {
  const out: Route[] = [];
  for (const x of C) {
    const slug = slugify(x.name), cost = x.setup + x.acct;
    if (nat === "eu" && x.eu) { out.push({ country: x.name, slug, route: "Free movement — register as a resident", type: "Free movement", inv: 0, pr: 5, open: true, x, cost: x.acct, stayDays: 0, stayText: "Register after 3 months", cit: x.citYears, main: true }); continue; }
    out.push({ country: x.name, slug, route: x.route, type: mainType(x), inv: x.inv, pr: x.prYears, open: true, x, cost, stayDays: x.stayDays, stayText: x.stay, cit: x.citYears, main: true });
    for (const a of x.alts) out.push({ country: x.name, slug, route: a.name, type: a.type, inv: a.inv, pr: a.prYears, open: a.open, x, cost, stayDays: a.stayDays, stayText: a.stay, cit: a.prYears >= 99 ? 99 : x.citYears, main: false });
  }
  return out;
}

export function scoreRoute(r: Route, p: Profile, weights: Record<string, number> = DEFAULT_WEIGHTS) {
  const parts: Record<string, number> = {};
  for (const c of CRITERIA) parts[c.key] = Math.round(c.score(r) * 1000) / 1000;
  const sel = p.priorities.length ? p.priorities : DEFAULT_PRIORITIES;
  const w = sel.map((k) => Math.max(0, weights[k] ?? 1)), wSum = w.reduce((a, b) => a + b, 0) || 1;
  const base = sel.reduce((a, k, i) => a + (parts[k] ?? 0) * w[i], 0) / wSum;
  let sc = base; const adj: string[] = [];
  if (p.family && r.type === "Remote work") { sc *= 0.92; adj.push("Family on a remote-work visa × 0.92"); }
  return { parts, base, adj, sc: Math.max(0.05, Math.min(1, sc)) };
}

export type Excluded = { r: Route; reason: string };
/** The full ranking with every step kept, so it can be explained and re-checked. */
export function rank(C: Country[], p: Profile, weights?: Record<string, number>): { ranked: Scored[]; excluded: Excluded[] } {
  const excluded: Excluded[] = [], ranked: Scored[] = [];
  for (const r of buildRoutes(C, p.nat)) {
    if (!r.open) { excluded.push({ r, reason: "Route closed to new applicants" }); continue; }
    if (!PLAN_TYPES[p.plan].includes(r.type)) { excluded.push({ r, reason: `${r.type} does not fit “${PLAN_LABEL[p.plan]}”` }); continue; }
    ranked.push({ ...r, ok: r.inv <= p.budget, ...scoreRoute(r, p, weights) });
  }
  ranked.sort((a, b) => Number(b.ok) - Number(a.ok) || b.sc - a.sc || a.country.localeCompare(b.country) || a.route.localeCompare(b.route));
  return { ranked, excluded };
}

/** One row per country: its best-placed route. */
export const bestPerCountry = (ranked: Scored[]) => { const seen = new Set<string>(); return ranked.filter((r) => (seen.has(r.country) ? false : (seen.add(r.country), true))); };

// ---------- Back-testing ----------

/** Fixed visitor profiles. Their results are saved in content/founder-ranking-snapshot.json and compared after every change. */
export const BENCHMARKS: { id: string; label: string; p: Profile }[] = [
  { id: "founder-default", label: "Non-EU founder, €100k, family, low tax + fast PR (the page's default)", p: { nat: "non", plan: "start", budget: 100000, family: true, priorities: ["tax", "pr"] } },
  { id: "founder-zero", label: "Non-EU founder, no money to invest, alone, low running costs", p: { nat: "non", plan: "start", budget: 0, family: false, priorities: ["cost", "budget"] } },
  { id: "founder-eu", label: "Non-EU founder who wants EU access and a passport", p: { nat: "non", plan: "start", budget: 250000, family: true, priorities: ["eu", "citizen", "dual"] } },
  { id: "founder-english", label: "Non-EU founder, English-speaking, low tax", p: { nat: "non", plan: "start", budget: 100000, family: false, priorities: ["en", "tax"] } },
  { id: "remote", label: "Remote worker, low minimum stay, low tax", p: { nat: "non", plan: "remote", budget: 0, family: false, priorities: ["stay", "tax"] } },
  { id: "investor-1m", label: "Investor with €1m, family, fast PR and low stay", p: { nat: "non", plan: "invest", budget: 1000000, family: true, priorities: ["pr", "stay", "citizen"] } },
  { id: "investor-300k", label: "Investor with €300k, lowest investment", p: { nat: "non", plan: "invest", budget: 300000, family: false, priorities: ["budget", "tax"] } },
  { id: "eu-citizen", label: "EU citizen starting a company, low tax + English", p: { nat: "eu", plan: "start", budget: 50000, family: false, priorities: ["tax", "en"] } },
];

export const fmtRow = (r: Scored) => `${r.country} — ${r.route} (${Math.round(r.sc * 100)})`;
export const topN = (C: Country[], p: Profile, weights?: Record<string, number>, n = 5) => bestPerCountry(rank(C, p, weights).ranked).slice(0, n).map(fmtRow);

/** A short fingerprint of the data, so a snapshot says which data it was made from. */
export function dataHash(C: Country[]) {
  const s = JSON.stringify(C); let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(16).padStart(8, "0");
}

export type Snapshot = { method: string; data: string; weights: Record<string, number>; made: string; results: Record<string, string[]> };
export const makeSnapshot = (C: Country[], weights: Record<string, number>, made: string): Snapshot => ({ method: METHOD_VERSION, data: dataHash(C), weights, made, results: Object.fromEntries(BENCHMARKS.map((b) => [b.id, topN(C, b.p, weights)])) });

/** Rules the method must always keep. Each returns a list of problems (empty = pass). */
export function ruleChecks(C: Country[], weights?: Record<string, number>): { rule: string; problems: string[] }[] {
  const out: { rule: string; problems: string[] }[] = [];
  const all = BENCHMARKS.map((b) => ({ b, res: rank(C, b.p, weights) }));
  out.push({ rule: "Routes within budget always come before routes over budget", problems: all.flatMap(({ b, res }) => { const i = res.ranked.findIndex((r) => !r.ok); return i >= 0 && res.ranked.slice(i).some((r) => r.ok) ? [b.label] : []; }) });
  out.push({ rule: "Only routes that fit the plan are ranked, and closed routes never are", problems: all.flatMap(({ b, res }) => res.ranked.filter((r) => !r.open || !PLAN_TYPES[b.p.plan].includes(r.type)).map((r) => `${b.id}: ${r.country} — ${r.route}`)) });
  out.push({ rule: "Every score is between 5 and 100", problems: all.flatMap(({ b, res }) => res.ranked.filter((r) => !(r.sc >= 0.05 && r.sc <= 1) || Object.values(r.parts).some((v) => v < 0 || v > 1)).map((r) => `${b.id}: ${r.country}`)) });
  out.push({ rule: "Same answers, same order (no randomness)", problems: BENCHMARKS.filter((b) => JSON.stringify(topN(C, b.p, weights, 99)) !== JSON.stringify(topN(C, b.p, weights, 99))).map((b) => b.label) });
  const mono = (key: string, label: string, tweak: (x: Country) => Country) => {
    const p: Profile = { nat: "non", plan: "start", budget: 1e9, family: false, priorities: [key] };
    return { rule: label, problems: C.flatMap((x) => { const a = buildRoutes([x], "non")[0], b = buildRoutes([tweak(x)], "non")[0]; return scoreRoute(b, p, weights).sc + 1e-9 < scoreRoute(a, p, weights).sc ? [x.name] : []; }) };
  };
  out.push(mono("tax", "Lower company tax never lowers the tax score", (x) => ({ ...x, cit: Math.max(0, x.cit - 5) })));
  out.push(mono("pr", "Faster permanent residence never lowers the PR score", (x) => ({ ...x, prYears: x.prYears >= 99 ? 99 : Math.max(0, x.prYears - 1) })));
  out.push(mono("budget", "A smaller investment never lowers the investment score", (x) => ({ ...x, inv: Math.max(0, x.inv - 50000) })));
  out.push(mono("cost", "Cheaper set-up never lowers the running-cost score", (x) => ({ ...x, setup: Math.max(0, x.setup - 500) })));
  out.push({ rule: "With an EU passport, every EU country offers free movement", problems: C.filter((x) => x.eu && !buildRoutes([x], "eu").some((r) => r.type === "Free movement")).map((x) => x.name) });
  return out;
}

/** Compare today's results with a saved snapshot. */
export function compareSnapshot(C: Country[], snap: Snapshot | null, weights?: Record<string, number>) {
  return BENCHMARKS.map((b) => {
    const now = topN(C, b.p, weights), was = snap?.results[b.id] ?? [];
    return { b, now, was, same: JSON.stringify(now) === JSON.stringify(was) };
  });
}

/** The visa type of a country's main route: set in Admin, or Startup / Investment (from €100,000) when left automatic. */
export const mainType = (x: { inv: number; routeType?: string }) => x.routeType || (x.inv >= 100000 ? "Investment" : "Startup");

/** Country names that take "the" inside a sentence ("a move to the United Kingdom"). */
const WITH_THE = new Set(["United Kingdom", "Netherlands", "Czech Republic", "UAE", "United Arab Emirates", "United States", "Philippines"]);
export const theName = (n: string) => (WITH_THE.has(n) ? `the ${n}` : n);

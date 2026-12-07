/**
 * Admin-editable data for the Founder hub, country pages and Insights lists.
 * Each country, each list and the ranking weights is one content block (Admin → Founder hub),
 * with the built-in data in content/*.ts as the default until an admin publishes a change.
 */
import { countries as BASE, type Country, type AltRoute } from "@/content/founders";
import { unicorns as BASE_UNI, richLatam as BASE_LATAM, regions, type Unicorn, type Fortune } from "@/content/lists";
import { CRITERIA, DEFAULT_WEIGHTS, REGIONS, regionOf, slugify } from "./founder-score";
import type { Field, Values } from "./fields";
import type { PageDef } from "./content-schema";
import { CALC_GROUPS, SLIDER_DEFAULTS } from "./founder-calc";

const yesNo = [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }];
const lines = (v: unknown) => String(v ?? "").split("\n").map((t) => t.trim()).filter(Boolean);
const num = (v: unknown, d = 0) => (v === "" || v == null || isNaN(Number(v)) ? d : Number(v));
const ALT_TYPES = ["Real estate", "Investment", "Remote work", "Passive income", "Talent", "Self-employed", "Startup"];

export const countryKey = (name: string) => `founder-country-${slugify(name)}`;

const COUNTRY_SECTIONS: { title: string; help?: string; fields: Field[] }[] = [
  { title: "On the site", fields: [
    { key: "show", label: "Show this country", type: "select", options: [{ value: "yes", label: "Shown" }, { value: "no", label: "Hidden everywhere" }] },
    { key: "name", label: "Country name", type: "text", help: "The page address stays the same if you rename it." },
    { key: "region", label: "Region", type: "select", options: REGIONS.map((r) => ({ value: r, label: r })), help: "Groups the country in the country pickers and guides." },
  ] },
  { title: "Main founder route", fields: [
    { key: "route", label: "Route name", type: "text", placeholder: "Startup Visa" },
    { key: "routeType", label: "Type of route", type: "select", options: [{ value: "", label: "Automatic: Startup, or Investment from €100,000" }, ...ALT_TYPES.filter((t) => t !== "Real estate").map((t) => ({ value: t, label: t }))], help: "Where this route is listed in “Your ranking → By visa type”." },
    { key: "who", label: "Who it is for", type: "textarea" },
    { key: "inv", label: "Investment expected (€)", type: "number", help: "0 if none. €100,000 or more makes it an investment route in the ranking." },
    { key: "invNote", label: "Investment, in words", type: "text" },
    { key: "fee", label: "Government fee per person (€)", type: "number" },
    { key: "time", label: "Processing time", type: "text" },
    { key: "valid", label: "Valid for", type: "text" },
    { key: "need", label: "What you usually need", type: "textarea", help: "One item per line." },
  ] },
  { title: "Staying and citizenship", fields: [
    { key: "pr", label: "Permanent residence, in words", type: "text" },
    { key: "prYears", label: "Years to permanent residence", type: "number", help: "0 = from the start, 99 = no path. Used in the ranking." },
    { key: "renew", label: "Renewal needs", type: "text" },
    { key: "stay", label: "Minimum stay, in words", type: "text" },
    { key: "stayDays", label: "Days a year you must live there", type: "number", help: "0 = no minimum. Used in the ranking." },
    { key: "citizen", label: "Citizenship, in words", type: "text" },
    { key: "citYears", label: "Years to citizenship", type: "number", help: "99 = not generally available. Used in the ranking." },
    { key: "dual", label: "Dual citizenship", type: "select", options: [{ value: "Yes", label: "Yes" }, { value: "Limited", label: "Limited" }, { value: "No", label: "No" }] },
    { key: "lang", label: "Language test", type: "text" },
  ] },
  { title: "Tax", fields: [
    { key: "cit", label: "Company tax (%)", type: "number" },
    { key: "retained", label: "Company tax only on profit paid out", type: "select", options: yesNo, help: "Estonia-style: no tax on profit kept in the company." },
    { key: "pit", label: "Top personal tax", type: "text", placeholder: "45%" },
    { key: "div", label: "Dividend tax (%)", type: "number" },
  ] },
  { title: "Ranking facts", fields: [
    { key: "english", label: "English widely used", type: "select", options: yesNo },
    { key: "eu", label: "In the EU", type: "select", options: yesNo },
  ] },
  { title: "Costs", help: "Set-up + accounting feed the move calculator and the running-cost score.", fields: [
    { key: "setup", label: "Company set-up and legal (€)", type: "number" },
    { key: "acct", label: "Accounting per year (€)", type: "number" },
    { key: "costInc", label: "Company registration (€)", type: "number" },
    { key: "costLegal", label: "Lawyers (€)", type: "number" },
    { key: "costOffice", label: "Registered office per year (€)", type: "number" },
    { key: "costAcct", label: "Accounting per year, company calculator (€)", type: "number" },
    { key: "costPay", label: "Payroll per employee per year (€)", type: "number" },
    { key: "costPermit", label: "Permit line", type: "text" },
    { key: "costFamily", label: "Family", type: "text" },
    { key: "costMarket", label: "Market access", type: "text" },
  ] },
  { title: "Pros and cons", fields: [
    { key: "pros", label: "Pros", type: "textarea", help: "One per line." },
    { key: "cons", label: "Cons", type: "textarea", help: "One per line." },
  ] },
  { title: "Other ways to live there", help: "Real estate, investment, remote-work, passive-income and talent routes. Each appears on the country page and in the ranking.", fields: [
    { key: "alts", label: "Routes", type: "list", itemLabel: "Route", fields: [
      { key: "name", label: "Name", type: "text" },
      { key: "type", label: "Type", type: "select", options: ALT_TYPES.map((t) => ({ value: t, label: t })) },
      { key: "open", label: "Open to new applicants", type: "select", options: yesNo },
      { key: "inv", label: "Investment (€)", type: "number" },
      { key: "prYears", label: "Years to permanent residence", type: "number", help: "99 = no path." },
      { key: "stay", label: "Minimum stay, in words", type: "text" },
      { key: "stayDays", label: "Days a year you must live there", type: "number" },
      { key: "note", label: "Who it is for", type: "textarea" },
      { key: "invNote", label: "Investment, in words", type: "text", help: "Shown on the card; leave empty to show the number above." },
      { key: "fee", label: "Government fee per person (€)", type: "number" },
      { key: "time", label: "Processing time", type: "text" },
      { key: "valid", label: "Valid for", type: "text" },
      { key: "renew", label: "Renewal needs", type: "text" },
      { key: "pr", label: "Permanent residence, in words", type: "text", help: "Leave empty to use the years above." },
      { key: "need", label: "What you need", type: "textarea", help: "One per line." },
    ] },
  ] },
];

export function countryToValues(x: Country): Values {
  return {
    show: "yes", name: x.name, region: regionOf(x), route: x.route, routeType: x.routeType ?? "", who: x.who, inv: x.inv, invNote: x.invNote, fee: x.fee, time: x.time, valid: x.valid, need: x.need.join("\n"),
    pr: x.pr, prYears: x.prYears, renew: x.renew, stay: x.stay, stayDays: x.stayDays, citizen: x.citizen, citYears: x.citYears, dual: x.dual, lang: x.lang,
    cit: x.cit, retained: x.retained ? "yes" : "no", pit: x.pit, div: x.div, english: x.english ? "yes" : "no", eu: x.eu ? "yes" : "no",
    setup: x.setup, acct: x.acct, costInc: x.cost.inc, costLegal: x.cost.legal, costOffice: x.cost.office, costAcct: x.cost.acct, costPay: x.cost.pay, costPermit: x.cost.permit, costFamily: x.cost.family, costMarket: x.cost.market,
    pros: x.pros.join("\n"), cons: x.cons.join("\n"),
    alts: x.alts.map((a) => ({ name: a.name, type: a.type, open: a.open ? "yes" : "no", inv: a.inv, prYears: a.prYears, stay: a.stay, stayDays: a.stayDays, note: a.note, invNote: a.invNote ?? "", fee: a.fee ?? "", time: a.time ?? "", valid: a.valid ?? "", renew: a.renew ?? "", pr: a.pr ?? "", need: (a.need ?? []).join("\n") })),
  };
}

const altExtra = (a: Values): Partial<AltRoute> => {
  const t = (k: string) => (typeof a[k] === "string" && String(a[k]).trim() ? String(a[k]).trim() : undefined);
  const need = a.need != null ? lines(a.need) : [];
  return { invNote: t("invNote"), fee: a.fee === "" || a.fee == null ? undefined : num(a.fee), time: t("time"), valid: t("valid"), renew: t("renew"), pr: t("pr"), need: need.length ? need : undefined };
};

export function valuesToCountry(v: Values, base: Country): Country & { hidden: boolean } {
  const s = (k: string, d: string) => (typeof v[k] === "string" && v[k] ? String(v[k]) : d);
  const alts: AltRoute[] = Array.isArray(v.alts) ? (v.alts as Values[]).filter((a) => a && a.name).map((a) => ({ name: String(a.name), type: String(a.type || "Investment"), open: a.open !== "no", inv: num(a.inv), prYears: num(a.prYears, 5), stay: String(a.stay ?? ""), stayDays: num(a.stayDays), note: String(a.note ?? ""), ...altExtra(a) })) : base.alts;
  return {
    hidden: v.show === "no",
    name: s("name", base.name), route: s("route", base.route), routeType: typeof v.routeType === "string" ? v.routeType : base.routeType, who: s("who", base.who), inv: num(v.inv, base.inv), invNote: s("invNote", base.invNote), fee: num(v.fee, base.fee),
    setup: num(v.setup, base.setup), acct: num(v.acct, base.acct), time: s("time", base.time), valid: s("valid", base.valid), pr: s("pr", base.pr),
    cit: num(v.cit, base.cit), retained: v.retained ? v.retained === "yes" : base.retained, pit: s("pit", base.pit), div: num(v.div, base.div),
    need: v.need != null ? lines(v.need) : base.need, pros: v.pros != null ? lines(v.pros) : base.pros, cons: v.cons != null ? lines(v.cons) : base.cons,
    renew: s("renew", base.renew), stay: s("stay", base.stay), stayDays: num(v.stayDays, base.stayDays), citizen: s("citizen", base.citizen), citYears: num(v.citYears, base.citYears),
    region: s("region", regionOf(base)), dual: s("dual", base.dual), lang: s("lang", base.lang), prYears: num(v.prYears, base.prYears), english: v.english ? v.english === "yes" : base.english, eu: v.eu ? v.eu === "yes" : base.eu, alts,
    cost: { inc: num(v.costInc, base.cost.inc), legal: num(v.costLegal, base.cost.legal), office: num(v.costOffice, base.cost.office), acct: num(v.costAcct, base.cost.acct), pay: num(v.costPay, base.cost.pay), permit: s("costPermit", base.cost.permit), family: s("costFamily", base.cost.family), market: s("costMarket", base.cost.market) },
  };
}

// ---- Lists ----
const UNI_FIELDS: Field[] = [
  { key: "name", label: "Company", type: "text" }, { key: "what", label: "What it does", type: "text" }, { key: "country", label: "Country", type: "text" },
  { key: "region", label: "Region", type: "select", options: regions.filter(([k]) => k !== "all").map(([value, label]) => ({ value, label })) },
  { key: "sector", label: "Sector", type: "text" }, { key: "valueBn", label: "Valuation (US$ bn)", type: "number" }, { key: "since", label: "Unicorn since (year)", type: "number" },
];
const FORTUNE_FIELDS: Field[] = [
  { key: "name", label: "Name", type: "text" }, { key: "source", label: "Company or source of wealth", type: "text" }, { key: "industry", label: "Industry", type: "text" },
  { key: "origin", label: "Founder or inherited", type: "select", options: [{ value: "Founder", label: "Founder" }, { value: "Inherited", label: "Inherited" }] },
  { key: "worthBn", label: "Net worth (US$ bn)", type: "number" },
];
export const latamKey = (c: string) => `c_${slugify(c).replace(/-/g, "_")}`;

export const unicornsFrom = (v: Values): Unicorn[] => (Array.isArray(v.items) ? (v.items as Values[]) : []).filter((u) => u.name).map((u) => ({ name: String(u.name), what: String(u.what ?? ""), country: String(u.country ?? ""), region: (String(u.region || "europe")) as Unicorn["region"], sector: String(u.sector ?? ""), valueBn: num(u.valueBn), since: num(u.since) }));
export const latamFrom = (v: Values): Record<string, Fortune[]> => Object.fromEntries(Object.keys(BASE_LATAM).map((c) => [c, (Array.isArray(v[latamKey(c)]) ? (v[latamKey(c)] as Values[]) : []).filter((f) => f.name).map((f) => ({ name: String(f.name), source: String(f.source ?? ""), industry: String(f.industry ?? ""), origin: (f.origin === "Inherited" ? "Inherited" : "Founder") as Fortune["origin"], worthBn: num(f.worthBn) }))]));

// ---- Page definitions for Admin ----
export const FOUNDER_PAGES: PageDef[] = [
  {
    key: "founder-ranking", label: "Ranking weights", group: "Founders", path: "/founders/move#finder", description: "How much each criterion counts in the route finder. 1 = normal, 2 = twice as much, 0 = ignored.",
    sections: [{ title: "Weights", help: "Visitors pick the criteria that matter to them; these weights decide how much each picked criterion counts. Check Admin → Founder hub → Back-tests after changing them.", fields: CRITERIA.map((c) => ({ key: `w_${c.key}`, label: c.label, type: "number" as const, help: c.scale })) }],
    defaults: Object.fromEntries(CRITERIA.map((c) => [`w_${c.key}`, DEFAULT_WEIGHTS[c.key]])),
  },
  {
    key: "founder-calculators", label: "Calculator settings", group: "Founders", path: "/founders#cost", description: "Every slider in the Founder hub calculators: question, help text, starting value and range.",
    sections: CALC_GROUPS.map((g) => ({
      title: g.title,
      help: `Shown at ${g.page}. “Starting value” is what visitors see first; it must sit between the lowest and highest value. Minus values are allowed where it makes sense (for example a loss).`,
      fields: g.ids.flatMap((id): Field[] => {
        const d = SLIDER_DEFAULTS[id];
        return [
          { key: `${id}_label`, label: `“${d.label}” — question`, type: "text" },
          { key: `${id}_hint`, label: "Help text under the question", type: "textarea" },
          { key: `${id}_def`, label: "Starting value", type: "number" },
          { key: `${id}_min`, label: "Lowest value", type: "number" },
          { key: `${id}_max`, label: "Highest value", type: "number" },
          { key: `${id}_step`, label: "Step", type: "number" },
        ];
      }),
    })),
    defaults: Object.fromEntries(Object.entries(SLIDER_DEFAULTS).flatMap(([id, d]) => (["label", "hint", "def", "min", "max", "step"] as const).map((k) => [`${id}_${k}`, d[k]]))),
  },
  {
    key: "list-unicorns", label: "Unicorns list", group: "Founders", path: "/insights/unicorns", description: "Companies, valuations and the ‘updated’ date on the Unicorns page.",
    sections: [{ title: "List", fields: [{ key: "updated", label: "Updated (shown on the page)", type: "text" }, { key: "items", label: "Companies", type: "list", itemLabel: "Company", fields: UNI_FIELDS }] }],
    defaults: { updated: "", items: BASE_UNI as unknown as Values[] },
  },
  {
    key: "list-latam", label: "Rich list — Latin America", group: "Founders", path: "/insights/rich-lists/latin-america", description: "The richest people in each Latin American country.",
    sections: [{ title: "Updated", fields: [{ key: "updated", label: "Updated (shown on the page)", type: "text" }] }, ...Object.keys(BASE_LATAM).map((c) => ({ title: c, fields: [{ key: latamKey(c), label: `${c} — people`, type: "list" as const, itemLabel: "Person", fields: FORTUNE_FIELDS }] }))],
    defaults: { updated: "", ...Object.fromEntries(Object.entries(BASE_LATAM).map(([c, l]) => [latamKey(c), l as unknown as Values[]])) },
  },
  ...BASE.map((x): PageDef => ({ key: countryKey(x.name), label: x.name, group: "Founders", path: `/founders/move/${slugify(x.name)}`, description: `${x.route}${x.alts.length ? ` + ${x.alts.length} other route${x.alts.length > 1 ? "s" : ""}` : ""}`, sections: COUNTRY_SECTIONS, defaults: countryToValues(x) })),
];

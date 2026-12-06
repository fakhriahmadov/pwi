/**
 * Every slider in the Founder hub calculators: label, help text, starting value and range.
 * Editable in Admin → Founder hub → Calculator settings (content block "founder-calculators").
 */
export type SliderCfg = { label: string; hint: string; def: number; min: number; max: number; step: number };

export const CALC_GROUPS: { title: string; page: string; ids: string[] }[] = [
  { title: "Set up your company (Founder hub)", page: "/founders#cost", ids: ["ccPeople", "ccTeam", "ccProfit"] },
  { title: "Plan your raise (Founder hub)", page: "/founders#raise", ids: ["rzBurn", "rzMonths", "rzPre", "rzOwn", "rzPool"] },
  { title: "Find your route (Move & build)", page: "/founders/move#finder", ids: ["fBudget"] },
  { title: "What the move costs (Move & build)", page: "/founders/move#cost", ids: ["mvPeople", "mvLive", "mvRunway"] },
  { title: "What you keep (Move & build)", page: "/founders/move#tax", ids: ["txProfit", "txPayout"] },
];

export const SLIDER_DEFAULTS: Record<string, SliderCfg> = {
  ccPeople: { label: "Residence permits needed", hint: "1 for you if you come from outside the EU; add family members. 0 if you hold an EU passport and pick an EU country.", def: 1, min: 0, max: 6, step: 1 },
  ccTeam: { label: "People on payroll", hint: "Employees paid through the company. 0 if it is just you for now.", def: 0, min: 0, max: 30, step: 1 },
  ccProfit: { label: "Expected profit per year", hint: "Can be minus: a loss in the early years is normal. There is no company tax on a loss.", def: 0, min: -500000, max: 2000000, step: 25000 },
  rzBurn: { label: "How much does the company spend each month?", hint: "Salaries, rent, marketing — everything the company pays out in a month.", def: 80000, min: 10000, max: 400000, step: 10000 },
  rzMonths: { label: "How many months should the money last?", hint: "Most founders raise enough for 18 to 24 months, so there is time to grow before raising again.", def: 18, min: 6, max: 36, step: 1 },
  rzPre: { label: "What is the company worth today?", hint: "The value you agree with investors before their money comes in (the “pre-money valuation”).", def: 8000000, min: 1000000, max: 60000000, step: 500000 },
  rzOwn: { label: "How much do the founders own today?", hint: "100% if no one else has invested yet. Less if earlier investors or partners hold shares.", def: 100, min: 20, max: 100, step: 5 },
  rzPool: { label: "Shares set aside for future staff", hint: "Investors usually ask for 10 to 15% of the company to be kept for employee share options.", def: 10, min: 0, max: 20, step: 1 },
  fBudget: { label: "Money you can invest", hint: "", def: 100000, min: 0, max: 2000000, step: 25000 },
  mvPeople: { label: "How many people are moving?", hint: "You, plus a partner or children. Each person needs a residence permit.", def: 1, min: 1, max: 6, step: 1 },
  mvLive: { label: "Your household’s living costs", hint: "Rent, food, schools and transport for everyone moving.", def: 4000, min: 1500, max: 15000, step: 500 },
  mvRunway: { label: "Months before you take a salary", hint: "How long you will live on savings while the company gets going. We add your living costs for these months.", def: 9, min: 3, max: 24, step: 1 },
  txProfit: { label: "Company profit per year", hint: "", def: 300000, min: 50000, max: 2000000, step: 50000 },
  txPayout: { label: "Share paid out to you", hint: "", def: 50, min: 0, max: 100, step: 10 },
};

export type CalcSettings = Record<string, SliderCfg>;

/** Merge saved admin values (flat keys like ccPeople_def) over the defaults, keeping every value sane. */
export function calcFrom(v: Record<string, unknown> | undefined | null): CalcSettings {
  const out: CalcSettings = {};
  for (const [id, d] of Object.entries(SLIDER_DEFAULTS)) {
    const n = (k: keyof SliderCfg) => { const x = v?.[`${id}_${k}`]; return typeof x === "number" && isFinite(x) ? x : (d[k] as number); };
    const t = (k: "label" | "hint") => { const x = v?.[`${id}_${k}`]; return typeof x === "string" && x.trim() ? x : d[k]; };
    let min = n("min"), max = n("max"); if (max <= min) { min = d.min; max = d.max; }
    const step = n("step") > 0 ? n("step") : d.step;
    out[id] = { label: t("label"), hint: t("hint"), min, max, step, def: Math.min(max, Math.max(min, n("def"))) };
  }
  return out;
}

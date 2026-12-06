import { db, dbConfigured } from "./db";
import { isPreview } from "./content";
import { withDefaults, type Values } from "./fields";
import { countries as BASE, reviewed } from "@/content/founders";
import { listsUpdated } from "@/content/lists";
import { countryKey, valuesToCountry, unicornsFrom, latamFrom, FOUNDER_PAGES } from "./founder-content";
import { CRITERIA, DEFAULT_WEIGHTS, slugify } from "./founder-score";
import type { Country } from "@/content/founders";
import { calcFrom, type CalcSettings } from "./founder-calc";

/** Published (or, while an admin previews, draft) values for several blocks in one query. */
async function blocks(keys: string[]): Promise<Map<string, unknown>> {
  if (!dbConfigured()) return new Map();
  try {
    const preview = await isPreview();
    const rows = await db.contentBlock.findMany({ where: { key: { in: keys } } });
    return new Map(rows.map((r) => [r.key, preview ? r.draft ?? r.published : r.published]));
  } catch { return new Map(); }
}
const def = (key: string) => FOUNDER_PAGES.find((p) => p.key === key)!.defaults;

export type CountryWithSlug = Country & { slug: string };

/** All countries shown on the site, with admin edits applied. The slug always comes from the original name. */
export async function getCountries(opts: { includeHidden?: boolean } = {}): Promise<CountryWithSlug[]> {
  const m = await blocks(BASE.map((x) => countryKey(x.name)));
  return BASE.map((x) => {
    const k = countryKey(x.name), raw = m.get(k);
    const c = raw ? valuesToCountry(withDefaults(def(k), raw), x) : { ...x, hidden: false };
    return { ...c, slug: slugify(x.name) };
  }).filter((c) => opts.includeHidden || !c.hidden).map(({ hidden: _h, ...c }) => c as CountryWithSlug);
}

export async function getWeights(): Promise<Record<string, number>> {
  const raw = (await blocks(["founder-ranking"])).get("founder-ranking") as Values | undefined;
  return Object.fromEntries(CRITERIA.map((c) => { const v = raw?.[`w_${c.key}`]; return [c.key, typeof v === "number" && v >= 0 ? v : DEFAULT_WEIGHTS[c.key]]; }));
}

/** Calculator sliders (labels, help texts, starting values, ranges) — Admin → Founder hub → Calculator settings. */
export async function getCalcSettings(): Promise<CalcSettings> {
  return calcFrom((await blocks(["founder-calculators"])).get("founder-calculators") as Values | undefined);
}

export async function getUnicorns() {
  const raw = (await blocks(["list-unicorns"])).get("list-unicorns");
  const v = withDefaults(def("list-unicorns"), raw);
  return { items: unicornsFrom(v), updated: String(v.updated || listsUpdated) };
}

export async function getLatam() {
  const raw = (await blocks(["list-latam"])).get("list-latam");
  const v = withDefaults(def("list-latam"), raw);
  return { lists: latamFrom(v), updated: String(v.updated || listsUpdated) };
}

export { reviewed };

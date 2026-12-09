import { db } from "@/lib/db";
import research from "@/content/sponsor-prospects.json";
import { CATEGORY_IDS, GLOBAL, SPONSOR_COUNTRIES, isHubCategory } from "@/lib/sponsors";

/**
 * The researched sponsor list (content/sponsor-prospects.json): companies that could pay for a Founder hub
 * sponsorship or a country-page partner listing. Each one is added to Admin → Sponsors once, as a prospect.
 */
type Firm = { company: string; country: string; category: string; city?: string | null; website?: string | null; contactUrl?: string | null; email?: string | null; phone?: string | null; services?: string | null; why?: string | null; source?: string | null };
const key = (f: Firm) => `${f.country}|${f.company}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9|]+/g, "-");
const http = (u?: string | null) => (u && /^https?:\/\//i.test(u) ? u.slice(0, 500) : null);

export const researchedFirms = (research.firms as Firm[]).filter((f) => f.company && SPONSOR_COUNTRIES.includes(f.country) && CATEGORY_IDS.includes(f.category));
export const researchReviewed = research.reviewed;

const REMOVED = "sponsors-removed";
/** Researched companies the team deleted: an import never adds them back. */
async function removedKeys() {
  const b = await db.contentBlock.findUnique({ where: { key: REMOVED } }).catch(() => null);
  return new Set(Array.isArray(b?.published) ? (b!.published as string[]) : []);
}
export async function rememberRemoved(seedKey: string, by: string) {
  const s = await removedKeys();
  s.add(seedKey);
  const list = [...s];
  await db.contentBlock.upsert({ where: { key: REMOVED }, create: { key: REMOVED, published: list, updatedBy: by }, update: { published: list, updatedBy: by } });
}

/** Adds the researched companies that are not in the list yet; returns how many were added. */
export async function importResearch() {
  const gone = await removedKeys();
  const r = await db.sponsor.createMany({
    skipDuplicates: true,
    data: researchedFirms.filter((f) => !gone.has(key(f))).map((f) => ({
      seedKey: key(f), company: f.company.slice(0, 160), country: f.country, category: f.category,
      placement: f.country === GLOBAL || isHubCategory(f.category) ? "hub" : "country",
      city: f.city?.slice(0, 80) || null, website: http(f.website), contactUrl: http(f.contactUrl),
      email: f.email?.slice(0, 160) || null, phone: f.phone?.slice(0, 60) || null,
      services: f.services?.slice(0, 300) || null, why: f.why?.slice(0, 600) || null,
      source: f.source ? `Research, ${research.reviewed}: ${f.source}`.slice(0, 500) : `Research, ${research.reviewed}`,
    })),
  });
  return r.count;
}

/** How many researched companies are not in the list yet. */
export async function researchMissing() {
  if (!researchedFirms.length) return 0;
  const [have, gone] = await Promise.all([db.sponsor.findMany({ where: { seedKey: { not: null } }, select: { seedKey: true } }), removedKeys()]);
  const s = new Set(have.map((h) => h.seedKey));
  return researchedFirms.filter((f) => !s.has(key(f)) && !gone.has(key(f))).length;
}

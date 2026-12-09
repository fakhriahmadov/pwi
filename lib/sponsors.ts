import { countries } from "@/content/founders";

/**
 * Sponsors CRM (Admin → Sponsors): the companies we could sell a Founder hub sponsorship or a country-page
 * partner listing to, and where each conversation stands.
 */
export const STAGES = [
  { id: "prospect", label: "Prospect", hint: "Found, not contacted yet" },
  { id: "contacted", label: "Contacted", hint: "First message sent" },
  { id: "talking", label: "In talks", hint: "They replied; call or meeting" },
  { id: "proposal", label: "Proposal", hint: "Offer sent, waiting for a decision" },
  { id: "won", label: "Won", hint: "Signed and paying" },
  { id: "lost", label: "Lost", hint: "Not interested or not a fit" },
] as const;
export type StageId = (typeof STAGES)[number]["id"];
export const STAGE_IDS = STAGES.map((s) => s.id) as string[];
export const stageLabel = (id: string) => STAGES.find((s) => s.id === id)?.label ?? id;

/** Country-page partner slots: three per country. */
export const COUNTRY_CATEGORIES = [
  { id: "incorporation", label: "Incorporation", long: "Company formation" },
  { id: "accounting", label: "Accounting", long: "Accounting & tax" },
  { id: "immigration", label: "Immigration", long: "Migration lawyers" },
  { id: "agency", label: "Agency", long: "Investment & startup agencies" },
  { id: "accelerator", label: "Accelerator", long: "Accelerators & startup hubs" },
] as const;
/** Site-wide Founder hub sponsors. */
export const HUB_CATEGORIES = [
  { id: "banking", label: "Banking", long: "Business banking" },
  { id: "formation", label: "Formation platform", long: "Multi-country formation" },
  { id: "payroll", label: "Payroll & EOR", long: "Payroll & employer of record" },
  { id: "relocation", label: "Relocation", long: "Global immigration & relocation" },
  { id: "insurance", label: "Insurance", long: "Health, business & private client insurance" },
  { id: "investors", label: "Accelerators & investors", long: "Accelerators, growth & private equity" },
  { id: "other", label: "Other", long: "Other" },
] as const;
/** Site-wide sponsors for founders of established and larger companies (owners, exits, family wealth). */
export const OWNER_CATEGORIES = [
  { id: "privatebank", label: "Private bank", long: "Private banking & wealth management" },
  { id: "advisory", label: "M&A advisory", long: "M&A, exits & corporate finance" },
  { id: "legaltax", label: "Law & tax", long: "International law & tax firms" },
  { id: "trust", label: "Family office", long: "Family office, trust & fiduciary" },
  { id: "residency", label: "Residence by investment", long: "Residence & citizenship by investment" },
  { id: "education", label: "Executive education", long: "Business schools & executive education" },
  { id: "networks", label: "CEO networks", long: "Founder & CEO networks" },
  { id: "realestate", label: "Prime property", long: "Prime property & relocation" },
  { id: "lifestyle", label: "Lifestyle", long: "Private aviation, yachts & concierge" },
] as const;
export const CATEGORIES = [...COUNTRY_CATEGORIES, ...HUB_CATEGORIES, ...OWNER_CATEGORIES];
export const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as string[];
export const categoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
export const isHubCategory = (id: string) => HUB_CATEGORIES.some((c) => c.id === id) || OWNER_CATEGORIES.some((c) => c.id === id);

export const GLOBAL = "Global";
export const SPONSOR_COUNTRIES = [GLOBAL, ...countries.map((c) => c.name)];

export const PRIORITIES = [{ id: 1, label: "High" }, { id: 2, label: "Normal" }, { id: 3, label: "Low" }] as const;
export const NOTE_KINDS = [
  { id: "note", label: "Note" }, { id: "email", label: "Email" }, { id: "call", label: "Call" }, { id: "meeting", label: "Meeting" },
] as const;

export const eur = (n?: number | null) => (n ? `€${n.toLocaleString("en-GB")}` : "—");
export const host = (u?: string | null) => { try { return u ? new URL(u).hostname.replace(/^www\./, "") : ""; } catch { return u ?? ""; } };
/** A web address the admin can open: only http(s) links are shown as links. */
export const safeUrl = (u?: string | null) => (u && /^https?:\/\//i.test(u) ? u : null);

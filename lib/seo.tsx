import { site } from "@/content/site";

/** Structured data (schema.org JSON-LD) that search engines and AI answer engines read to understand and cite the site. */
export const abs = (p: string) => `${site.url.replace(/\/$/, "")}${p.startsWith("/") ? p : `/${p}`}`;

export const orgId = abs("/#organization");
export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "ResearchOrganization",
  "@id": orgId,
  name: site.name,
  url: abs("/"),
  logo: abs("/icon.png"),
  email: site.email,
  description: site.tagline,
  knowsAbout: ["private wealth", "billionaires", "family business", "succession", "family offices", "unicorns", "wealth indexes", "intergenerational wealth transfer"],
  sameAs: [site.linkedin, site.instagram, site.x, site.youtube, site.facebook].filter(Boolean),
});
export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: site.name,
  url: abs("/"),
  inLanguage: "en-GB",
  publisher: { "@id": orgId },
});
export const breadcrumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

/** Renders one or more JSON-LD objects. `<` is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** "2027-06-11" + "09:00" + "Europe/Madrid" → "2027-06-11T09:00:00+02:00" (Google wants the event's own offset). */
export function isoInZone(date: string, time: string | undefined, tz: string | undefined) {
  time = time?.trim();
  if (!time || !/^\d{1,2}:\d{2}$/.test(time)) return date;
  const [h, m] = time.split(":").map(Number);
  const guess = new Date(`${date}T${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}:00Z`);
  try {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz || "UTC", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(guess).map((p) => [p.type, p.value]));
    const asLocal = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
    const off = Math.round((asLocal - guess.getTime()) / 60000); // minutes ahead of UTC
    const sign = off >= 0 ? "+" : "-", a = Math.abs(off);
    return `${date}T${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}:00${sign}${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`;
  } catch { return `${date}T${time}`; }
}
const TZ_COUNTRY: Record<string, string> = { "Europe/Madrid": "ES", "Europe/Vienna": "AT", "Asia/Dubai": "AE", "Europe/London": "GB", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Zurich": "CH", "Europe/Rome": "IT", "Europe/Lisbon": "PT", "Europe/Athens": "GR" };
export const countryOf = (tz?: string) => (tz && TZ_COUNTRY[tz]) || undefined;
/** Only images we host can be relied on by search engines (Wix links may disappear). */
/** Page title for search results: long titles go out without " · Private Wealth Institute", so Google doesn't cut them off. */
export const seoTitle = (t: string) => (t.length + " · Private Wealth Institute".length > 62 ? { absolute: t } : t);
/** Search-result description: at most ~155 characters, cut at a word with "…" (the article keeps its full summary). */
export const seoDesc = (s: string, max = 155) => {
  const t = (s || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "") + "…";
};
export const ownImage = (...urls: (string | undefined)[]) => { const u = urls.find((x) => x && !/wixstatic/.test(x)); return u ? abs(u) : undefined; };

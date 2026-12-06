import type { MetadataRoute } from "next";
import { getArticles, getTopics, topicSlug } from "@/lib/articles";
import { allEvents } from "@/lib/events";
import { site } from "@/content/site";
import { getPublishedIndexes } from "@/lib/research";
import { allNews } from "@/lib/news";
import { getCountries } from "@/lib/founder-data";

// Rebuilt at least hourly, so new news stories and events reach search engines without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const topics = await getTopics();
  const u = (p: string) => `${site.url}${p}`;
  return [
    ...["/", "/about", "/insights", "/insights/articles", "/insights/unicorns", "/insights/rich-lists/latin-america", "/founders", "/founders/move", "/news", "/events", "/contact", "/legal/imprint", "/legal/privacy", "/legal/cookies", "/legal/terms"].map((p) => ({ url: u(p), changeFrequency: (p === "/" || p === "/news" ? "daily" : "weekly") as "daily" | "weekly" })),
    ...(await getCountries()).map((c) => ({ url: u(`/founders/move/${c.slug}`), changeFrequency: "monthly" as const })),
    ...(await allNews()).map((n) => ({ url: u(`/news/${n.slug}`), lastModified: n.eventDate, changeFrequency: "monthly" as const })),
    ...articles.map((a) => ({ url: u(`/insights/${a.slug}`), lastModified: a.date, ...(a.image ? { images: [u(a.image)] } : {}) })),
    ...topics.map((t) => ({ url: u(`/insights/topic/${topicSlug(t)}`) })),
    ...(await getPublishedIndexes()).map((i) => ({ url: u(`/indexes/${i.slug}`) })),
    ...(await allEvents()).map((e) => { const img = [e.cardPhoto, e.photo].find((x) => x && !/wixstatic/.test(x)); return { url: u(`/events/${e.slug}`), changeFrequency: "weekly" as const, priority: e.date >= new Date().toISOString().slice(0, 10) ? 0.9 : 0.5, ...(img ? { images: [u(img)] } : {}) }; }),
  ];
}

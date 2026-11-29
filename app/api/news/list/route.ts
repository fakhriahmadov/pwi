import { NextResponse } from "next/server";
import { REGIONS, regionLabel, allNews } from "@/lib/news";
import { NEWS_PAGE } from "@/lib/news-day";

/** The next page of stories for "Show more" on All news. Cached by the CDN for 5 minutes. */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const region = REGIONS.some((r) => r.key === sp.get("region")) ? sp.get("region")! : undefined;
  const skip = Math.max(0, Math.min(5000, Number(sp.get("skip")) || 0));
  const rows = await allNews(region, skip, NEWS_PAGE + 1);
  const items = rows.slice(0, NEWS_PAGE).map((n) => ({ id: n.id, slug: n.slug, topic: n.topic, title: n.title, takeaway: n.takeaway, figure: n.figure, sourceCount: n.sources.length, eventDate: n.eventDate.toISOString(), reads: n.reads, where: region ? "" : regionLabel(n.region) }));
  return NextResponse.json({ items, more: rows.length > NEWS_PAGE }, { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
}

import Link from "next/link";
import { REGIONS, regionLabel, allNews } from "@/lib/news";
import { NewsRow } from "@/components/NewsRow";
import { newsDay, NEWS_PAGE } from "@/lib/news-day";
import { MoreNews } from "./MoreNews";

/** All published stories (or one region's), grouped by day. */
export async function NewsIndex({ region }: { region?: string }) {
  // The first 60 stories are in the page; "Show more" loads the rest 60 at a time.
  const rows = await allNews(region, 0, NEWS_PAGE + 1);
  const items = rows.slice(0, NEWS_PAGE);
  const days = new Map<string, typeof items>();
  for (const n of items) { const d = newsDay(n.eventDate); days.set(d, [...(days.get(d) ?? []), n]); }
  return (
    <>
      <section className="dark">
        <div className="wrap stack news-hero" style={{ ["--g" as string]: "20px" }}>
          <span className="label">Daily brief</span>
          <h1 className="display-l" style={{ fontSize: "clamp(36px,7vw,80px)" }}>Today in private wealth<span className="dot">.</span></h1>
          <p className="lead" style={{ maxWidth: "60ch" }}>Short stories compiled each morning by the institute from several sources — with a line on why each one matters to owners and families.</p>
        </div>
      </section>
      <section className="news-band" style={{ borderBottom: 0 }}>
        <div className="wrap stack news-index" style={{ ["--g" as string]: "28px" }}>
          <nav className="news-tabs" aria-label="Region">
            <Link href="/news" aria-current={!region ? "page" : undefined}>All regions</Link>
            {REGIONS.map((r) => <Link key={r.key} href={`/news?region=${r.key}`} aria-current={region === r.key ? "page" : undefined}>{r.label}</Link>)}
          </nav>
          {!items.length && <p className="news-empty">No news here yet.</p>}
          {[...days].map(([day, list]) => (
            <div key={day} className="stack" style={{ ["--g" as string]: "0px" }}>
              <h2 className="news-day">{day}</h2>
              <ol className="news-list">
                {list.map((n) => <NewsRow key={n.id} n={{ ...n, sourceCount: n.sources.length, eventDate: n.eventDate.toISOString() }} when={region ? "" : regionLabel(n.region)} whenIcon="pin" />)}
              </ol>
            </div>
          ))}
          {rows.length > NEWS_PAGE && <MoreNews region={region} lastDay={[...days.keys()].pop() ?? ""} />}
        </div>
      </section>
    </>
  );
}

"use client";
import { useState } from "react";
import { NewsRow, type Card } from "@/components/NewsRow";
import { newsDay, NEWS_PAGE } from "@/lib/news-day";

type Item = Card & { where: string };

/** "Show more" on All news: loads the next stories and carries on the day-by-day list. */
export function MoreNews({ region, lastDay }: { region?: string; lastDay: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [more, setMore] = useState(true);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function load() {
    setBusy(true); setFailed(false);
    try {
      const r = await fetch(`/api/news/list?skip=${NEWS_PAGE + items.length}${region ? `&region=${region}` : ""}`);
      if (!r.ok) throw new Error();
      const j = (await r.json()) as { items: Item[]; more: boolean };
      setItems((x) => [...x, ...j.items.filter((n) => !x.some((o) => o.id === n.id))]);
      setMore(j.more);
    } catch { setFailed(true); }
    setBusy(false);
  }
  const days = new Map<string, Item[]>();
  for (const n of items) { const d = newsDay(n.eventDate); days.set(d, [...(days.get(d) ?? []), n]); }
  return (
    <>
      {[...days].map(([day, list]) => (
        <div key={day} className="stack" style={{ ["--g" as string]: "0px" }}>
          {day !== lastDay && <h2 className="news-day">{day}</h2>}
          <ol className="news-list">
            {list.map((n) => <NewsRow key={n.id} n={n} when={n.where} whenIcon="pin" />)}
          </ol>
        </div>
      ))}
      {more && (
        <div className="news-more">
          <button type="button" className="news-all" onClick={load} disabled={busy} aria-busy={busy}>{busy ? "Loading…" : "Show more"}</button>
          {failed && <span className="muted" role="alert">Couldn’t load more stories. Please try again.</span>}
        </div>
      )}
    </>
  );
}

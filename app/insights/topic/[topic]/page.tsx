import { notFound } from "next/navigation";
import { shareMeta } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import { getArticles, getTopics, topicSlug } from "@/lib/articles";
import { ArticleCard } from "@/components/Cards";
import { JsonLd, abs, breadcrumbLd, seoDesc, seoTitle } from "@/lib/seo";

type P = { params: Promise<{ topic: string }> };
export async function generateStaticParams() { return (await getTopics()).map((t) => ({ topic: topicSlug(t) })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const slug = (await params).topic;
  const t = (await getTopics()).find((x) => topicSlug(x) === slug);
  if (!t) return {};
  const list = (await getArticles()).filter((a) => a.topic === t);
  return { title: seoTitle(`${t} — research and commentary`), description: seoDesc(`${t}: ${list.length} ${list.length === 1 ? "article" : "articles"} from the Private Wealth Institute — ${list.map((a) => a.title).join("; ")}.`), alternates: { canonical: `/insights/topic/${slug}` }, ...shareMeta({ title: `${t} — research and commentary`, cardTitle: t, kicker: `Insights · ${list.length} ${list.length === 1 ? "article" : "articles"}`, path: `/insights/topic/${slug}` }) };
}

export default async function TopicPage({ params }: P) {
  const slug = (await params).topic;
  const topic = (await getTopics()).find((t) => topicSlug(t) === slug);
  if (!topic) notFound();
  const list = (await getArticles()).filter((a) => a.topic === topic);
  return (
    <>
      <section className="dark"><div className="wrap stack" style={{ ["--g" as string]: "16px" }}>
        <Link href="/insights" className="kicker" style={{ textDecoration: "none" }}>← All insights</Link>
        <h1 className="display-l">{topic}<span className="dot">.</span></h1>
        <p className="muted" style={{ maxWidth: "70ch" }}>{list.length} {list.length === 1 ? "article" : "articles"} on {topic.toLowerCase()} from the Private Wealth Institute. {list.slice(0, 3).map((a) => `${a.title}: ${a.excerpt}`).join(" ")}</p>
      </div></section>
      <JsonLd data={[breadcrumbLd([["Insights", "/insights"], [topic, `/insights/topic/${slug}`]]), { "@context": "https://schema.org", "@type": "CollectionPage", name: `${topic} — research and commentary`, url: abs(`/insights/topic/${slug}`), mainEntity: { "@type": "ItemList", itemListElement: list.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/insights/${a.slug}`), name: a.title })) } }]} />
      <h2 className="sr-only">Articles on {topic}</h2>
      <section><div className="wrap grid al" style={{ ["--g" as string]: "40px 24px", ["--rows" as string]: "3" }}>{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div></section>
    </>
  );
}

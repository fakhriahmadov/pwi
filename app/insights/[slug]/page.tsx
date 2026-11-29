import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd, abs, breadcrumbLd, orgId, seoTitle, seoDesc } from "@/lib/seo";
import { getArticle, getArticles, findByLegacySlug, topicSlug } from "@/lib/articles";
import { longDate } from "@/lib/format";
import { optimized, srcSet } from "@/lib/image-specs";
import { ShareButtons } from "./ShareButtons";
import { site } from "@/content/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  const img = a.image ? [{ url: a.image, width: 1800, height: 772, alt: a.title }] : undefined;
  const description = seoDesc(a.excerpt);
  return { title: seoTitle(a.title), description, alternates: { canonical: `/insights/${a.slug}` }, openGraph: { type: "article", title: a.title, description, url: `/insights/${a.slug}`, publishedTime: a.date, authors: [a.author], section: a.topic, tags: [a.topic, "private wealth"], ...(img ? { images: img } : {}) }, twitter: { card: "summary_large_image", title: a.title, description, ...(img ? { images: [a.image!] } : {}) } };
}

export default async function ArticlePage({ params }: P) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) {
    const legacy = await findByLegacySlug(slug);
    if (legacy) permanentRedirect(`/insights/${legacy.slug}`);
    notFound();
  }
  const related = (await getArticles()).filter((x) => x.slug !== a.slug).sort((x, y) => (x.topic === a.topic ? 0 : 1) - (y.topic === a.topic ? 0 : 1)).slice(0, 3);
  const url = `${site.url}/insights/${a.slug}`;
  const jsonLd = [{ "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`, mainEntityOfPage: url, url, headline: a.title, description: a.excerpt || undefined, datePublished: a.date, articleSection: a.topic, inLanguage: "en-GB", isAccessibleForFree: true, image: a.image ? [abs(a.image)] : abs("/icon.png"), wordCount: a.html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length, keywords: [a.topic, "private wealth", "billionaires"].join(", "), about: { "@type": "Thing", name: a.topic }, author: a.author === site.name ? { "@id": orgId } : { "@type": "Person", name: a.author, worksFor: { "@id": orgId } }, publisher: { "@id": orgId } }, breadcrumbLd([["Home", "/"], ["Insights", "/insights"], [a.topic, `/insights/topic/${topicSlug(a.topic)}`], [a.title, `/insights/${a.slug}`]])];
  return (
    <>
      <article>
        <JsonLd data={jsonLd} />
        <header className="wrap stack" style={{ ["--g" as string]: "24px", paddingBottom: 40 }}>
          <nav aria-label="Breadcrumb" className="muted" style={{ fontSize: 13 }}>
            <Link href="/">Home</Link> / <Link href="/insights">Insights</Link> / <Link href={`/insights/topic/${topicSlug(a.topic)}`}>{a.topic}</Link>
          </nav>
          <div className="meta"><span className="topic">{a.topic}</span><span>{longDate(a.date)}</span>{a.read && <span>{a.read} read</span>}</div>
          <h1 style={{ fontSize: "clamp(30px,8vw,88px)", lineHeight: .98, letterSpacing: "-.045em", maxWidth: "18ch" }}>{a.title}<span className="dot">.</span></h1>
          <div className="row" style={{ alignItems: "center", ["--g" as string]: "14px" }}>
            <span style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--sand-2)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14 }} aria-hidden="true">{a.author.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
            <span className="stack" style={{ ["--g" as string]: "0", lineHeight: 1.3 }}><b style={{ fontWeight: 500 }}>{a.author}</b><span className="muted" style={{ fontSize: 13 }}>{site.name}</span></span>
          </div>
        </header>
        <div style={{ maxWidth: "var(--content-max)", margin: "0 auto", padding: "0 var(--gutter)" }}>
          {a.image ? <img src={optimized(a.image, 1920)} srcSet={srcSet(a.image, [828, 1200, 1920])} sizes="100vw" alt={a.title} width={1800} height={772} fetchPriority="high" style={{ aspectRatio: "21/9", objectFit: "cover", width: "100%", height: "auto" }} /> : <div className="ph ph-wide">{a.topic}<span className="dot">.</span></div>}
        </div>
        <div className="wrap row" style={{ ["--g" as string]: "48px 80px", alignItems: "flex-start", paddingTop: "clamp(30px,7vw,72px)" }}>
          <aside aria-label="Share" className="stack art-aside" style={{ flex: "0 1 min(200px, 100%)", ["--g" as string]: "16px" }}>
            <span className="label" style={{ color: "var(--ink-muted)" }}>Share</span>
            <ShareButtons url={url} title={a.title} />
            <span className="label" style={{ color: "var(--ink-muted)", marginTop: 16 }}>Topic</span>
            <div className="row"><Link className="tag" style={{ textDecoration: "none" }} href={`/insights/topic/${topicSlug(a.topic)}`}>{a.topic}</Link></div>
          </aside>
          <div className="stack min0" style={{ flex: "1 1 min(560px, 100%)", ["--g" as string]: "32px" }}>
            <div className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
            <div className="row" style={{ ["--g" as string]: "14px", alignItems: "center", borderTop: "1px solid var(--line)", paddingTop: 24 }}>
              <span aria-hidden="true" style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--sand-2)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 15 }}>{a.author.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
              <span className="stack" style={{ ["--g" as string]: "0", lineHeight: 1.35 }}><b style={{ fontWeight: 500 }}>{a.author}</b><span className="muted" style={{ fontSize: 13 }}>{site.name}</span></span>
            </div>
          </div>
        </div>
      </article>
      <section className="paper">
        <div className="wrap tight stack" style={{ ["--g" as string]: "28px" }}>
          <h2 style={{ fontSize: "clamp(30px,3.4vw,44px)", letterSpacing: "-.03em" }}>Keep reading</h2>
          <div className="grid" style={{ ["--min" as string]: "260px", ["--g" as string]: "24px" }}>
            {related.map((r) => (
              <Link key={r.slug} href={`/insights/${r.slug}`} className="stack" style={{ background: "var(--paper)", padding: 28, minHeight: 220, textDecoration: "none", ["--g" as string]: "12px" }}>
                <span className="kicker">{r.topic} · {r.date.slice(0, 4)}</span>
                <span className="h3" style={{ fontSize: 22 }}>{r.title}</span>
                <span style={{ marginTop: "auto", fontSize: 13, fontWeight: 600 }}>Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sand">
        <div className="wrap tight row between" style={{ alignItems: "center", ["--g" as string]: "16px 32px" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "clamp(28px,7vw,64px)", lineHeight: .95, letterSpacing: "-.04em" }}>The next insight<span className="dot">.</span></h2>
          <Link className="btn btn-dark" href="/insights#newsletter">Subscribe →</Link>
        </div>
      </section>
    </>
  );
}

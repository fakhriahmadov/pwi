import { getContent } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { renderMarkdown } from "@/lib/markdown";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

const PAGES = ["imprint", "privacy", "cookies", "terms"];
const read = async (p: string) => {
  if (!PAGES.includes(p)) return null;
  const c = await getContent(`legal-${p}`);
  return { title: String(c.title), html: renderMarkdown(String(c.body ?? "")) };
};
type P = { params: Promise<{ page: string }> };
export function generateStaticParams() { return PAGES.map((page) => ({ page })); }
const DESC: Record<string, string> = {
  imprint: "Legal notice of the Private Wealth Institute: who publishes this website, how to reach us and who is responsible for its content.",
  privacy: "How the Private Wealth Institute collects, uses and protects personal data — registrations, newsletter, enquiries and your rights under the GDPR.",
  cookies: "Which cookies the Private Wealth Institute website uses, what each one does, and how to change your cookie settings.",
  terms: "Terms of use for the Private Wealth Institute website, research, newsletter and Future. Summit registrations.",
};
export async function generateMetadata({ params }: P): Promise<Metadata> { const p = (await params).page, d = await read(p); return d ? { title: d.title, description: DESC[p], alternates: { canonical: `/legal/${p}` }, ...shareMeta({ title: d.title, kicker: "Legal", path: `/legal/${p}` }) } : {}; }

export default async function Legal({ params }: P) {
  const d = await read((await params).page);
  if (!d) notFound();
  return (
    <section><div className="wrap stack" style={{ ["--g" as string]: "32px" }}>
      <h1 className="display-l">{d.title}<span className="dot">.</span></h1>
      <div className="prose" dangerouslySetInnerHTML={{ __html: d.html }} />
    </div></section>
  );
}

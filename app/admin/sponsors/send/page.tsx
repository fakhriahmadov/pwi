import Link from "next/link";
import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import { db, dbConfigured } from "@/lib/db";
import { currentUser } from "@/lib/accounts";
import { countries } from "@/content/founders";
import { AdminNav } from "../../AdminNav";
import { CATEGORIES, STAGES, GLOBAL, categoryLabel, stageLabel } from "@/lib/sponsors";
import { emailKit, kb, MAX_BATCH, greetName, plainCompany } from "@/lib/sponsor-email";
import { ComposeEmail } from "../ComposeEmail";

export const metadata: Metadata = { title: "Admin — Email sponsors", robots: { index: false } };
export const dynamic = "force-dynamic";
export const maxDuration = 120;

type SP = Promise<{ country?: string; category?: string; stage?: string; q?: string; msg?: string }>;

export default async function SendToSponsors({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (!dbConfigured()) return <section className="admin"><div className="wrap"><p className="notice err">Set DATABASE_URL to use the admin area.</p></div></section>;
  const country = sp.country && (sp.country === GLOBAL || countries.some((c) => c.name === sp.country)) ? sp.country : undefined;
  const category = CATEGORIES.some((c) => c.id === sp.category) ? sp.category : undefined;
  const stage = STAGES.some((s) => s.id === sp.stage) ? sp.stage! : "prospect";
  const q = (sp.q ?? "").trim().slice(0, 80);
  const where: Prisma.SponsorWhereInput = {
    ...(country ? { country } : {}), ...(category ? { category } : {}), stage,
    ...(q ? { OR: [{ company: { contains: q, mode: "insensitive" } }, { city: { contains: q, mode: "insensitive" } }, { services: { contains: q, mode: "insensitive" } }] } : {}),
  };
  const [rows, kit] = await Promise.all([
    db.sponsor.findMany({ where, orderBy: [{ priority: "asc" }, { country: "asc" }, { company: "asc" }], take: 300, select: { id: true, company: true, country: true, category: true, email: true, contactName: true } }),
    emailKit(),
  ]);
  const me = await currentUser();
  const reachable = rows.filter((r) => r.email);
  const here = `/admin/sponsors/send?${new URLSearchParams(Object.entries({ country, category, stage, q: q || undefined }).filter(([, v]) => v) as [string, string][])}`;
  const countryOpts = [GLOBAL, ...countries.map((c) => c.name).sort()];
  const first = reachable[0];

  return (
    <section className="admin">
      <div className="wrap stack" style={{ ["--g" as string]: "22px" }}>
        <div className="adm-head">
          <div className="stack" style={{ ["--g" as string]: "6px" }}>
            <Link href="/admin/sponsors" className="adm-back">← Sponsors</Link>
            <h1 className="h2">Email sponsors<span className="dot">.</span></h1>
            <p className="muted" style={{ margin: 0, maxWidth: 660 }}>Each sponsor gets their own email with their company name filled in — nobody sees the others. Up to {MAX_BATCH} at a time. Sent emails are logged in each sponsor&apos;s history and prospects move to Contacted.</p>
          </div>
          <Link href="/admin/sponsors/email" className="btn btn-ghost">Email kit</Link>
        </div>
        <AdminNav current="sponsors" />
        {sp.msg && <p className="notice okay" role="status">{sp.msg}</p>}

        <form className="adm-filters" action="/admin/sponsors/send">
          <select name="country" defaultValue={country ?? ""} className="input adm-sel" aria-label="Country"><option value="">All countries</option>{countryOpts.map((c) => <option key={c} value={c}>{c === GLOBAL ? "Global (Founder hub)" : c}</option>)}</select>
          <select name="category" defaultValue={category ?? ""} className="input adm-sel" aria-label="Category"><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</select>
          <select name="stage" defaultValue={stage} className="input adm-sel" aria-label="Stage">{STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
          <input name="q" defaultValue={q} className="input adm-search" placeholder="Search…" aria-label="Search" />
          <button className="btn btn-dark">Show</button>
        </form>

        <div className="sp-detail">
          <div className="adm-panel stack" style={{ ["--g" as string]: "10px" }}>
            <span className="adm-panel-t">Recipients · {reachable.length} with an email address{rows.length > reachable.length ? `, ${rows.length - reachable.length} without` : ""}</span>
            {rows.length === 0 && <p className="muted" style={{ margin: 0 }}>No sponsors match. Change the filters above.</p>}
            {reachable.length > MAX_BATCH && <p className="muted sp-hint" style={{ margin: 0 }}>The first {MAX_BATCH} are ticked. Send them, and the rest stay here for the next batch.</p>}
            <ul className="sp-recips">
              {rows.map((r) => (
                <li key={r.id} className={r.email ? "" : "off"}>
                  <label className="sp-radio">
                    <input type="checkbox" name="ids" value={r.id} form="compose" disabled={!r.email} defaultChecked={!!r.email && reachable.indexOf(r) < MAX_BATCH} />
                    <span><b>{r.company}</b><span className="sp-sub">{categoryLabel(r.category)} · {r.country}{r.email ? ` · ${r.email}` : " · no email address"}</span></span>
                  </label>
                  {!r.email && <Link href={`/admin/sponsors/${r.id}`} className="sp-hint">Add email</Link>}
                </li>
              ))}
            </ul>
            <span className="muted sp-hint">Showing {stageLabel(stage).toLowerCase()} sponsors{rows.length >= 300 ? " (first 300)" : ""}.</span>
          </div>
          <div className="adm-panel stack" style={{ ["--g" as string]: "12px" }}>
            <span className="adm-panel-t">Message</span>
            <ComposeEmail formId="compose" templates={kit.templates} files={kit.files.map((f) => ({ id: f.id, name: f.name, size: kb(f.size) }))} back={here}
              category={category ?? (first ? rows.find((r) => r.email)?.category : undefined)} preview={first ? { sender: me?.name || "", company: plainCompany(first.company), name: greetName(first), country: first.country === GLOBAL ? "Europe and beyond" : first.country } : undefined} />
          </div>
        </div>
      </div>
    </section>
  );
}

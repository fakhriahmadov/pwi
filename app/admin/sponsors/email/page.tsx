import Link from "next/link";
import type { Metadata } from "next";
import { dbConfigured } from "@/lib/db";
import { AdminNav } from "../../AdminNav";
import { emailKit, kb } from "@/lib/sponsor-email";
import { saveTemplate, deleteTemplate, uploadFile, deleteFile, addSuggested } from "../email-actions";
import { COUNTRY_CATEGORIES, HUB_CATEGORIES, OWNER_CATEGORIES } from "@/lib/sponsors";

export const metadata: Metadata = { title: "Admin — Sponsor email kit", robots: { index: false } };
export const dynamic = "force-dynamic";

const date = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function EmailKit({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const sp = await searchParams;
  if (!dbConfigured()) return <section className="admin"><div className="wrap"><p className="notice err">Set DATABASE_URL to use the admin area.</p></div></section>;
  const { templates, files, missing } = await emailKit();
  const groups = [["Country pages", COUNTRY_CATEGORIES], ["Startups", HUB_CATEGORIES], ["Established founders", OWNER_CATEGORIES]] as const;
  const smtpReady = Boolean((process.env.SMTP_USER && process.env.SMTP_PASS) || process.env.RESEND_API_KEY);
  const from = process.env.SMTP_USER || process.env.EMAIL_FROM || "the site's mailbox";

  const Tpl = ({ t }: { t?: { id: string; name: string; subject: string; body: string; audience: string[] } }) => (
    <form action={saveTemplate} className="adm-panel stack" style={{ ["--g" as string]: "12px" }}>
      <input type="hidden" name="id" value={t?.id ?? ""} />
      <span className="adm-panel-t">{t ? "Template" : "New template"}</span>
      <div className="field"><label htmlFor={`t-n-${t?.id ?? "new"}`}>Name</label><input id={`t-n-${t?.id ?? "new"}`} name="name" className="input" defaultValue={t?.name ?? ""} placeholder="e.g. Follow-up after no reply" required /></div>
      <div className="field"><label htmlFor={`t-s-${t?.id ?? "new"}`}>Subject</label><input id={`t-s-${t?.id ?? "new"}`} name="subject" className="input" defaultValue={t?.subject ?? ""} required /></div>
      <div className="field"><label htmlFor={`t-b-${t?.id ?? "new"}`}>Message</label><textarea id={`t-b-${t?.id ?? "new"}`} name="body" className="input" rows={t ? 12 : 6} defaultValue={t?.body ?? ""} required /></div>
      <details className="stack" style={{ ["--g" as string]: "8px" }} open={!t}>
        <summary className="sp-hint" style={{ cursor: "pointer" }}>Suggested for: {t?.audience.length ? t.audience.map((a) => [...COUNTRY_CATEGORIES, ...HUB_CATEGORIES, ...OWNER_CATEGORIES].find((c) => c.id === a)?.label ?? a).join(", ") : "any sponsor"}</summary>
        {groups.map(([g, cats]) => (
          <div key={g} className="stack" style={{ ["--g" as string]: "4px" }}>
            <span className="sp-hint muted">{g}</span>
            <div className="sp-aud">{cats.map((c) => <label key={c.id} className="sp-radio"><input type="checkbox" name="audience" value={c.id} defaultChecked={t?.audience.includes(c.id)} /> <span>{c.label}</span></label>)}</div>
          </div>
        ))}
      </details>
      <div className="row between" style={{ alignItems: "center" }}>
        <button className="btn btn-dark">{t ? "Save template" : "Add template"}</button>
        {t && templates.length > 1 && <button formAction={deleteTemplate} className="btn btn-ghost sp-danger" style={{ width: "auto" }}>Delete</button>}
      </div>
    </form>
  );

  return (
    <section className="admin">
      <div className="wrap stack" style={{ ["--g" as string]: "22px" }}>
        <div className="adm-head">
          <div className="stack" style={{ ["--g" as string]: "6px" }}>
            <Link href="/admin/sponsors" className="adm-back">← Sponsors</Link>
            <h1 className="h2">Email kit<span className="dot">.</span></h1>
            <p className="muted" style={{ margin: 0, maxWidth: 640 }}>The texts and PDFs you send to sponsors. Write {"{company}"}, {"{name}"}, {"{country}"} or {"{sender}"} (your name) and each sponsor gets their own version. When you email a sponsor, the template suggested for its kind is picked first. Emails go out from {from}, so replies arrive in that inbox.</p>
          </div>
          <Link href="/admin/sponsors/send" className="btn btn-red">Email several sponsors</Link>
        </div>
        <AdminNav current="sponsors" />
        {sp.msg && <p className="notice okay" role="status">{sp.msg}</p>}
        {missing > 0 && (
          <form action={addSuggested} className="sp-suggest">
            <span><b>{missing} suggested template{missing === 1 ? "" : "s"}</b> not in your kit yet — one for each kind of sponsor, plus follow-ups.</span>
            <button className="btn btn-red">Add them</button>
          </form>
        )}
        {!smtpReady && <p className="notice err">Email sending isn&apos;t set up on this copy of the site, so messages won&apos;t go out.</p>}

        <div className="sp-detail">
          <div className="stack" style={{ ["--g" as string]: "16px" }}>
            {templates.map((t) => <Tpl key={t.id} t={t} />)}
            <Tpl />
          </div>
          <aside className="stack" style={{ ["--g" as string]: "16px" }}>
            <form action={uploadFile} className="adm-panel stack" style={{ ["--g" as string]: "12px" }}>
              <span className="adm-panel-t">PDFs to attach</span>
              {files.length === 0 && <p className="muted sp-hint" style={{ margin: 0 }}>Add your sponsorship deck or media kit here, then pick it whenever you send.</p>}
              <ul className="sp-files">
                {files.map((f) => (
                  <li key={f.id}>
                    <a href={`/api/admin/sponsor-file/${f.id}`} target="_blank" rel="noopener noreferrer">{f.name}</a>
                    <span className="muted">{kb(f.size)} · {date(f.createdAt)}</span>
                    <button formAction={deleteFile} name="id" value={f.id} formNoValidate className="sp-x" aria-label={`Delete ${f.name}`}>Delete</button>
                  </li>
                ))}
              </ul>
              <label className="sr" htmlFor="u-file">PDF</label>
              <input id="u-file" name="upload" type="file" accept="application/pdf,.pdf" className="sp-file" required />
              <button className="btn btn-dark" style={{ alignSelf: "flex-start" }}>Upload PDF</button>
              <span className="muted sp-hint">PDF only, up to 4 MB.</span>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}

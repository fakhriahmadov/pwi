import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db, dbConfigured } from "@/lib/db";
import { currentUser } from "@/lib/accounts";
import { AdminNav } from "../../AdminNav";
import { STAGES, COUNTRY_CATEGORIES, HUB_CATEGORIES, OWNER_CATEGORIES, PRIORITIES, NOTE_KINDS, SPONSOR_COUNTRIES, GLOBAL, categoryLabel, stageLabel, host, safeUrl } from "@/lib/sponsors";
import { saveSponsor, addNote } from "../actions";
import { DeleteSponsor } from "../DeleteSponsor";
import { ComposeEmail } from "../ComposeEmail";
import { emailKit, greetName, kb, plainCompany } from "@/lib/sponsor-email";

export const metadata: Metadata = { title: "Admin — Sponsor", robots: { index: false } };
export const dynamic = "force-dynamic";

const day = (d?: Date | null) => (d ? d.toISOString().slice(0, 10) : "");
const when = (d: Date) => d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
const KIND_ICON: Record<string, string> = { note: "N", email: "@", call: "☎", meeting: "◎", stage: "→" };

export default async function SponsorPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; country?: string; category?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  if (!dbConfigured()) return <section className="admin"><div className="wrap"><p className="notice err">Set DATABASE_URL to use the admin area.</p></div></section>;
  const isNew = id === "new";
  const s = isNew ? null : await db.sponsor.findUnique({ where: { id }, include: { notes: { orderBy: { createdAt: "desc" }, take: 200 } } });
  if (!isNew && !s) notFound();
  const me = await currentUser();
  const kit = isNew ? null : await emailKit();
  const web = safeUrl(s?.website), contact = safeUrl(s?.contactUrl), li = safeUrl(s?.linkedin);
  const F = (p: { name: string; label: string; v?: string | number | null; type?: string; ph?: string; wide?: boolean; req?: boolean }) => (
    <div className="field" style={{ flex: p.wide ? "2 1 320px" : "1 1 200px" }}>
      <label htmlFor={`f-${p.name}`}>{p.label}</label>
      <input id={`f-${p.name}`} name={p.name} type={p.type ?? "text"} className="input" defaultValue={p.v ?? ""} placeholder={p.ph} required={p.req} />
    </div>
  );

  return (
    <section className="admin">
      <div className="wrap stack" style={{ ["--g" as string]: "22px" }}>
        <div className="adm-head">
          <div className="stack" style={{ ["--g" as string]: "6px" }}>
            <Link href="/admin/sponsors" className="adm-back">← Sponsors</Link>
            <h1 className="h2">{isNew ? "Add a sponsor" : s!.company}<span className="dot">.</span></h1>
            {s && <p className="muted sp-meta">
              <span className={`pill sp-cat sp-c-${s.category}`}>{categoryLabel(s.category)}</span>
              <span>{s.country === GLOBAL ? "Founder hub, site-wide" : `${s.country} country page`}{s.city ? ` · ${s.city}` : ""}</span>
              <span className={`sp-badge sp-s-${s.stage}`}>{stageLabel(s.stage)}</span>
            </p>}
          </div>
          {s && <div className="row" style={{ ["--g" as string]: "8px" }}>
            {web && <a className="btn btn-ghost" href={web} target="_blank" rel="noopener noreferrer">Website ↗</a>}
            <a className="btn btn-dark" href="#compose">Send email</a>
          </div>}
        </div>
        <AdminNav current="sponsors" />
        {sp.msg && <p className="notice okay" role="status">{sp.msg}</p>}

        <div className="sp-detail">
          <form action={saveSponsor} className="adm-panel stack" style={{ ["--g" as string]: "18px" }}>
            <input type="hidden" name="id" value={s?.id ?? ""} />
            <span className="adm-panel-t">Company</span>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              {F({ name: "company", label: "Company name", v: s?.company, wide: true, req: true })}
              {F({ name: "city", label: "City", v: s?.city })}
            </div>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              <div className="field" style={{ flex: "1 1 200px" }}><label htmlFor="f-country">Country page</label>
                <select id="f-country" name="country" className="input" defaultValue={s?.country ?? (SPONSOR_COUNTRIES.includes(sp.country ?? "") ? sp.country : GLOBAL)}>
                  {SPONSOR_COUNTRIES.map((c) => <option key={c} value={c}>{c === GLOBAL ? "Global — Founder hub, site-wide" : c}</option>)}
                </select></div>
              <div className="field" style={{ flex: "1 1 200px" }}><label htmlFor="f-category">Category</label>
                <select id="f-category" name="category" className="input" defaultValue={s?.category ?? sp.category ?? "incorporation"}>
                  <optgroup label="Country pages">{COUNTRY_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</optgroup>
                  <optgroup label="Founder hub — startups">{HUB_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</optgroup>
                  <optgroup label="Founder hub — established founders">{OWNER_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.long}</option>)}</optgroup>
                </select></div>
            </div>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              {F({ name: "website", label: "Website", v: s?.website, ph: "https://…" })}
              {F({ name: "contactUrl", label: "Contact page", v: s?.contactUrl, ph: "https://…" })}
            </div>
            <div className="field"><label htmlFor="f-services">What they do</label><input id="f-services" name="services" className="input" defaultValue={s?.services ?? ""} /></div>
            <div className="field"><label htmlFor="f-why">Why they would sponsor</label><textarea id="f-why" name="why" className="input" rows={2} defaultValue={s?.why ?? ""} /></div>

            <span className="adm-panel-t">Contact</span>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              {F({ name: "contactName", label: "Contact person", v: s?.contactName })}
              {F({ name: "contactRole", label: "Their role", v: s?.contactRole, ph: "Managing partner, marketing…" })}
            </div>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              {F({ name: "email", label: "Email", v: s?.email, type: "email" })}
              {F({ name: "phone", label: "Phone", v: s?.phone })}
              {F({ name: "linkedin", label: "LinkedIn", v: s?.linkedin, ph: "https://linkedin.com/…" })}
            </div>

            <span className="adm-panel-t">Deal</span>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              <div className="field" style={{ flex: "1 1 160px" }}><label htmlFor="f-stage">Stage</label>
                <select id="f-stage" name="stage" className="input" defaultValue={s?.stage ?? "prospect"}>{STAGES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></div>
              <div className="field" style={{ flex: "1 1 120px" }}><label htmlFor="f-priority">Priority</label>
                <select id="f-priority" name="priority" className="input" defaultValue={String(s?.priority ?? 2)}>{PRIORITIES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></div>
              {F({ name: "value", label: "Expected value (€ per year)", v: s?.value, ph: "e.g. 3000" })}
            </div>
            <div className="row" style={{ ["--g" as string]: "12px" }}>
              {F({ name: "nextStep", label: "Next step", v: s?.nextStep, wide: true, ph: "Send the media kit, follow up after the call…" })}
              {F({ name: "nextDate", label: "By", v: day(s?.nextDate), type: "date" })}
              {F({ name: "owner", label: "Owner", v: s?.owner ?? (isNew ? me?.email : ""), ph: "Who handles it" })}
            </div>
            <div className="field"><label htmlFor="f-source">Source</label><input id="f-source" name="source" className="input" defaultValue={s?.source ?? ""} placeholder="Where you found them" /></div>
            <div className="row between" style={{ ["--g" as string]: "12px", alignItems: "center" }}>
              <button className="btn btn-red">{isNew ? "Add sponsor" : "Save changes"}</button>
              {s && <span className="muted" style={{ fontSize: 13 }}>Last changed {when(s.updatedAt)}{s.lastContact ? ` · last contact ${day(s.lastContact)}` : ""}</span>}
            </div>
          </form>

          {s && (
            <aside className="stack" style={{ ["--g" as string]: "16px" }}>
              <div className="adm-panel stack" id="compose" style={{ ["--g" as string]: "12px" }}>
                <div className="row between" style={{ alignItems: "baseline" }}><span className="adm-panel-t">Send email</span><Link href="/admin/sponsors/email" className="sp-hint">Email kit →</Link></div>
                {!s.email && <p className="muted sp-hint" style={{ margin: 0 }}>No email address saved for {s.company} yet. Type one below; save it in the form to keep it.</p>}
                <ComposeEmail templates={kit!.templates} files={kit!.files.map((f) => ({ id: f.id, name: f.name, size: kb(f.size) }))} back={`/admin/sponsors/${s.id}`}
                  single={{ id: s.id, to: s.email ?? "" }} category={s.category} preview={{ sender: me?.name || "", company: plainCompany(s.company), name: greetName(s), country: s.country === GLOBAL ? "Europe and beyond" : s.country }} />
              </div>
              <form action={addNote} className="adm-panel stack" style={{ ["--g" as string]: "12px" }}>
                <input type="hidden" name="id" value={s.id} />
                <span className="adm-panel-t">Log activity</span>
                <div className="adm-seg" role="radiogroup" aria-label="Type">
                  {NOTE_KINDS.map((k, i) => <label key={k.id} className="adm-seg-b"><input type="radio" name="kind" value={k.id} defaultChecked={i === 0} className="sr" />{k.label}</label>)}
                </div>
                <label className="sr" htmlFor="n-text">What happened</label>
                <textarea id="n-text" name="text" className="input" rows={4} placeholder="Sent the partner deck to the managing partner…" required />
                <button className="btn btn-dark" style={{ alignSelf: "flex-start" }}>Add to history</button>
              </form>
              <div className="adm-panel stack" style={{ ["--g" as string]: "4px" }}>
                <span className="adm-panel-t">History</span>
                <ol className="sp-hist">
                  {s.notes.map((n) => (
                    <li key={n.id} className={`sp-h-${n.kind}`}>
                      <span className="sp-h-ic" aria-hidden="true">{KIND_ICON[n.kind] ?? "N"}</span>
                      <div><span className="sp-h-m">{NOTE_KINDS.find((k) => k.id === n.kind)?.label ?? (n.kind === "stage" ? "Stage" : "Note")} · {when(n.createdAt)}{n.by ? ` · ${n.by.split("@")[0]}` : ""}</span><p>{n.text}</p></div>
                    </li>
                  ))}
                  {s.notes.length === 0 && <li className="sp-h-empty">Nothing yet. Log your first email or call above.</li>}
                </ol>
              </div>
              {(contact || li || s.source) && (
                <div className="adm-panel stack" style={{ ["--g" as string]: "8px", fontSize: 14 }}>
                  <span className="adm-panel-t">Links</span>
                  {contact && <a href={contact} target="_blank" rel="noopener noreferrer">Contact page — {host(contact)} ↗</a>}
                  {li && <a href={li} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
                  {s.source && <span className="muted" style={{ overflowWrap: "anywhere" }}>Source: {s.source}</span>}
                </div>
              )}
              <DeleteSponsor id={s.id} name={s.company} />
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

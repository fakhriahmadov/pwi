"use client";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { sendSponsorEmail } from "./email-actions";

type Tpl = { id: string; name: string; subject: string; body: string; audience: string[] };
type FileRow = { id: string; name: string; size: string };

function Send({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button className="btn btn-red" disabled={pending} aria-busy={pending}>{pending ? "Sending…" : label}</button>;
}

/**
 * The compose box for sponsor emails. One sponsor: To and Cc can be edited. Several: each gets its own copy,
 * with {company}, {name} and {country} filled in. The PDF is a saved one from the Email kit or a new upload.
 */
export function ComposeEmail({ templates, files, single, back, children, preview, formId, category }: {
  formId?: string; category?: string; templates: Tpl[]; files: FileRow[]; back: string; children?: React.ReactNode;
  single?: { id: string; to: string }; preview?: { company: string; name: string; country: string; sender: string };
}) {
  // Start with the template suggested for this kind of sponsor, if there is one.
  const suggested = category ? templates.find((t) => t.audience.includes(category)) : undefined;
  const [tpl, setTpl] = useState((suggested ?? templates[0])?.id ?? "");
  const first = templates.find((t) => t.id === tpl);
  const [subject, setSubject] = useState(first?.subject ?? "");
  const [body, setBody] = useState(first?.body ?? "");
  const [att, setAtt] = useState(files[0]?.id ?? (files.length ? "" : "none"));
  const pick = (id: string) => { setTpl(id); const t = templates.find((x) => x.id === id); if (t) { setSubject(t.subject); setBody(t.body); } };
  const show = (t: string) => preview ? t.replace(/\{company\}/gi, preview.company).replace(/\{name\}/gi, preview.name).replace(/\{country\}/gi, preview.country).replace(/^[ \t]*\{sender\}[ \t]*\n/gim, preview.sender ? `${preview.sender}\n` : "").replace(/\{sender\}/gi, preview.sender || "the Private Wealth Institute team") : t;

  return (
    <form id={formId} action={sendSponsorEmail} className="stack sp-compose" style={{ ["--g" as string]: "12px" }}>
      <input type="hidden" name="back" value={back} />
      {single && <input type="hidden" name="ids" value={single.id} />}
      {children}
      {single && (
        <div className="row" style={{ ["--g" as string]: "10px" }}>
          <div className="field" style={{ flex: "2 1 220px" }}><label htmlFor="m-to">To</label>
            <input id="m-to" name="to" type="email" className="input" defaultValue={single.to} placeholder="name@company.com" required /></div>
          <div className="field" style={{ flex: "1 1 160px" }}><label htmlFor="m-cc">Cc <span className="muted">(optional)</span></label>
            <input id="m-cc" name="cc" className="input" placeholder="colleague@…" /></div>
        </div>
      )}
      {templates.length > 0 && (
        <div className="field"><label htmlFor="m-tpl">Template</label>
          <select id="m-tpl" className="input" value={tpl} onChange={(e) => pick(e.target.value)}>
            {templates.map((t) => <option key={t.id} value={t.id}>{t.name}{category && t.audience.includes(category) ? " — suggested" : ""}</option>)}
          </select></div>
      )}
      <div className="field"><label htmlFor="m-subject">Subject</label>
        <input id="m-subject" name="subject" className="input" value={subject} onChange={(e) => setSubject(e.target.value)} required maxLength={200} /></div>
      <div className="field"><label htmlFor="m-body">Message</label>
        <textarea id="m-body" name="body" className="input" rows={12} value={body} onChange={(e) => setBody(e.target.value)} required />
        <span className="muted sp-hint">{"{company}"}, {"{name}"}, {"{country}"} and {"{sender}"} are filled in for each sponsor{preview ? ` — here: ${preview.company}, ${preview.name}, ${preview.country}${preview.sender ? `, ${preview.sender}` : ""}` : ""}.</span>
        {/\[[^\]\n]{2,}\]/.test(subject + body) && <span className="sp-warn">Fill in the parts in [square brackets] before sending.</span>}</div>
      {preview && (subject.includes("{") || body.includes("{")) && (
        <details className="sp-preview"><summary>Preview as {preview.company} will see it</summary><p><b>{show(subject)}</b></p><p style={{ whiteSpace: "pre-wrap" }}>{show(body)}</p></details>
      )}
      <fieldset className="sp-att">
        <legend>Attachment</legend>
        {files.map((f) => (
          <label key={f.id} className="sp-radio"><input type="radio" name="att" checked={att === f.id} onChange={() => setAtt(f.id)} /> <span>{f.name} <span className="muted">· {f.size}</span></span></label>
        ))}
        <label className="sp-radio"><input type="radio" name="att" checked={att === "upload"} onChange={() => setAtt("upload")} /> <span>Upload a PDF</span></label>
        {att === "upload" && (
          <div className="stack" style={{ ["--g" as string]: "6px", paddingLeft: 26 }}>
            <input name="upload" type="file" accept="application/pdf,.pdf" required className="sp-file" aria-label="PDF to attach" />
            <label className="sp-radio"><input type="checkbox" name="keep" defaultChecked /> <span>Keep it in the Email kit for next time</span></label>
          </div>
        )}
        <label className="sp-radio"><input type="radio" name="att" checked={att === "none"} onChange={() => setAtt("none")} /> <span>No attachment</span></label>
        {files.some((f) => f.id === att) && <input type="hidden" name="fileId" value={att} />}
        <span className="muted sp-hint">PDF only, up to 4 MB.</span>
      </fieldset>
      <div className="row" style={{ ["--g" as string]: "8px 18px", alignItems: "center" }}>
        <label className="sp-radio"><input type="checkbox" name="bccMe" defaultChecked /> <span>Send me a copy</span></label>
        <label className="sp-radio"><span>Follow up in</span>
          <select name="follow" className="input sp-mini" defaultValue="7"><option value="0">—</option><option value="3">3 days</option><option value="7">7 days</option><option value="14">14 days</option></select></label>
      </div>
      <Send label={single ? "Send email" : "Send to selected"} />
    </form>
  );
}

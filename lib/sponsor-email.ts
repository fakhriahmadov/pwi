import { db } from "@/lib/db";
import { esc } from "@/lib/email";
import { SUGGESTED } from "@/lib/sponsor-templates";

export const MAX_PDF = 4 * 1024 * 1024; // Vercel accepts request bodies up to 4.5 MB
export const MAX_BATCH = 25; // one send at a time from the mailbox; keeps each batch well inside the time limit

export type Recipient = { company: string; contactName: string | null; country: string; sender?: string };


/** "Hawksford (Portugal)" → "Hawksford": the bracket is for our list, not for the email. */
export const plainCompany = (c: string) => c.replace(/\s*\([^)]*\)\s*$/, "").trim() || c;
/** Greeting name: the contact's name if we have it, otherwise "the {company} team". */
export const greetName = (r: Recipient) => r.contactName?.trim() || `${plainCompany(r.company)} team`;

export function fill(text: string, r: Recipient) {
  const sender = r.sender?.trim();
  return text
    .replace(/^[ \t]*\{sender\}[ \t]*\n/gim, sender ? `${sender}\n` : "")
    .replace(/\{company\}/gi, plainCompany(r.company))
    .replace(/\{name\}/gi, greetName(r))
    .replace(/\{country\}/gi, r.country === "Global" ? "Europe and beyond" : r.country)
    .replace(/\{sender\}/gi, sender || "the Private Wealth Institute team");
}

/** Plain, personal-looking HTML: the message as written, with links made clickable. */
export function bodyHtml(text: string) {
  const linked = esc(text).replace(/\b(https?:\/\/[^\s<]+|privatewealth\.institute[^\s<]*)/g, (m) => `<a href="${m.startsWith("http") ? m : `https://${m}`}" style="color:#C42F33">${m}</a>`);
  const paras = linked.split(/\n{2,}/).map((p) => `<p style="margin:0 0 14px">${p.replace(/\n/g, "<br>")}</p>`).join("");
  return `<!doctype html><html><body style="margin:0"><div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A0A0A;max-width:620px">${paras}</div></body></html>`;
}

export const isPdf = (b: Buffer) => b.length > 4 && b.subarray(0, 5).toString("latin1") === "%PDF-";

/** Text left in [square brackets] that still has to be filled in by hand. */
export const unfilled = (t: string) => /\[[^\]\n]{2,}\]/.test(t);

const SEL = { id: true, name: true, subject: true, body: true, audience: true } as const;
/** Templates and saved PDFs for the compose box. An empty kit starts with the suggested templates. */
export async function emailKit() {
  let templates = await db.sponsorTemplate.findMany({ orderBy: { createdAt: "asc" }, select: SEL });
  if (templates.length === 0) {
    await db.sponsorTemplate.createMany({ data: SUGGESTED.map((t) => ({ name: t.name, subject: t.subject, body: t.body, audience: t.audience.join(",") })) });
    templates = await db.sponsorTemplate.findMany({ orderBy: { createdAt: "asc" }, select: SEL });
  }
  const names = new Set(templates.map((t) => t.name));
  const missing = SUGGESTED.filter((t) => !names.has(t.name)).length;
  const files = await db.sponsorFile.findMany({ orderBy: { createdAt: "desc" }, select: { id: true, name: true, size: true, createdAt: true } });
  return { templates: templates.map((t) => ({ ...t, audience: t.audience ? t.audience.split(",").filter(Boolean) : [] })), files, missing };
}

export const kb = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

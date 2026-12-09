import { db } from "@/lib/db";
import { esc } from "@/lib/email";

export const MAX_PDF = 4 * 1024 * 1024; // Vercel accepts request bodies up to 4.5 MB
export const MAX_BATCH = 25; // one send at a time from the mailbox; keeps each batch well inside the time limit

export type Recipient = { company: string; contactName: string | null; country: string };

/** The text a new installation starts with; the team edits it in the Email kit. */
export const STARTER = {
  name: "Founder hub partnership",
  subject: "Partnership with the Private Wealth Institute Founder hub — {country}",
  body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub helps founders choose where to incorporate and move: it compares company set-up costs, tax and founder visas across 34 countries, and each country has its own page.

We're inviting a small number of trusted firms in {country} to partner with the hub, so founders who are ready to set up there are introduced to {company}.

I've attached a short overview of the partnership options. Would you be open to a 20-minute call in the coming weeks?

Best regards,
Private Wealth Institute
privatewealth.institute/founders`,
};

/** "Hawksford (Portugal)" → "Hawksford": the bracket is for our list, not for the email. */
export const plainCompany = (c: string) => c.replace(/\s*\([^)]*\)\s*$/, "").trim() || c;
/** Greeting name: the contact's name if we have it, otherwise "the {company} team". */
export const greetName = (r: Recipient) => r.contactName?.trim() || `${plainCompany(r.company)} team`;

export function fill(text: string, r: Recipient) {
  return text
    .replace(/\{company\}/gi, plainCompany(r.company))
    .replace(/\{name\}/gi, greetName(r))
    .replace(/\{country\}/gi, r.country === "Global" ? "Europe and beyond" : r.country);
}

/** Plain, personal-looking HTML: the message as written, with links made clickable. */
export function bodyHtml(text: string) {
  const linked = esc(text).replace(/\b(https?:\/\/[^\s<]+|privatewealth\.institute[^\s<]*)/g, (m) => `<a href="${m.startsWith("http") ? m : `https://${m}`}" style="color:#C42F33">${m}</a>`);
  const paras = linked.split(/\n{2,}/).map((p) => `<p style="margin:0 0 14px">${p.replace(/\n/g, "<br>")}</p>`).join("");
  return `<!doctype html><html><body style="margin:0"><div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A0A0A;max-width:620px">${paras}</div></body></html>`;
}

export const isPdf = (b: Buffer) => b.length > 4 && b.subarray(0, 5).toString("latin1") === "%PDF-";

/** Templates for the compose box; the starter text is created the first time. */
export async function emailKit() {
  let templates = await db.sponsorTemplate.findMany({ orderBy: { updatedAt: "desc" }, select: { id: true, name: true, subject: true, body: true } });
  if (templates.length === 0) templates = [await db.sponsorTemplate.create({ data: STARTER, select: { id: true, name: true, subject: true, body: true } })];
  const files = await db.sponsorFile.findMany({ orderBy: { createdAt: "desc" }, select: { id: true, name: true, size: true, createdAt: true } });
  return { templates, files };
}

export const kb = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/accounts";
import { sendMail } from "@/lib/email";
import { stageLabel } from "@/lib/sponsors";
import { MAX_BATCH, MAX_PDF, bodyHtml, fill, isPdf, unfilled } from "@/lib/sponsor-email";
import { SUGGESTED } from "@/lib/sponsor-templates";
import { CATEGORY_IDS } from "@/lib/sponsors";

async function admin() {
  const me = await currentUser().catch(() => null);
  if (!me || me.role !== "admin") redirect("/admin/login");
  return me!;
}
const str = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const go = (to: string, msg: string): never => redirect(`${to}${to.includes("?") ? "&" : "?"}msg=${encodeURIComponent(msg)}`);
const safeBack = (fd: FormData, fallback: string) => { const b = str(fd, "back", 600); return b.startsWith("/admin/sponsors") ? b : fallback; };
const validEmail = (e: string) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(e);
const list = (v: string) => v.split(/[,;\s]+/).map((x) => x.trim()).filter(Boolean);

/** Reads the uploaded PDF (and keeps it in the Email kit when asked). Returns an error message or the file. */
async function readUpload(fd: FormData, by: string): Promise<{ name: string; data: Buffer; id?: string } | string | null> {
  const f = fd.get("upload");
  if (!(f instanceof File) || f.size === 0) return null;
  if (f.size > MAX_PDF) return "That PDF is larger than 4 MB. Compress it and try again.";
  const data = Buffer.from(await f.arrayBuffer());
  if (!isPdf(data)) return "Only PDF files can be attached.";
  const name = (f.name || "attachment.pdf").replace(/[^\w.\- ()]+/g, "_").slice(0, 120).replace(/(\.pdf)?$/i, ".pdf");
  if (fd.get("keep") === "on") {
    const saved = await db.sponsorFile.create({ data: { name, size: data.length, data, by } });
    return { name, data, id: saved.id };
  }
  return { name, data };
}

/**
 * Sends one email per sponsor from the institute's mailbox, filling {company}, {name} and {country} for each,
 * then records it in each sponsor's history. Prospects move to Contacted; an optional follow-up date is set.
 */
export async function sendSponsorEmail(fd: FormData) {
  const me = await admin();
  const ids = [...new Set(fd.getAll("ids").map(String))].slice(0, MAX_BATCH + 1);
  const back = safeBack(fd, ids.length === 1 ? `/admin/sponsors/${ids[0]}` : "/admin/sponsors/send");
  const subject = str(fd, "subject", 200), body = str(fd, "body", 20000);
  if (!ids.length) go(back, "Choose at least one sponsor.");
  if (ids.length > MAX_BATCH) go(back, `Send to at most ${MAX_BATCH} sponsors at a time.`);
  if (!subject || !body) go(back, "Write a subject and a message first.");
  if (unfilled(subject) || unfilled(body)) go(back, "Fill in the parts in [square brackets] before sending.");

  // Attachment: a saved PDF, a new upload, or none.
  let file: { name: string; data: Buffer } | null = null;
  const up = await readUpload(fd, me.email);
  if (typeof up === "string") go(back, up);
  if (up && typeof up !== "string") file = up;
  else if (str(fd, "fileId", 40)) {
    const saved = await db.sponsorFile.findUnique({ where: { id: str(fd, "fileId", 40) } });
    if (!saved) go(back, "That saved PDF no longer exists.");
    file = { name: saved!.name, data: Buffer.from(saved!.data) };
  }

  const single = ids.length === 1;
  const toOverride = single ? str(fd, "to", 200) : "";
  const cc = single ? list(str(fd, "cc", 400)).filter(validEmail).join(", ") : "";
  const bccMe = fd.get("bccMe") === "on";
  const followDays = Number(str(fd, "follow", 3)) || 0;

  const sponsors = await db.sponsor.findMany({ where: { id: { in: ids } } });
  let sent = 0, failed = 0, noEmail = 0;
  for (const s of sponsors) {
    const to = (toOverride || s.email || "").trim();
    if (!validEmail(to)) { noEmail++; continue; }
    const r = { company: s.company, contactName: s.contactName, country: s.country, sender: me.name };
    const subj = fill(subject, r), text = fill(body, r);
    const ok = await sendMail({
      to, subject: subj, text, html: bodyHtml(text),
      ...(cc ? { cc } : {}), ...(bccMe ? { bcc: me.email } : {}), replyTo: process.env.SPONSOR_REPLY_TO || undefined,
      attachments: file ? [{ filename: file.name, content: file.data }] : undefined,
    });
    if (!ok) { failed++; continue; }
    sent++;
    const moved = s.stage === "prospect";
    const follow = followDays > 0 ? new Date(Date.now() + followDays * 864e5) : null;
    await db.sponsor.update({
      where: { id: s.id },
      data: {
        lastContact: new Date(),
        ...(moved ? { stage: "contacted" } : {}),
        ...(follow ? { nextStep: `Follow up on "${subj}"`.slice(0, 300), nextDate: follow } : {}),
        notes: { create: [
          { kind: "email", by: me.email, text: `Sent to ${to}${cc ? ` (cc ${cc})` : ""}: "${subj}"${file ? ` · attached ${file.name}` : ""}\n\n${text}`.slice(0, 4000) },
          ...(moved ? [{ kind: "stage", by: me.email, text: `${stageLabel("prospect")} → ${stageLabel("contacted")}` }] : []),
        ] },
      },
    });
  }
  revalidatePath("/admin/sponsors");
  const parts = [sent ? `Sent to ${sent} sponsor${sent === 1 ? "" : "s"}.` : "Nothing was sent."];
  if (noEmail) parts.push(`${noEmail} had no email address.`);
  if (failed) parts.push(`${failed} could not be sent — check the mail settings in Vercel (SMTP_USER and SMTP_PASS).`);
  go(sent && !single ? "/admin/sponsors?stage=contacted" : back, parts.join(" "));
}

export async function saveTemplate(fd: FormData) {
  await admin();
  const id = str(fd, "id", 40);
  const audience = fd.getAll("audience").map(String).filter((c) => CATEGORY_IDS.includes(c)).join(",") || null;
  const data = { name: str(fd, "name", 120) || "Untitled", subject: str(fd, "subject", 200), body: str(fd, "body", 20000), audience };
  if (!data.subject || !data.body) go("/admin/sponsors/email", "A template needs a subject and a message.");
  if (id) await db.sponsorTemplate.update({ where: { id }, data });
  else await db.sponsorTemplate.create({ data });
  revalidatePath("/admin/sponsors/email");
  go("/admin/sponsors/email", "Template saved.");
}

export async function deleteTemplate(fd: FormData) {
  await admin();
  await db.sponsorTemplate.deleteMany({ where: { id: str(fd, "id", 40) } });
  revalidatePath("/admin/sponsors/email");
  go("/admin/sponsors/email", "Template deleted.");
}

export async function uploadFile(fd: FormData) {
  const me = await admin();
  fd.set("keep", "on");
  const up = await readUpload(fd, me.email);
  if (typeof up === "string") go("/admin/sponsors/email", up);
  if (!up) go("/admin/sponsors/email", "Choose a PDF first.");
  revalidatePath("/admin/sponsors/email");
  go("/admin/sponsors/email", `${(up as { name: string }).name} saved.`);
}

export async function deleteFile(fd: FormData) {
  await admin();
  await db.sponsorFile.deleteMany({ where: { id: str(fd, "id", 40) } });
  revalidatePath("/admin/sponsors/email");
  go("/admin/sponsors/email", "PDF deleted.");
}

/** Adds the suggested templates that are not in the Email kit yet (matched by name, so edited ones are kept). */
export async function addSuggested() {
  await admin();
  const have = new Set((await db.sponsorTemplate.findMany({ select: { name: true } })).map((t) => t.name));
  const add = SUGGESTED.filter((t) => !have.has(t.name));
  if (add.length) await db.sponsorTemplate.createMany({ data: add.map((t) => ({ name: t.name, subject: t.subject, body: t.body, audience: t.audience.join(",") })) });
  revalidatePath("/admin/sponsors/email");
  go("/admin/sponsors/email", add.length ? `${add.length} suggested template${add.length === 1 ? "" : "s"} added.` : "All suggested templates are already in your kit.");
}

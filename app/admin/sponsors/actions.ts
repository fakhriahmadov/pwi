"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/accounts";
import { CATEGORY_IDS, GLOBAL, NOTE_KINDS, SPONSOR_COUNTRIES, STAGE_IDS, isHubCategory, stageLabel } from "@/lib/sponsors";
import { importResearch, rememberRemoved } from "@/lib/sponsor-import";

async function admin() {
  const me = await currentUser().catch(() => null);
  if (!me || me.role !== "admin") redirect("/admin/login");
  return me!;
}
const str = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const opt = (fd: FormData, k: string, max = 300) => str(fd, k, max) || null;
const url = (fd: FormData, k: string) => { const v = str(fd, k, 500); return v ? (/^https?:\/\//i.test(v) ? v : `https://${v}`) : null; };
const date = (fd: FormData, k: string) => { const v = str(fd, k, 10); return /^\d{4}-\d{2}-\d{2}$/.test(v) ? new Date(`${v}T12:00:00Z`) : null; };
/** Back to where the admin was (list filters are kept in the hidden "back" field). */
const back = (fd: FormData, fallback: string, msg: string): never => {
  const b = str(fd, "back", 600);
  const to = b.startsWith("/admin/sponsors") ? b : fallback;
  redirect(`${to}${to.includes("?") ? "&" : "?"}msg=${encodeURIComponent(msg)}`);
};

export async function saveSponsor(fd: FormData) {
  const me = await admin();
  const id = str(fd, "id", 40);
  const category = CATEGORY_IDS.includes(str(fd, "category")) ? str(fd, "category") : "other";
  const country = SPONSOR_COUNTRIES.includes(str(fd, "country")) ? str(fd, "country") : GLOBAL;
  const stage = STAGE_IDS.includes(str(fd, "stage")) ? str(fd, "stage") : "prospect";
  const value = Number(str(fd, "value", 12).replace(/[^\d]/g, ""));
  const data = {
    company: str(fd, "company", 160) || "Untitled company", category, country, stage,
    placement: country === GLOBAL || isHubCategory(category) ? "hub" : "country",
    city: opt(fd, "city", 80), website: url(fd, "website"), contactUrl: url(fd, "contactUrl"), linkedin: url(fd, "linkedin"),
    email: opt(fd, "email", 160), phone: opt(fd, "phone", 60), contactName: opt(fd, "contactName", 120), contactRole: opt(fd, "contactRole", 120),
    services: opt(fd, "services", 300), why: opt(fd, "why", 600), source: opt(fd, "source", 500),
    priority: [1, 2, 3].includes(Number(fd.get("priority"))) ? Number(fd.get("priority")) : 2,
    value: Number.isFinite(value) && value > 0 ? value : null,
    owner: opt(fd, "owner", 160), nextStep: opt(fd, "nextStep", 300), nextDate: date(fd, "nextDate"),
  };
  if (id) {
    const old = await db.sponsor.findUnique({ where: { id }, select: { stage: true } });
    if (!old) back(fd, "/admin/sponsors", "That sponsor no longer exists.");
    await db.sponsor.update({ where: { id }, data: { ...data, ...(old!.stage !== stage ? { notes: { create: { kind: "stage", text: `${stageLabel(old!.stage)} → ${stageLabel(stage)}`, by: me.email } } } : {}) } });
    revalidatePath("/admin/sponsors");
    back(fd, `/admin/sponsors/${id}`, "Saved.");
  }
  const created = await db.sponsor.create({ data: { ...data, source: data.source ?? "Added by the team", notes: { create: { kind: "note", text: "Added to the list", by: me.email } } } });
  revalidatePath("/admin/sponsors");
  redirect(`/admin/sponsors/${created.id}?msg=${encodeURIComponent("Sponsor added.")}`);
}

/** Moves a sponsor to another stage (from the list or the board) and records it in its history. */
export async function setStage(fd: FormData) {
  const me = await admin();
  const id = str(fd, "id", 40), stage = str(fd, "stage");
  if (!STAGE_IDS.includes(stage)) back(fd, "/admin/sponsors", "Unknown stage.");
  const old = await db.sponsor.findUnique({ where: { id }, select: { stage: true } });
  if (old && old.stage !== stage) {
    const contacted = stage !== "prospect" && stage !== "lost" && old.stage === "prospect";
    await db.sponsor.update({ where: { id }, data: { stage, ...(contacted ? { lastContact: new Date() } : {}), notes: { create: { kind: "stage", text: `${stageLabel(old.stage)} → ${stageLabel(stage)}`, by: me.email } } } });
  }
  revalidatePath("/admin/sponsors");
  back(fd, "/admin/sponsors", "Stage updated.");
}

/** Adds a note, email, call or meeting to a sponsor's history. Emails, calls and meetings count as contact. */
export async function addNote(fd: FormData) {
  const me = await admin();
  const id = str(fd, "id", 40), text = str(fd, "text", 4000);
  const kind = NOTE_KINDS.some((k) => k.id === str(fd, "kind")) ? str(fd, "kind") : "note";
  if (!text) back(fd, `/admin/sponsors/${id}`, "Write something first.");
  await db.sponsor.update({ where: { id }, data: { ...(kind !== "note" ? { lastContact: new Date() } : {}), notes: { create: { kind, text, by: me.email } } } });
  revalidatePath(`/admin/sponsors/${id}`);
  back(fd, `/admin/sponsors/${id}`, "Added to the history.");
}

export async function deleteSponsor(fd: FormData) {
  const me = await admin();
  const s = await db.sponsor.findUnique({ where: { id: str(fd, "id", 40) }, select: { id: true, seedKey: true } });
  if (s?.seedKey) await rememberRemoved(s.seedKey, me.email);
  if (s) await db.sponsor.delete({ where: { id: s.id } });
  revalidatePath("/admin/sponsors");
  redirect(`/admin/sponsors?msg=${encodeURIComponent("Sponsor deleted.")}`);
}

/** Adds researched companies that are not in the list yet. Companies already there are never changed. */
export async function importProspects(fd: FormData) {
  await admin();
  const n = await importResearch();
  revalidatePath("/admin/sponsors");
  back(fd, "/admin/sponsors", n ? `${n} researched compan${n === 1 ? "y" : "ies"} added.` : "All researched companies are already in the list.");
}

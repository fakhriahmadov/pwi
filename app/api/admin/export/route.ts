import { db } from "@/lib/db";
import { adminFromRequest } from "@/lib/accounts";

const csv = (rows: Record<string, unknown>[]) => {
  if (!rows.length) return "";
  const head = Object.keys(rows[0]);
  const cell = (v: unknown) => {
    let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // a guest-typed "=HYPERLINK(...)" stays text in Excel
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [head.join(","), ...rows.map((r) => head.map((h) => cell(r[h])).join(","))].join("\n");
};

export async function GET(req: Request) {
  const admin = await adminFromRequest(req);
  if (admin instanceof Response) return admin;
  const url = new URL(req.url);
  const type = url.searchParams.get("type");
  let rows: Record<string, unknown>[] = [];
  if (type === "registrations") {
    rows = await db.registration.findMany({ where: { eventSlug: url.searchParams.get("event") || undefined }, orderBy: [{ lastName: "asc" }] });
  } else if (type === "enquiries") {
    rows = (await db.enquiry.findMany({ orderBy: { createdAt: "desc" } })).map(({ meta, ...r }) => { const m = (meta && typeof meta === "object" ? meta : {}) as { subject?: string; about?: string }; return { ...r, subject: m.subject ?? "", about: m.about ?? "" }; });
  } else if (type === "subscribers") {
    rows = (await db.subscriber.findMany({ where: { confirmedAt: { not: null }, unsubscribed: false } })).map(({ confirmToken: _t, manageToken: _m, ...r }) => ({ ...r, topics: r.topics.join("; ") }));
  } else if (type === "sponsors") {
    rows = (await db.sponsor.findMany({ orderBy: [{ country: "asc" }, { category: "asc" }, { company: "asc" }] })).map(({ id: _i, seedKey: _k, ...r }) => r);
  } else return new Response("Unknown export", { status: 400 });
  return new Response(csv(rows), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="pwi-${type}-${new Date().toISOString().slice(0, 10)}.csv"` } });
}

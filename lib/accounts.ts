import { cookies } from "next/headers";
import { db, dbConfigured } from "./db";
import { readUser, isAdminEmail, SESSION_COOKIE, type Role } from "./session";

/** The signed-in person in a server component or action, with their Member record (created on first use). */
export async function currentUser() {
  const jar = await cookies();
  const u = await readUser(jar.get(SESSION_COOKIE)?.value);
  if (!u || !dbConfigured()) return null;
  const m = await ensureMember(u.email);
  if (!m || m.status !== "active" || (m.sessionVersion ?? 0) !== u.v) return null;
  return { ...m, role: (isAdminEmail(m.email) ? "admin" : m.role) as Role };
}

/**
 * For admin server actions: the signed-in admin, checked against the database on every call
 * (so removing someone's admin role or disabling them takes effect at once, not when their cookie expires).
 */
export async function requireAdmin() {
  const u = await currentUser();
  if (!u || u.role !== "admin") throw new Error("Admins only.");
  return u;
}

/** For admin API routes: the admin's email, or a 401/403 response. */
export async function adminFromRequest(req: Request): Promise<{ email: string } | Response> {
  const cookie = (req.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(SESSION_COOKIE + "="))?.slice(SESSION_COOKIE.length + 1);
  const u = await readUser(cookie ? decodeURIComponent(cookie) : null);
  if (!u || !dbConfigured()) return Response.json({ ok: false, message: "Please sign in." }, { status: 401 });
  const m = await ensureMember(u.email);
  const admin = m && m.status === "active" && (m.sessionVersion ?? 0) === u.v && (isAdminEmail(m.email) || m.role === "admin");
  return admin ? { email: m!.email } : Response.json({ ok: false, message: "Admins only." }, { status: 403 });
}

/**
 * A verified sign-in (link, Google, LinkedIn): marks the address as verified. If the account was created with a password
 * but never verified, that password is removed — someone may have registered the address before its owner (pre-claim).
 */
export async function markVerified(m: { id: string; emailVerifiedAt: Date | null; passwordHash: string | null }) {
  if (m.emailVerifiedAt) return;
  await db.member.update({ where: { id: m.id }, data: { emailVerifiedAt: new Date(), ...(m.passwordHash ? { passwordHash: null } : {}) } });
}

/** Shared attempt counter (all server instances). True when `key` went over `max` within the window. */
export async function overLimit(key: string, max: number, windowMs = 15 * 60_000) {
  if (!dbConfigured()) return false;
  try {
    const now = new Date();
    const row = await db.rateHit.findUnique({ where: { key } });
    if (!row || row.resetAt < now) { await db.rateHit.upsert({ where: { key }, create: { key, count: 1, resetAt: new Date(now.getTime() + windowMs) }, update: { count: 1, resetAt: new Date(now.getTime() + windowMs) } }); return false; }
    const r = await db.rateHit.update({ where: { key }, data: { count: { increment: 1 } } });
    return r.count > max;
  } catch { return false; }
}
export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";

/** Finds a member; admin addresses always get a record. */
export async function ensureMember(email: string) {
  const e = email.trim().toLowerCase();
  const m = await db.member.findUnique({ where: { email: e } });
  if (m) return m;
  if (!isAdminEmail(e)) return null;
  return db.member.create({ data: { email: e, role: "admin" } });
}

/** Role used for a new session: ADMIN_EMAILS, or the member's role. */
export function roleOf(m: { email: string; role: string } | null): Role {
  return m && (isAdminEmail(m.email) || m.role === "admin") ? "admin" : "member";
}

export async function logActivity(email: string, text: string) {
  if (!dbConfigured()) return;
  await db.activity.create({ data: { email: email.toLowerCase(), text } }).catch(() => {});
}

export const initials = (name: string, email: string) => {
  const p = (name || email).split(/[\s@.]+/).filter(Boolean);
  return ((p[0]?.[0] ?? "?") + (p[1]?.[0] ?? "")).toUpperCase();
};

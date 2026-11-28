import { NextResponse } from "next/server";
import { createSession, SESSION_COOKIE, SESSION_DAYS, type Role } from "./session";
import { db, dbConfigured } from "./db";

/** Sets the session cookie on a response (stamped with the member's session version, so a password change signs out other devices). */
export async function withSession<T extends NextResponse>(res: T, email: string, req: Request, role?: Role) {
  const m = dbConfigured() ? await db.member.findUnique({ where: { email: email.toLowerCase() }, select: { sessionVersion: true } }).catch(() => null) : null;
  res.cookies.set(SESSION_COOKIE, await createSession(email, role, m?.sessionVersion ?? 0), {
    httpOnly: true, secure: new URL(req.url).protocol === "https:", sameSite: "lax", path: "/", maxAge: SESSION_DAYS * 86400,
  });
  return res;
}

/** Where to go after sign-in: only paths on this site; admins default to /admin, members to /account. */
export const safeNext = (n?: string | null, role: Role = "admin") =>
  n && /^\/(admin|account|investors)(\/|\?|$)/.test(n) && !n.startsWith("//") && (role === "admin" || !n.startsWith("/admin")) ? n : role === "admin" ? "/admin" : "/account";

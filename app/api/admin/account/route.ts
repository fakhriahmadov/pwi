import { z } from "zod";
import { db } from "@/lib/db";
import { hashPassword, passwordProblem } from "@/lib/password";
import { fail, ok, parseBody } from "@/lib/http";
import { withSession } from "@/lib/auth-response";
import { adminFromRequest, roleOf } from "@/lib/accounts";

const schema = z.object({ password: z.string(), confirm: z.string() });

/** Sets the signed-in admin's password (middleware guarantees a session). */
export async function POST(req: Request) {
  const admin = await adminFromRequest(req);
  if (admin instanceof Response) return admin;
  const email = req.headers.get("x-admin-email");
  if (!email) return fail("Please sign in.", 401);
  const { data, error } = await parseBody(req, schema);
  if (error) return error;
  const problem = passwordProblem(data!.password);
  if (problem) return fail(problem);
  if (data!.password !== data!.confirm) return fail("The two passwords don't match.");
  const passwordHash = await hashPassword(data!.password);
  const m = await db.member.update({ where: { email }, data: { passwordHash, sessionVersion: { increment: 1 } } });
  await db.adminUser.deleteMany({ where: { email } }); // the old table is no longer used for this address
  // Keep this device signed in; every other session ends.
  return withSession(ok({ message: "Password saved. Other devices have been signed out." }), email, req, roleOf(m));
}

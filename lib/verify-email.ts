import crypto from "node:crypto";
import { db } from "./db";
import { sha256 } from "./session";
import { sendMail, layout } from "./email";
import { site } from "@/content/site";

/** Emails a one-time link that confirms the address (and signs the person in). Valid for 24 hours. */
export async function sendVerification(email: string, name?: string) {
  const token = crypto.randomBytes(32).toString("base64url");
  await db.loginToken.create({ data: { email, tokenHash: await sha256(token), expiresAt: new Date(Date.now() + 24 * 3600_000) } });
  const link = `${site.url}/api/auth/verify?token=${token}&next=${encodeURIComponent("/account?verified=1")}`;
  await sendMail({
    to: email,
    subject: "Confirm your email address",
    html: layout(`Welcome${name ? `, ${name.split(" ")[0]}` : ""}.`, `<p>Please confirm this is your email address. Your registrations and tickets appear in your account once it is confirmed.</p><p><a href="${link}" style="display:inline-block;background:#0A0A0A;color:#fff;padding:14px 22px;text-decoration:none;font-weight:bold">Confirm my email</a></p><p style="color:#5E5A54;font-size:13px">The link works once and expires in 24 hours. If you didn't create an account, you can ignore this email.</p>`),
  });
}

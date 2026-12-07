import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getEvent, getPass } from "@/lib/events";
import { createCheckout, issueTicket, sendTicketEmail, newTicketCode } from "@/lib/registrations";
import { Prisma } from "@prisma/client";
import { sendMail, layout, esc } from "@/lib/email";
import { adminFromRequest, logActivity } from "@/lib/accounts";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await adminFromRequest(req);
  if (admin instanceof Response) return admin;
  const { id } = await params;
  const action = String((await req.formData()).get("action") || "");
  const back = (q = "done=1") => NextResponse.redirect(new URL(`/admin?${q}`, req.url), 303);

  if (action === "enquiry-done") {
    await db.enquiry.update({ where: { id }, data: { handled: true } });
    return back("tab=enquiries&done=1");
  }
  if (action === "enquiry-delete") {
    await db.enquiry.deleteMany({ where: { id } });
    return back("tab=enquiries&done=1");
  }

  const reg = await db.registration.findUnique({ where: { id } });
  if (!reg) return back("tab=registrations");
  const tab = `tab=registrations&event=${reg.eventSlug}&done=1`;

  if (action === "approve") {
    const e = await getEvent(reg.eventSlug, { includeDrafts: true });
    const pass = e && getPass(e, reg.passId);
    if (pass && pass.priceCents != null && !pass.onRequest) {
      const url = await createCheckout(reg, pass.priceCents);
      await db.registration.update({ where: { id }, data: { status: "APPROVED" } });
      await sendMail({ to: reg.email, subject: `Your place at ${e!.series} ${e!.city}`, html: layout("Your registration is approved.", `<p>Dear ${esc(reg.firstName)},</p><p>We're delighted to confirm your place. Please complete your registration with secure payment:</p><p><a href="${url}" style="display:inline-block;background:#0A0A0A;color:#fff;padding:14px 22px;text-decoration:none;font-weight:bold">Complete registration</a></p><p style="color:#5E5A54;font-size:13px">This link is valid for 24 hours. Reply to this email if you need a new one.</p>`) });
    } else {
      await issueTicket(id); // on-request or free: confirm and issue ticket
    }
    return back(tab);
  }
  if (action === "decline" && reg.status === "PENDING_APPROVAL") {
    const e = await getEvent(reg.eventSlug, { includeDrafts: true });
    const name = e ? `${e.series} ${e.city}` : reg.eventSlug;
    await db.registration.update({ where: { id }, data: { status: "CANCELLED" } });
    await sendMail({ to: reg.email, subject: `Your request — ${name}`, html: layout("Thank you for your interest.", `<p>Dear ${esc(reg.firstName)},</p><p>Thank you for your request to join ${esc(name)}. Places at this summit are very limited, and we’re unable to offer an invitation this time. We’d be glad to keep you informed about future summits and research.</p>`) });
    await logActivity(reg.email, `Invitation request for ${name} declined`);
    return back(tab);
  }
  if (action === "request-approve" && reg.requestType) {
    const e = await getEvent(reg.eventSlug, { includeDrafts: true });
    const name = e ? `${e.series} ${e.city}` : reg.eventSlug;
    if (reg.requestType === "cancel") {
      await db.registration.update({ where: { id }, data: { status: "CANCELLED", requestType: null, requestedAt: null } });
      await sendMail({ to: reg.email, subject: `Cancellation confirmed — ${name}`, html: layout("Your cancellation is confirmed.", `<p>Dear ${esc(reg.firstName)},</p><p>We’ve cancelled your registration for ${esc(name)}. Any refund due under the event terms is on its way.</p>`) });
      await logActivity(reg.email, `Cancellation confirmed for ${name}`);
    } else {
      const to = (reg.transferTo ?? {}) as { name?: string; email?: string };
      const [first, ...rest] = String(to.name ?? "").split(" ");
      const updated = await db.registration.update({ where: { id }, data: { firstName: first || reg.firstName, lastName: rest.join(" ") || reg.lastName, email: (to.email ?? reg.email).toLowerCase(), requestType: null, requestedAt: null, transferTo: Prisma.DbNull, ...(reg.status === "PAID" ? { ticketCode: newTicketCode(), checkedInAt: null } : {}) } });
      await sendMail({ to: reg.email, subject: `Pass transferred — ${name}`, html: layout("Your pass has been transferred.", `<p>Dear ${esc(reg.firstName)},</p><p>Your pass for ${esc(name)} now belongs to ${esc(String(to.name ?? ""))}, who receives a new ticket by email.</p>`) });
      if (updated.status === "PAID") await sendTicketEmail(updated);
      await logActivity(reg.email, `Transfer of the ${name} pass to ${to.name ?? "a colleague"} confirmed`);
    }
    return back(tab);
  }
  if (action === "request-decline" && reg.requestType) {
    await db.registration.update({ where: { id }, data: { requestType: null, requestedAt: null, transferTo: Prisma.DbNull } });
    await logActivity(reg.email, "Your request was declined — the registration stays as it was");
    return back(tab);
  }
  if (action === "checkin") await db.registration.update({ where: { id }, data: { checkedInAt: new Date() } });
  if (action === "cancel") await db.registration.update({ where: { id }, data: { status: "CANCELLED" } });
  if (action === "resend") await sendTicketEmail(reg);
  return back(tab);
}

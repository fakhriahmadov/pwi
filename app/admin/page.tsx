import Link from "next/link";
import type { Metadata } from "next";
import { db, dbConfigured } from "@/lib/db";
import { allEvents } from "@/lib/events";
import { formatEuro } from "@/lib/events";
import { AdminNav } from "./AdminNav";
import { Overview } from "./Overview";
import { frequencyLabel, topicLabel } from "@/lib/newsletter-options";
import { topicLabel as enquiryTopic, TOPICS } from "@/lib/enquiry-topics";
import { DeleteEnquiry } from "./DeleteEnquiry";
import { adminEmails, isAdminEmail } from "@/lib/session";

const metaOf = (m: unknown) => ((m && typeof m === "object" ? m : {}) as { subject?: string; about?: string });

export const metadata: Metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

type SP = Promise<{ tab?: string; event?: string; done?: string; topic?: string }>;
const dt = (d: Date) => d.toISOString().slice(0, 16).replace("T", " ");

export default async function Admin({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (!sp.tab) return <Overview />;
  const tab = sp.tab;
  if (!dbConfigured()) return <section className="admin"><div className="wrap"><p className="notice err">Set DATABASE_URL and run <code>npm run db:push</code> to use the admin area.</p></div></section>;

  const events = await allEvents({ includeDrafts: true });
  const eventSlug = sp.event || events[0]?.slug;
  const [regs, enquiries, subs, members, counts] = await Promise.all([
    tab === "registrations" ? db.registration.findMany({ where: { eventSlug }, orderBy: { createdAt: "desc" }, take: 500 }) : Promise.resolve([]),
    tab === "enquiries" ? db.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 500 }) : Promise.resolve([]),
    tab === "subscribers" ? db.subscriber.findMany({ orderBy: { createdAt: "desc" }, take: 1000 }) : Promise.resolve([]),
    tab === "accounts" ? db.member.findMany({ orderBy: [{ role: "asc" }, { createdAt: "desc" }], take: 1000 }) : Promise.resolve([]),
    Promise.all([
      db.registration.count({ where: { eventSlug, status: "PAID" } }),
      db.registration.aggregate({ where: { eventSlug, status: "PAID" }, _sum: { amountCents: true, quantity: true } }),
      db.registration.count({ where: { eventSlug, OR: [{ status: { in: ["PENDING_APPROVAL", "ENQUIRY"] } }, { requestType: { not: null } }] } }),
      db.enquiry.count({ where: { handled: false } }),
      db.subscriber.count({ where: { confirmedAt: { not: null }, unsubscribed: false } }),
    ]),
  ]);
  const [paidCount, paidSum, toReview, openEnq, subCount] = counts;

  return (
    <section className="admin">
      <div className="wrap stack" style={{ ["--g" as string]: "24px", paddingTop: 40 }}>
        <div className="row between"><h1 className="h2">{({ registrations: "Registrations", enquiries: "Enquiries", subscribers: "Subscribers", accounts: "Accounts" } as Record<string, string>)[tab] ?? "Admin"}<span className="dot">.</span></h1>{sp.done && <span className="notice okay" role="status">Saved.</span>}</div>
        <AdminNav current={tab} />

        {tab === "registrations" && (
          <>
            <div className="row" style={{ ["--g" as string]: "8px" }}>
              {events.map((e) => <Link key={e.slug} className="chip" aria-current={eventSlug === e.slug ? "page" : undefined} href={`/admin?tab=registrations&event=${e.slug}`}>{e.city} {e.date.slice(0, 4)}</Link>)}
            </div>
            <div className="grid" style={{ ["--min" as string]: "200px" }}>
              <div className="fact" style={{ borderColor: "var(--line)" }}><span className="label">Paid registrations</span><span className="fact-big">{paidCount}</span></div>
              <div className="fact" style={{ borderColor: "var(--line)" }}><span className="label">Guests</span><span className="fact-big">{paidSum._sum.quantity ?? 0}</span></div>
              <div className="fact" style={{ borderColor: "var(--line)" }}><span className="label">Revenue</span><span className="fact-big">{formatEuro(paidSum._sum.amountCents ?? 0)}</span></div>
              <div className="fact" style={{ borderColor: "var(--line)" }}><span className="label">To review</span><span className="fact-big">{toReview}</span></div>
            </div>
            <a className="more" href={`/api/admin/export?type=registrations&event=${eventSlug}`}>Export CSV (check-in list) →</a>
            <div className="table-box" style={{ background: "var(--paper)" }}>
              <table className="table" style={{ fontSize: 14, minWidth: 980 }}>
                <thead><tr><th>Date</th><th>Name</th><th>Company</th><th>Pass</th><th>Status</th><th>Ticket</th><th>Actions</th></tr></thead>
                <tbody>
                  {regs.map((r) => (
                    <tr key={r.id}>
                      <td style={{ whiteSpace: "nowrap" }}>{dt(r.createdAt)}</td>
                      <td><b style={{ fontWeight: 500 }}>{r.firstName} {r.lastName}</b><br /><span className="muted">{r.email}</span>{r.phone && <><br /><span className="muted">{r.phone}</span></>}{r.country && <><br /><span className="muted">{r.country}</span></>}{r.linkedin && <><br /><a href={/^https?:/i.test(r.linkedin) ? r.linkedin : `https://${r.linkedin}`} target="_blank" rel="noopener" style={{ fontSize: 13 }}>LinkedIn ↗</a></>}
                        {r.message && <details style={{ marginTop: 6, maxWidth: 340 }}><summary style={{ cursor: "pointer", fontSize: 13 }}>Why they’d like to attend</summary><p style={{ margin: "6px 0 0", fontSize: 13, whiteSpace: "pre-line" }}>{r.message}</p></details>}</td>
                      <td>{r.company}{r.role ? <><br /><span className="muted">{r.role}</span></> : null}</td>
                      <td>{r.passId === "invitation" ? <>Invitation request<br /><span className="muted">{r.quantity === 1 ? "1 person" : `${r.quantity} people`}</span></> : <>{r.passName} × {r.quantity}</>}{r.amountCents ? <><br /><span className="muted">{formatEuro(r.amountCents)}</span></> : null}</td>
                      <td><span className={`pill ${r.status}`}>{r.status.replace("_", " ").toLowerCase()}</span>{r.checkedInAt && <><br /><span className="muted">in {dt(r.checkedInAt)}</span></>}{r.requestType && <><br /><span className="pill" style={{ background: "#FBE9E9", color: "var(--red-dark)", marginTop: 4 }}>{r.requestType === "cancel" ? "Cancellation requested" : `Transfer to ${(r.transferTo as { name?: string } | null)?.name ?? "colleague"}`}</span></>}</td>
                      <td>{r.ticketCode ? <a href={`/tickets/${r.ticketCode}`}>{r.ticketCode}</a> : "—"}</td>
                      <td>
                        <form method="post" action={`/api/admin/registrations/${r.id}`} className="row" style={{ ["--g" as string]: "6px" }}>
                          {r.requestType && <><button className="chip" name="action" value="request-approve">{r.requestType === "cancel" ? "Approve cancellation" : "Approve transfer"}</button><button className="chip" name="action" value="request-decline">Decline request</button></>}
                          {(r.status === "PENDING_APPROVAL" || r.status === "ENQUIRY") && <button className="chip" name="action" value="approve">Approve</button>}
                          {r.status === "PENDING_APPROVAL" && <button className="chip" name="action" value="decline">Decline</button>}
                          {r.status === "PAID" && !r.checkedInAt && <button className="chip" name="action" value="checkin">Check in</button>}
                          {r.status === "PAID" && <button className="chip" name="action" value="resend">Resend ticket</button>}
                          {r.status !== "CANCELLED" && r.status !== "PAID" && r.status !== "PENDING_APPROVAL" && <button className="chip" name="action" value="cancel">Cancel</button>}
                        </form>
                      </td>
                    </tr>
                  ))}
                  {regs.length === 0 && <tr><td colSpan={7} className="muted">No registrations yet.</td></tr>}
                </tbody>
              </table>
            </div>
            <p className="muted" style={{ fontSize: 13 }}>Refunds are made in the Stripe dashboard. Approving a priced pass emails the guest a payment link; approving an “on request” pass marks it confirmed without payment and issues a ticket.</p>
          </>
        )}

        {tab === "enquiries" && (
          <>
            <div className="row between" style={{ ["--g" as string]: "12px", alignItems: "center" }}>
              <div className="row" style={{ ["--g" as string]: "8px" }} aria-label="Filter by category">
                {["all", ...TOPICS.map((t) => t.id).filter((id) => enquiries.some((q) => q.topic === id))].map((id) => {
                  const n = id === "all" ? enquiries.length : enquiries.filter((q) => q.topic === id).length, open = (id === "all" ? enquiries : enquiries.filter((q) => q.topic === id)).filter((q) => !q.handled).length;
                  return <Link key={id} href={id === "all" ? "/admin?tab=enquiries" : `/admin?tab=enquiries&topic=${id}`} className="chip" aria-pressed={(sp.topic ?? "all") === id}>{id === "all" ? "All" : enquiryTopic(id)} {n}{open ? ` · ${open} open` : ""}</Link>;
                })}
              </div>
              <a className="more" href="/api/admin/export?type=enquiries">Export CSV →</a>
            </div>
            <div className="table-box" style={{ background: "var(--paper)" }}>
              <table className="table" style={{ fontSize: 14, minWidth: 900 }}>
                <thead><tr><th>Date</th><th>Topic</th><th>From</th><th>Message</th><th></th></tr></thead>
                <tbody>
                  {enquiries.filter((q) => !sp.topic || q.topic === sp.topic).map((q) => (
                    <tr key={q.id} style={{ opacity: q.handled ? .55 : 1 }}>
                      <td style={{ whiteSpace: "nowrap" }}>{dt(q.createdAt)}</td><td><span className="pill">{enquiryTopic(q.topic)}</span>{metaOf(q.meta).about && <><br /><span className="muted" style={{ fontSize: 13 }}>{metaOf(q.meta).about}</span></>}</td>
                      <td><b style={{ fontWeight: 500 }}>{q.name}</b><br /><a href={`mailto:${q.email}`}>{q.email}</a>{q.company && <><br /><span className="muted">{q.company}</span></>}</td>
                      <td style={{ maxWidth: 480, whiteSpace: "pre-wrap" }}>{metaOf(q.meta).subject && <b style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>{metaOf(q.meta).subject}</b>}{q.message}</td>
                      <td><div className="row" style={{ ["--g" as string]: "6px", flexWrap: "nowrap" }}>{!q.handled && <form method="post" action={`/api/admin/registrations/${q.id}`}><button className="chip" name="action" value="enquiry-done">Mark handled</button></form>}<DeleteEnquiry id={q.id} name={q.name} /></div></td>
                    </tr>
                  ))}
                  {enquiries.length === 0 && <tr><td colSpan={5} className="muted">No enquiries yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === "accounts" && (
          <>
            <p className="muted" style={{ maxWidth: "75ch" }}>Two roles. <b>Admin</b> — the institute’s team: this admin area plus their own account. <b>Member</b> — everyone else: their registrations, tickets, newsletter and settings. Anyone can create a member account; only an admin can give admin access. {adminEmails().join(" and ")} are always admins.</p>
            <div className="table-box" style={{ background: "var(--paper)" }}>
              <table className="table" style={{ fontSize: 14 }}>
                <thead><tr><th>Person</th><th>Role</th><th>Joined</th><th>Last sign-in</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {members.map((m) => {
                    const fixed = isAdminEmail(m.email);
                    return (
                      <tr key={m.id} style={m.status !== "active" ? { opacity: .55 } : undefined}>
                        <td><b style={{ fontWeight: 500 }}>{m.name || "—"}</b><br /><span className="muted">{m.email}</span></td>
                        <td><span className={`pill${fixed || m.role === "admin" ? " PAID" : ""}`}>{fixed || m.role === "admin" ? "Admin" : "Member"}</span></td>
                        <td>{dt(m.createdAt).slice(0, 10)}</td>
                        <td>{m.lastSignIn ? dt(m.lastSignIn) : "—"}{m.method ? <><br /><span className="muted">{m.method}</span></> : null}</td>
                        <td>{m.status}</td>
                        <td>{fixed ? <span className="muted">Set in ADMIN_EMAILS</span> : (
                          <form method="post" action={`/api/admin/accounts/${m.id}`} className="row" style={{ ["--g" as string]: "6px" }}>
                            <button className="chip" name="action" value={m.role === "admin" ? "member" : "admin"}>{m.role === "admin" ? "Make member" : "Make admin"}</button>
                            <button className="chip" name="action" value={m.status === "active" ? "disable" : "enable"}>{m.status === "active" ? "Disable" : "Enable"}</button>
                          </form>
                        )}</td>
                      </tr>
                    );
                  })}
                  {members.length === 0 && <tr><td colSpan={6} className="muted">No accounts yet.</td></tr>}
                </tbody>
              </table>
            </div>
            <p className="muted" style={{ fontSize: 13 }}>A role change takes effect the next time the person signs in.</p>
          </>
        )}

        {tab === "subscribers" && (
          <>
            <div className="row" style={{ ["--g" as string]: "12px 24px" }}><a className="more" href="/api/admin/export?type=subscribers">Export confirmed subscribers (CSV) →</a><Link className="more" href="/admin/newsletter">Newsletter editions →</Link></div>
            <div className="table-box" style={{ background: "var(--paper)" }}>
              <table className="table" style={{ fontSize: 14 }}>
                <thead><tr><th>Email</th><th>How often</th><th>Topics</th><th>Source</th><th>Signed up</th><th>Status</th></tr></thead>
                <tbody>
                  {subs.map((s) => <tr key={s.id}><td>{s.email}{s.name && <><br /><span className="muted">{s.name}</span></>}</td><td>{frequencyLabel(s.frequency)}</td><td>{s.topics.map(topicLabel).join(" · ")}</td><td>{s.source}</td><td>{dt(s.createdAt)}</td><td><span className="pill">{s.unsubscribed ? "unsubscribed" : s.confirmedAt ? "confirmed" : "awaiting confirmation"}</span></td></tr>)}
                  {subs.length === 0 && <tr><td colSpan={6} className="muted">No subscribers yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

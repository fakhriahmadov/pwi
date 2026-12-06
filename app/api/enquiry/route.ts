import { z } from "zod";
import { db, dbConfigured } from "@/lib/db";
import { fail, ok, parseBody, rateLimited } from "@/lib/http";
import { overLimit, clientIp } from "@/lib/accounts";
import { notifyTeam } from "@/lib/registrations";
import { TOPIC_IDS, topicLabel } from "@/lib/enquiry-topics";

const schema = z.object({
  topic: z.enum(TOPIC_IDS),
  name: z.string().min(1, "is required").max(120),
  email: z.email("must be a valid email address"),
  company: z.string().max(160).optional(),
  country: z.string().max(80).optional(),
  message: z.string().max(5000).optional(),
  subject: z.string().max(200).optional(),
  about: z.string().max(80).optional(),
});


export async function POST(req: Request) {
  if (rateLimited(req)) return fail("Too many messages. Please wait a minute and try again.", 429);
  const { data, error } = await parseBody(req, schema);
  if (error) return error;
  const d = data!;
  // Shared across all servers (the per-minute check above only counts on one): stops bots and inbox flooding.
  if ((await overLimit(`enquiry:ip:${clientIp(req)}`, 10, 60 * 60_000)) || (await overLimit(`enquiry:email:${d.email.toLowerCase()}`, 5, 60 * 60_000))) return fail("Too many attempts. Please try again later.", 429);
  const { subject, about, ...rest } = d;
  const meta = subject || about ? { ...(subject ? { subject } : {}), ...(about ? { about } : {}) } : undefined;
  if (dbConfigured()) await db.enquiry.create({ data: { ...rest, email: d.email.toLowerCase(), ...(meta ? { meta } : {}) } });
  await notifyTeam(`${topicLabel(d.topic)} — ${subject || d.name}`, { Category: topicLabel(d.topic), Subject: subject, About: about, Name: d.name, Email: d.email, Organisation: d.company, Country: d.country, Message: d.message });
  return ok({ message: "Thanks — we'll be in touch." });
}

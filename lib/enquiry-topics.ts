/**
 * Every kind of request a visitor can send. All of them are stored and listed in Admin → Enquiries.
 * `form: true` topics are the choices on the Contact page; the others are sent by other forms on the site.
 */
export const TOPICS = [
  { id: "general", label: "General", form: true },
  { id: "move", label: "Moving & introductions", form: true },
  { id: "invest", label: "Investors & fundraising", form: true },
  { id: "partner", label: "Partnership & sponsorship", form: true },
  { id: "press", label: "Press", form: true },
  { id: "speak", label: "Speaking at a summit", form: true },
  { id: "data", label: "Research & data", form: true },
  { id: "report", label: "Report download", form: false },
  { id: "founder", label: "Founder hub profile", form: false },
  { id: "investor", label: "Fund presentation request", form: false },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];
export const TOPIC_IDS = TOPICS.map((t) => t.id) as [TopicId, ...TopicId[]];
export const FORM_TOPICS = TOPICS.filter((t) => t.form);
export const topicLabel = (id: string) => TOPICS.find((t) => t.id === id)?.label ?? id;

/** A link to the Contact page with the category, subject and message filled in (all editable there before sending). */
export function contactHref(p: { topic: TopicId; subject?: string; message?: string; about?: string }): string {
  const q = new URLSearchParams({ topic: p.topic });
  if (p.subject) q.set("subject", p.subject);
  if (p.message) q.set("message", p.message);
  if (p.about) q.set("about", p.about);
  return `/contact?${q.toString()}#form`;
}

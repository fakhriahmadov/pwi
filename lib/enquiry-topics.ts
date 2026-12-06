/**
 * Every kind of request a visitor can send. All of them are stored and listed in Admin → Enquiries.
 * `form: true` topics are the choices on the Contact page; the others are sent by other forms on the site.
 */
export const TOPICS = [
  { id: "general", label: "General", form: true, hint: "Questions about the institute or anything else" },
  { id: "move", label: "Moving & company set-up", form: true, hint: "Lawyers, company-formation partners and founders in 34 countries" },
  { id: "invest", label: "Investors & fundraising", form: true, hint: "Introductions to investors for your round" },
  { id: "partner", label: "Partnership & sponsorship", form: true, hint: "Brand presence and hosted tables at Future. Summit" },
  { id: "press", label: "Press", form: true, hint: "Interviews, quotes and figures for articles" },
  { id: "speak", label: "Speaking at a summit", form: true, hint: "Propose a conversation or a speaker" },
  { id: "data", label: "Research & data", form: true, hint: "Index data, analysis and research collaborations" },
  { id: "report", label: "Report download", form: false, hint: "" },
  { id: "founder", label: "Founder hub profile", form: false, hint: "" },
  { id: "investor", label: "Fund presentation request", form: false, hint: "" },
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

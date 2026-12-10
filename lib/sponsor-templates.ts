/**
 * Suggested sponsor emails, one per kind of receiver, plus two follow-ups.
 * `audience` lists the sponsor categories each one is suggested for (empty = any).
 * {company}, {name}, {country} and {sender} are filled in when the email is sent.
 * They are added to the Email kit once; after that the team edits them there.
 */
export type SuggestedTemplate = { name: string; audience: string[]; subject: string; body: string };

const SIGN = `Best regards,
{sender}
Private Wealth Institute
privatewealth.institute`;

export const SUGGESTED: SuggestedTemplate[] = [
  {
    name: "Country partner — company formation & accounting",
    audience: ["incorporation", "accounting"],
    subject: "Founders setting up in {country} — partner listing for {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub helps founders decide where to incorporate and move: it compares company set-up and running costs, tax and residence routes across 34 countries, and {country} has its own page.

Founders who choose {country} usually ask the same next question: who can set up the company and keep the books? We'd like {company} to be the answer on our {country} page.

What we propose:
• A partner listing on the {country} page, in the company set-up and accounting section, with your logo, a short description and a direct link.
• Introductions: founders who ask us for help in {country} are passed to you.
• A short co-written guide — "Setting up a company in {country}" — published in our Insights and newsletter, with your firm as the named expert.

We keep one or two partners per country and section, so founders see a clear recommendation rather than a directory.

Would you be open to a 20-minute call in the next two weeks?

${SIGN}`,
  },
  {
    name: "Country partner — migration lawyers",
    audience: ["immigration"],
    subject: "Founder visas for {country} — partner listing for {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub compares founder visas and residence routes in 34 countries and ranks them for each founder's situation; {country} has its own page with every route explained.

The step after choosing a country is always the application, and founders ask us whom to trust with it. We'd like to recommend {company}.

What we propose:
• A partner listing on the {country} page, next to the visa routes, with your logo, a short description and a direct link.
• Introductions: founders who ask us for help with residence in {country} are passed to you.
• Expert review: your team checks our {country} visa summary once a year and is credited as reviewer — useful for founders, and visible proof of your expertise.

We keep the number of partners per country small, so a listing carries weight.

Could we set up a short call to see whether this fits?

${SIGN}`,
  },
  {
    name: "Government & startup agencies",
    audience: ["agency"],
    subject: "Presenting {country} to founders — Private Wealth Institute Founder hub",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub helps founders and business owners compare where to build and live: company costs, tax and founder visas across 34 countries, with a page for each country.

{country} is one of them, and we'd like to make sure founders see it the way {company} would present it.

We'd welcome a partnership along these lines:
• Your programmes — founder visa, funding and landing support — featured on the {country} page as the official route, with a link to your team.
• A yearly check of our {country} figures by your team, credited on the page.
• A joint country guide or briefing for our readers and newsletter, and a speaking slot for {country} at Future. Summit Ibiza on 11 June 2027.

This can be a non-commercial partnership; our aim is accurate information and good introductions for founders considering {country}.

Would someone on your team have 20 minutes for a call?

${SIGN}`,
  },
  {
    name: "Accelerators, startup hubs & investors",
    audience: ["accelerator", "investors"],
    subject: "Founders choosing {country} — partnership with {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub helps founders decide where to build and move, comparing company costs, tax and founder visas across 34 countries.

Many of the founders who use it are exactly the people you look for: ambitious, internationally minded and about to choose a base. We'd like to point them to {company}.

What we propose:
• {company} featured on the Founder hub as a recommended programme or investor, with a short description and a link to your applications.
• Cross-promotion: we share your calls for applications with our readers and newsletter; you share the Founder hub with founders weighing up locations.
• An invitation to join a panel at Future. Summit Ibiza on 11 June 2027, which brings together founders, families and investors.

Happy to shape this around your calendar. Would a short call suit you?

${SIGN}`,
  },
  {
    name: "Founder services — banking, payroll, relocation, insurance",
    audience: ["banking", "formation", "payroll", "relocation", "insurance"],
    subject: "Founder hub partnership — {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub helps founders choose where to incorporate and move: it compares company costs, tax and founder visas across 34 countries, and walks them through setting up.

At the point where founders have chosen a country, they need what {company} provides — and today they have to find it themselves.

What we propose:
• A site-wide Founder hub partnership: {company} recommended at the step where founders need it, across all country pages, with your offer and a tracked link.
• An exclusive founder offer that we present to our readers and newsletter subscribers.
• Partner visibility at Future. Summit Ibiza on 11 June 2027.

We work with one partner per service, so {company} would be the recommendation, not one of many.

Would you be open to a 20-minute call to discuss?

${SIGN}`,
  },
  {
    name: "Private banks & wealth managers",
    audience: ["privatebank"],
    subject: "Founders and business owners on the move — partnership with {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. We publish research on private wealth and run the Founder hub, where founders and owners of established companies compare where to live and build — tax, residence and company costs across 34 countries.

Many of them are at a turning point: relocating, selling a business or setting up a holding structure. That is usually when a new banking relationship begins, and we'd like {company} to be part of that conversation.

What we propose:
• Partner of the Founder hub's pages for established founders, with {company} presented as the private-banking partner for {country}.
• A co-authored briefing for our Insights and newsletter — for example on what founders should arrange before and after an exit or a move.
• Partnership at Future. Summit Ibiza on 11 June 2027 — a day with founders, families and investors, with a seat at the table for your team.

I'd be glad to share more detail on a short call. Would that be of interest?

${SIGN}`,
  },
  {
    name: "Advisers — M&A, law & tax, family office",
    audience: ["advisory", "legaltax", "trust"],
    subject: "Content partnership for founders and business owners — {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. We publish research on private wealth and family business and run the Founder hub, which helps founders and owners compare where to live and build across 34 countries.

Our readers face the questions {company} answers every day: selling or passing on a company, structuring a holding, moving the family and the business to another country.

What we propose:
• A content partnership: a co-authored guide or short report — for example on exits, succession or relocating a business owner — published in our Insights and newsletter under your name.
• {company} listed as the recommended adviser on the relevant Founder hub pages.
• A panel or roundtable at Future. Summit Ibiza on 11 June 2027, where founders and families discuss exactly these topics.

Would you be open to a short call to explore which of these fits best?

${SIGN}`,
  },
  {
    name: "Residence & citizenship by investment",
    audience: ["residency"],
    subject: "Residence options for founders — partnership with {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. Our Founder hub compares residence routes and founder visas across 34 countries for founders and business owners deciding where to live.

Investment-based routes are a natural next step for many of our readers, especially owners of established companies and founders after an exit.

What we propose:
• {company} as the Founder hub's partner for residence and citizenship by investment, featured on the relevant country and comparison pages.
• A co-written guide comparing investment routes, published in our Insights and newsletter.
• Partner visibility and a speaking slot at Future. Summit Ibiza on 11 June 2027.

Would you have time for a short call in the coming weeks?

${SIGN}`,
  },
  {
    name: "Business schools & CEO networks",
    audience: ["education", "networks"],
    subject: "Founders, owners and the Private Wealth Institute — partnership with {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. We publish research on private wealth, family business and entrepreneurship, run the Founder hub for founders choosing where to build and live, and host Future. Summit.

Our audiences overlap: founders and owners of growing and established companies. We'd like to explore a partnership with {company}.

Ideas we'd propose:
• A member or alumni benefit: early access to our research and priority invitations to Future. Summit Ibiza on 11 June 2027.
• A joint session or panel at the Summit, led by your faculty or members.
• {company} featured on the Founder hub as a recommended programme or network for founders building their next chapter.

Would you be open to a conversation about what would work for your community?

${SIGN}`,
  },
  {
    name: "Prime property & lifestyle — Future. Summit Ibiza",
    audience: ["realestate", "lifestyle"],
    subject: "Future. Summit Ibiza, 11 June 2027 — partnership with {company}",
    body: `Dear {name},

I'm writing from the Private Wealth Institute. On 11 June 2027 we host Future. Summit Ibiza at Hotel Aguas de Ibiza — one summer day with founders, families and the people shaping the lifestyle economy, on how we live, travel and own.

Our guests are founders and owners of established companies, many of them deciding where to live next. We'd like {company} to be part of the day.

What we propose:
• Partnership of Future. Summit Ibiza, with your brand on the day, a hosted moment or experience for guests, and a place in the programme.
• {company} featured on our Founder hub pages for founders relocating with their families.
• A piece in our Insights and newsletter on living and owning in the places our readers are moving to.

I'd be glad to send the partner programme and talk it through. Would a short call suit you?

${SIGN}`,
  },
  {
    name: "Follow-up — no reply",
    audience: [],
    subject: "Re: Partnership with the Private Wealth Institute",
    body: `Dear {name},

I wanted to follow up on my note last week about a partnership between {company} and the Private Wealth Institute's Founder hub.

If it helps, I'm happy to keep it short: a 15-minute call to show you the hub and hear what would be useful for {company}. If someone else on your team is better placed, I'd be grateful for an introduction.

${SIGN}`,
  },
  {
    name: "After the call — proposal",
    audience: [],
    subject: "Our proposal for {company}",
    body: `Dear {name},

Thank you for your time today. As promised, I've attached our proposal for {company}.

In short:
• What {company} gets: [the listing, content and event elements we discussed]
• Timing: [start date and length]
• Investment: [amount and terms]

I'd suggest we confirm by [date] so we can prepare your listing in time. Please let me know if anything should change.

${SIGN}`,
  },
];

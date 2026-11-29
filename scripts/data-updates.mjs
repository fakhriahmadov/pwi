// One-time content updates to events saved in the database (Admin → Events), applied on deploy after db-sync.
// Each update runs once: a marker row "data-update:<id>" is stored in ContentBlock (kept apart from the event, so
// saving the event in the admin can never make an update run again). Failures are logged and never stop the deploy.
import fs from "node:fs";
import matter from "gray-matter";
import { PrismaClient } from "@prisma/client";

const UPDATES = [
  {
    id: "ibiza-flyer-2026-11",
    slug: "future-summit-ibiza-2027",
    // Programme, times and evening from the A5 flyer (Nov 2026).
    apply(d) {
      const old = Array.isArray(d.programme) ? d.programme : [];
      const speakersOf = (t) => (old.find((o) => o && o.title === t) || {}).speakers || [];
      d.programme = PROGRAMME.map((p) => ({ ...p, speakers: speakersOf(p.title) }));
      d.startTime = "09:00"; d.endTime = "19:40";
      d.eveningTime = "19:00–19:40"; d.eveningTitle = "Sunset Cocktail";
      // Card picture: the Ibiza illustration stored on the site (not the Wix photo), unless one was uploaded in the admin.
      if (!d.cardPhoto || /wixstatic/.test(d.cardPhoto)) d.cardPhoto = "/images/events/ibiza.jpg";
      const s = JSON.stringify(d).replaceAll("followed by sunset networking", "followed by a sunset cocktail").replaceAll("Sunset Networking", "Sunset Cocktail");
      return JSON.parse(s);
    },
  },
  {
    id: "ibiza-register-link-2026-11",
    slug: "future-summit-ibiza-2027",
    // The yellow "Register →" button opens the Weezevent page (editable in Admin → Events → “Register →” button link).
    apply(d) { if (!d.ticketUrl) d.ticketUrl = "https://my.weezevent.com/future-summit-ibiza"; return d; },
  },
  {
    id: "ibiza-leave-behind-2026-11",
    slug: "future-summit-ibiza-2027",
    // 18:00 session "What We Leave Behind": a positive line that matches its themes (only if the old wording is still there).
    apply(d) { for (const x of d.programme || []) if (x && x.detail === "How families preserve wealth without preserving the past") x.detail = "Legacy, art, philanthropy and the environment across generations"; return d; },
  },
  {
    id: "ibiza-how-we-own-2026-11",
    slug: "future-summit-ibiza-2027",
    // "How we own" theme card: a positive line (only if the old wording is still there).
    apply(d) { for (const t of d.themes || []) if (t && t.text === "Luxury, talent and legacy — how families preserve wealth, and pass it on, without preserving the past.") t.text = "Family and legacy — how families grow their wealth and pass it on."; return d; },
  },
  {
    id: "ibiza-wellbeing-2026-11",
    slug: "future-summit-ibiza-2027",
    // 17:15 session renamed "The New Culture of Wellbeing" with the line "Sport, health, beauty" (speakers kept; only if not edited since).
    apply(d) { for (const x of d.programme || []) if (x && x.title === "The New Culture of Sport & Wellbeing") { x.title = "The New Culture of Wellbeing"; if (!x.detail || x.detail === "Performance, community, travel, wellbeing and the new active lifestyle economy") x.detail = "Sport, health, beauty"; } return d; },
  },
  {
    id: "ibiza-how-we-own-2-2026-11",
    slug: "future-summit-ibiza-2027",
    // "How we own" theme card, simpler wording without "luxury" and "talent" (only if not edited since).
    apply(d) { for (const t of d.themes || []) if (t && t.text === "Luxury, talent and legacy — how families grow their wealth and pass it on.") t.text = "Family and legacy — how families grow their wealth and pass it on."; return d; },
  },
  {
    id: "ibiza-breaks-2026-11",
    slug: "future-summit-ibiza-2027",
    // Coffee breaks and lunch are breaks, not conversations ("10 conversations. One day.")
    apply(d) { for (const x of d.programme || []) if (x && /coffee|lunch|break/i.test(x.title || "") && !x.isExtra) x.isBreak = true; return d; },
  },
];

const WIX_IMAGES = {
  "https://static.wixstatic.com/media/29567a_ee328f4f4b9a442c84f4dd884dfb7edd~mv2.png": "/images/partners/fo-strategist.png",
  "https://static.wixstatic.com/media/29567a_64c060e67c714656a4e10e44e48e7fad~mv2.png": "/images/partners/labmaks.png",
  "https://static.wixstatic.com/media/29567a_ff0b31927fc84b58afc44ced3ec75c7b~mv2.png": "/images/partners/vanessium.png",
  "https://static.wixstatic.com/media/29567a_61bebb47073f48f7be6837dd78ab9ecb~mv2.jpg": "/images/events/aguas-de-ibiza.jpg"
};

// Articles kept as files that should also be editable in Admin → Insights right away (same as "Make them editable").
const ARTICLES = ["european-women-billionaires-2026"];
// Articles rewritten in their file that must replace the copy saved in Admin → Insights, once (marker "data-update:article-<id>").
const ARTICLE_REFRESH = [
  { id: "cosmetics-2026-11", slug: "cosmetics-billionaires-covid-test-of-the-beauty-industry" },
  { id: "gaming-2026-11", slug: "entrepreneurship-in-the-gaming-and-casino-industry" },
];

const PROGRAMME = [
  {
    "time": "09:00–09:15",
    "title": "Opening",
    "detail": "Welcome by Vanessium and Family Office Strategist, Main Partner",
    "isExtra": true
  },
  {
    "time": "09:15–10:00",
    "title": "The Founder's Edge",
    "detail": ""
  },
  {
    "time": "10:00–10:45",
    "title": "The Invisible Digital Layer",
    "detail": "AI, SaaS and the technology transforming how we travel, shop and stay"
  },
  {
    "time": "10:45–11:15",
    "title": "Coffee Break & Networking",
    "detail": ""
  },
  {
    "time": "11:15–12:00",
    "title": "What Moves the World",
    "detail": ""
  },
  {
    "time": "12:00–12:45",
    "title": "From Silicon to Cells",
    "detail": ""
  },
  {
    "time": "12:45–13:30",
    "title": "Capital, Wealth & the New Investor",
    "detail": ""
  },
  {
    "time": "13:30–14:30",
    "title": "Summer Lunch",
    "detail": ""
  },
  {
    "time": "14:30–15:15",
    "title": "Places We Live, Places We Return To",
    "detail": "Real estate, hospitality, travel and the new geography of experience"
  },
  {
    "time": "15:15–16:00",
    "title": "Fashion, Beauty & the New Luxury",
    "detail": ""
  },
  {
    "time": "16:00–16:30",
    "title": "Coffee Break & Networking",
    "detail": ""
  },
  {
    "time": "16:30–17:15",
    "title": "Taste of Summer",
    "detail": "Food, hospitality and the businesses shaping how destinations taste"
  },
  {
    "time": "17:15–18:00",
    "title": "The New Culture of Wellbeing",
    "detail": "Sport, health, beauty"
  },
  {
    "time": "18:00–18:45",
    "title": "What We Leave Behind",
    "detail": "Legacy, art, philanthropy and the environment across generations"
  },
  {
    "time": "18:45–19:00",
    "title": "Closing Conversation",
    "detail": "What the day tells us about the future of summer, lifestyle and ownership",
    "isExtra": true
  }
];

if (!process.env.DATABASE_URL) {
  console.log("[data-updates] DATABASE_URL not set — skipping.");
} else if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
  // Vercel also builds a preview for every push, against the same database: only the real deploy may change content.
  console.log(`[data-updates] ${process.env.VERCEL_ENV} build — skipping (content updates run on production deploys only).`);
} else {
  const db = new PrismaClient();
  try {
    for (const u of UPDATES) {
      const key = `data-update:${u.id}`;
      if (await db.contentBlock.findUnique({ where: { key } })) { console.log(`[data-updates] ${u.id}: already applied.`); continue; }
      const row = await db.eventItem.findUnique({ where: { slug: u.slug } });
      if (row) {
        const data = row.data && typeof row.data === "object" ? row.data : {};
        await db.eventItem.update({ where: { slug: u.slug }, data: { data: u.apply(structuredClone(data)) } });
        console.log(`[data-updates] ${u.id}: applied to ${u.slug}.`);
      } else console.log(`[data-updates] ${u.id}: ${u.slug} not in the database (the event file is used) — nothing to change.`);
      await db.contentBlock.create({ data: { key, published: { appliedAt: new Date().toISOString() }, updatedBy: "deploy" } });
    }
    // Email confirmation started in Nov 2026: accounts that already existed keep seeing their registrations.
    if (!(await db.contentBlock.findUnique({ where: { key: "data-update:members-verified-2026-11" } }))) {
      const r = await db.member.updateMany({ where: { emailVerifiedAt: null }, data: { emailVerifiedAt: new Date() } });
      await db.contentBlock.create({ data: { key: "data-update:members-verified-2026-11", published: { appliedAt: new Date().toISOString(), members: r.count }, updatedBy: "deploy" } });
      console.log(`[data-updates] members-verified-2026-11: ${r.count} existing accounts marked as confirmed.`);
    }
    // Venue photo and partner logos used to load from the old Wix site; they are now stored on this site.
    if (!(await db.contentBlock.findUnique({ where: { key: "data-update:wix-images-2026-11" } }))) {
      const swap = (v) => { let s = JSON.stringify(v ?? null); for (const [from, to] of Object.entries(WIX_IMAGES)) s = s.replaceAll(from, to); return JSON.parse(s); };
      let n = 0;
      for (const row of await db.eventItem.findMany()) {
        const next = swap(row.data);
        if (JSON.stringify(next) !== JSON.stringify(row.data)) { await db.eventItem.update({ where: { id: row.id }, data: { data: next } }); n++; }
      }
      for (const row of await db.contentBlock.findMany({ where: { NOT: { key: { startsWith: "data-update:" } } } })) {
        const draft = swap(row.draft), published = swap(row.published);
        if (JSON.stringify(draft) !== JSON.stringify(row.draft ?? null) || JSON.stringify(published) !== JSON.stringify(row.published ?? null)) {
          await db.contentBlock.update({ where: { key: row.key }, data: { draft: draft ?? undefined, published: published ?? undefined } }); n++;
        }
      }
      await db.contentBlock.create({ data: { key: "data-update:wix-images-2026-11", published: { appliedAt: new Date().toISOString(), changed: n }, updatedBy: "deploy" } });
      console.log(`[data-updates] wix-images-2026-11: ${n} saved items now use the site's own copies.`);
    }
    for (const { id, slug } of ARTICLE_REFRESH) {
      const key = `data-update:article-${id}`;
      if (await db.contentBlock.findUnique({ where: { key } })) continue;
      const file = `content/articles/${slug}.md`;
      if (!fs.existsSync(file)) continue;
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      // coverId null: the cover comes from the article file (its existing illustration) until a new one is uploaded in the admin.
      const fields = { title: String(data.title), excerpt: String(data.excerpt ?? ""), topic: String(data.topic ?? "Insights"), author: String(data.author ?? "Private Wealth Institute"), date: String(data.date), body: content.replace(/<!--[\s\S]*?-->/g, "").trim(), status: "published", coverId: null };
      await db.article.upsert({ where: { slug }, update: fields, create: { slug, ...fields } });
      await db.contentBlock.create({ data: { key, published: { appliedAt: new Date().toISOString() }, updatedBy: "deploy" } });
      console.log(`[data-updates] article ${slug}: full article saved in Admin → Insights.`);
    }
    // Cosmetics report: Fakhri Ahmadov as the only author (changes only the author and that sentence, keeping any other admin edits).
    if (!(await db.contentBlock.findUnique({ where: { key: "data-update:cosmetics-author-2026-11" } }))) {
      const row = await db.article.findUnique({ where: { slug: "cosmetics-billionaires-covid-test-of-the-beauty-industry" } });
      if (row) {
        const body = row.body
          .replace("was produced by the Private Wealth Institute in November 2020.", "was produced by the Private Wealth Institute in November 2020, led by Fakhri Ahmadov.")
          .replace(" The authors are Fakhri Ahmadov, Amir Guluzade, Nadir Bakhishov and Zulfiyya Valiyeva.", "");
        await db.article.update({ where: { id: row.id }, data: { author: "Fakhri Ahmadov", body } });
        console.log("[data-updates] cosmetics-author-2026-11: author set to Fakhri Ahmadov.");
      }
      await db.contentBlock.create({ data: { key: "data-update:cosmetics-author-2026-11", published: { appliedAt: new Date().toISOString() }, updatedBy: "deploy" } });
    }
    for (const slug of ARTICLES) {
      if (await db.article.findUnique({ where: { slug } })) { console.log(`[data-updates] article ${slug}: already in Admin → Insights.`); continue; }
      const file = `content/articles/${slug}.md`;
      if (!fs.existsSync(file)) continue;
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      await db.article.create({ data: { slug, title: String(data.title), excerpt: String(data.excerpt ?? ""), topic: String(data.topic ?? "Insights"), author: String(data.author ?? "Private Wealth Institute"), date: String(data.date), body: content.replace(/<!--[\s\S]*?-->/g, "").trim(), status: "published" } });
      console.log(`[data-updates] article ${slug}: added to Admin → Insights (published).`);
    }
  } catch (e) {
    console.error("[data-updates] failed (deploy continues):", e instanceof Error ? e.message : e);
  } finally {
    await db.$disconnect();
  }
}

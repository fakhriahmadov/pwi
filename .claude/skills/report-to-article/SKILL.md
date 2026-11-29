---
name: report-to-article
description: Turn a Private Wealth Institute research report (PDF slides) into a published Insights article on the website, in the house style of "Fathers, Widows and the Rise of European Women's Capital" — written text, charts in the site's style, the PDF as a download at the end, editable in Admin → Insights, and mirrored in the Design prototype. Use when the user shares a report PDF and asks for an article, or asks to rewrite an existing article from its report.
---

# Report → Insights article

Reference articles (read one before writing — they are the style to match):
- `content/articles/european-women-billionaires-2026.md` (the model)
- `content/articles/cosmetics-billionaires-covid-test-of-the-beauty-industry.md`
- `content/articles/entrepreneurship-in-the-gaming-and-casino-industry.md`

## 1. Read the whole report first
Read every page of the PDF (in page ranges). Note each figure, chart value, date, author and source line. Everything in the article must come from the report — no outside facts, no invented numbers. Where a value can only be read off a chart, say "about"/"around" in the text and mark the chart "(approx.)" with the source line "Values read from the report's charts; approximate."

## 2. Decide the basics (ask only if unclear)
- **Existing article?** If the report matches an article that already exists (often a short stub), rewrite that file and keep its slug, so links and search ranking carry over.
- **Cover:** keep the article's existing cover image unless the user asks for a new one. (The user has asked to keep the original covers.)
- **Date:** the report's own date (its figures are from then), not today — unless the user says otherwise.
- **Author:** follow the user. For reports where the user asked, show only "Fakhri Ahmadov" — in the front matter, in "About the report", and in the PDF's authors page (see step 5). Otherwise "Private Wealth Institute".
- **Topic:** reuse an existing topic (e.g. "Industries", "Women & wealth", "Countries").

## 3. Writing style (house style)
Front matter: `image`, `title`, `excerpt` (2 sentences: the striking numbers + what the report covers), `topic`, `date` (YYYY-MM-DD), `read` ("6 min"), `author`.

Structure:
1. **Opening paragraph** — the most striking findings in 2–3 sentences, with numbers.
2. **"These are the headline findings of *Report Title*…"** — what the report is, what it is built on (e.g. Forbes Billionaires lists, years), what it follows.
3. **5–8 sections with `##` headings** — short, plain headings that state the point ("Fathers first", "The richest sets the bar", "Online gaming drives the new wealth"). One chart after the section it supports.
4. **`## What it means for owners and families`** — "Three conclusions stand out. First, … Second, … Third, …"
5. **`## About the report`** — full report title in italics, who produced it and when, what it covers, the authors.
6. **`**[Download the full report (PDF, N pages)](/reports/<file>.pdf)** — …`** — only here, at the very end, never earlier.
7. "For questions about the data, or to discuss the report, write to [info@privatewealth.institute](mailto:info@privatewealth.institute)."

Language: plain British English, short sentences, no jargon or hype. Numbers as `$171bn`, `$6.9bn`, `3.6%`, "4 of 43", "one in five". Names with their company and country the first time. About 900–1,300 words.

Images: `![alt](/images/articles/<prefix>-<year>-<name>.png)` — the alt text spells out every value in the chart (it is read by screen readers and search engines).

## 4. Charts
Copy `scripts/charts-example.js`, change `SRC` (report title, publisher, month/year, "based on Forbes Billionaires.") and the `pages` object, then run `node <copy>.js`. It writes 2x PNGs to `public/images/articles/` using the site's fonts and colours.
- Helpers: `bars()` one value per row, `groups()` several years per item, `lineChart()` trends with labels at the line ends, `stacked()` parts of a whole; the country chart pattern shows "2000 → 2020" as two thin bars per row.
- Each chart: red kicker, a headline that states the finding ("Divorce is three times more common"), a one-line subtitle with units, the source line.
- Ink bars, **one red highlight** for the point the headline makes, stone/sand for earlier years. No pies, no dual axes.
- 5–7 charts per article. Look at every chart (open the PNG) before using it; check totals add up.

## 5. The PDF
Copy it to `public/reports/<short-name>-<year>.pdf` (`chmod 644`). If the user wants only certain authors shown, edit the authors page with PyMuPDF (`pip install pymupdf`): find the paragraphs with `page.get_text('blocks')`, cover them with `add_redact_annot(rect, fill=(1,1,1))`, also turn "Authors" into "Author" (heading and the breadcrumb at the top) by redacting the last "s", then `apply_redactions()` and save. Render the page to PNG and look at it.

## 6. Editable in Admin → Insights
In `scripts/data-updates.mjs`:
- a **new** article file → add its slug to `ARTICLES` (copied into the admin once, if not there);
- a **rewritten** existing article → add `{ id: "<name>-<yyyy-mm>", slug }` to `ARTICLE_REFRESH` (replaces the admin copy once, and clears an uploaded cover so the file's cover is used).
Test locally against the test database: `DATABASE_URL=postgresql://pwi:pwi@localhost:5432/pwi_test node scripts/data-updates.mjs`.

## 7. Check, commit, prototype
- Build and look at the article on desktop (1440), tablet (820) and phone (iPhone 13): no sideways scrolling, all images load, download link at the end.
- Commit and push to `website-rebuild`. **Deploy only when the user says "deploy".**
- Keep the Design prototype identical: upload the charts and PDF as artifact assets, replace the article's entry in every prototype page that carries the article list (`var ART`), with the full body, image links swapped for the asset URLs, short image captions, and the bold download link made plain (the prototype's markdown can't render a bold link). Bump the `pwi-demo-articles-vN` storage key, then publish.

## 8. Report back in plain language
What was added, screenshots, what to check (approximate values, date, what the downloadable PDF exposes, e.g. personal emails/phone numbers), and that it goes live on "deploy".

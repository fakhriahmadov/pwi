/**
 * Founder hub data: residence routes, costs and taxes for each country.
 * INDICATIVE figures (euros, headline rates). The pages say so; check each country with legal partners and update here.
 * inv: investment usually expected · fee: government fee per person · setup: company set-up + legal · acct: accounting per year
 * cit: company tax % (retained: only on profit paid out) · div: dividend tax % · prYears / citYears: 0 = from the start, 99 = no path
 * stayDays: days a year you must live there (0 = no minimum) · cost: Founder hub cost calculator inputs
 */
export type AltRoute = {
  type: string; name: string; inv: number; prYears: number; open: boolean; note: string; stay: string; stayDays: number;
  /** Full detail, shown like the main route when present */
  invNote?: string; fee?: number; time?: string; valid?: string; renew?: string; pr?: string; need?: string[];
};
export type Country = {
  name: string; route: string; who: string; inv: number; invNote: string; fee: number; setup: number; acct: number; time: string; valid: string; pr: string;
  cit: number; retained?: boolean; pit: string; div: number; need: string[]; pros: string[]; cons: string[];
  renew: string; stay: string; stayDays: number; citizen: string; citYears: number; dual: string; lang: string;
  prYears: number; english: boolean; eu: boolean; alts: AltRoute[]; region?: string; routeType?: string;
  cost: { inc: number; legal: number; office: number; acct: number; pay: number; permit: string; family: string; market: string };
};
export const reviewed = "December 2026";
export const countries: Country[] = [
 {
  "name": "Portugal",
  "route": "Startup Visa",
  "who": "For non-EU founders whose innovative company is accepted by a certified Portuguese incubator.",
  "inv": 0,
  "invNote": "No fixed minimum",
  "fee": 300,
  "setup": 3500,
  "acct": 2400,
  "time": "Visa 2–4 months; the residence card can take 6–12 months",
  "valid": "2 years, renewable",
  "pr": "After 5 years",
  "cit": 19,
  "pit": "48%",
  "div": 28,
  "need": [
   "An innovative business plan",
   "Acceptance by a certified incubator and a declaration from IAPMEI",
   "Means to support yourself while you build"
  ],
  "pros": [
   "EU market access",
   "Company tax cut to 19% in 2026 (15% on the first €50,000 for small companies)",
   "Growing founder scene in Lisbon and Porto"
  ],
  "cons": [
   "Long waits for residence cards at the immigration agency (AIMA)",
   "Top personal tax of 48%, plus a surcharge of up to 5% on high incomes",
   "Citizenship now takes 10 years for most nationalities (since May 2026)"
  ],
  "renew": "Business still active; taxes and social security paid",
  "stay": "Absences of up to 6 months in a row",
  "stayDays": 183,
  "citizen": "After 10 years (7 for EU and Portuguese-speaking countries)",
  "citYears": 10,
  "dual": "Yes",
  "lang": "Portuguese A2 for citizenship",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "D2 visa for entrepreneurs and independent professionals",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For freelancers and owners of a small business; show income or a business plan and savings",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "No fixed amount: savings for a year (about €11,000) and money to start the business",
    "fee": 280,
    "time": "Visa 2–3 months, then a residence appointment (often slow)",
    "valid": "Visa 4 months, then a 2-year residence permit, renewable for 3",
    "renew": "Business still active; taxes and social security paid",
    "need": [
     "A business plan, a Portuguese company or self-employed registration",
     "Savings of about 12 × the minimum wage",
     "Clean criminal record, accommodation and health insurance"
    ]
   },
   {
    "type": "Investment",
    "name": "Golden Visa (investment funds)",
    "inv": 500000,
    "prYears": 5,
    "open": true,
    "note": "€500,000 in a Portuguese investment fund (real estate no longer qualifies); 7 days in the first year, then 14 days every 2 years",
    "stay": "About 7 days a year",
    "stayDays": 7,
    "invNote": "€500,000 in a qualifying Portuguese investment fund, kept for 5 years",
    "fee": 6600,
    "time": "Often 1–2 years because of backlogs",
    "valid": "2 years, then renewed for 3",
    "renew": "Investment kept and minimum stay met",
    "need": [
     "€500,000 in a qualifying fund (not real estate)",
     "Clean criminal record and health insurance",
     "7 days in Portugal in year one, then 14 days every 2 years"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Income from clients abroad of about 4× the Portuguese minimum wage (around €3,700 a month)",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of about €3,700 a month (4 × the minimum wage)",
    "fee": 280,
    "time": "Visa 2–3 months, then a residence appointment",
    "valid": "Visa 4 months, then a 2-year residence permit, renewable for 3",
    "renew": "Remote income kept",
    "need": [
     "Work contract or clients outside Portugal for at least 3 months",
     "Average income of about €3,700 a month",
     "Accommodation and health insurance"
    ]
   },
   {
    "type": "Passive income",
    "name": "D7 visa",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Stable passive income (pensions, rents, dividends) of at least the Portuguese minimum wage",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; passive income of at least the minimum wage (about €920 a month), plus 50% for a spouse and 30% per child",
    "fee": 280,
    "time": "Visa 2–3 months, then a residence appointment",
    "valid": "Visa 4 months, then a 2-year residence permit, renewable for 3",
    "renew": "Passive income kept",
    "need": [
     "Proof of passive income for the last 6 months",
     "Savings of about a year's minimum wage, often requested",
     "Accommodation in Portugal and health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 400,
   "legal": 3100,
   "office": 1200,
   "acct": 2400,
   "pay": 300,
   "permit": "Startup Visa · 2 years, renewable",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Spain",
  "route": "Startup visa (Startup Law)",
  "who": "For founders of innovative, scalable companies approved under Spain’s Startup Law.",
  "inv": 0,
  "invNote": "No fixed minimum; ENISA must approve the business plan",
  "fee": 300,
  "setup": 4000,
  "acct": 3000,
  "time": "1–3 months",
  "valid": "3 years when applying in Spain (1-year visa from a consulate), renewable for 2",
  "pr": "After 5 years",
  "cit": 15,
  "pit": "47%",
  "div": 30,
  "need": [
   "A favourable report from ENISA on your innovative, scalable business",
   "A business plan for the Spanish company",
   "Health insurance, enough money to live on and a clean record"
  ],
  "pros": [
   "15% company tax for new startups in their first 4 profitable years",
   "Family can join you",
   "High quality of life"
  ],
  "cons": [
   "High employment costs",
   "Regional differences in rules and tax",
   "Top personal tax around 47%, and up to 30% on dividends"
  ],
  "renew": "Company still meets startup criteria; taxes paid",
  "stay": "Live mainly in Spain",
  "stayDays": 183,
  "citizen": "After 10 years (2 for Latin Americans)",
  "citYears": 10,
  "dual": "Limited",
  "lang": "Spanish A2 and culture test",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Residence for self-employed work",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Business plan approved by a professional body, and enough money to start",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "Enough to start the business, as shown in the business plan",
    "fee": 160,
    "time": "1–3 months for the visa and work authorisation",
    "valid": "1 year, then a 4-year renewal",
    "renew": "Business active; taxes and social security paid",
    "need": [
     "Business plan approved by a professional body (such as ATA or a chamber)",
     "Qualifications or licences the activity needs",
     "Savings to live and start; clean criminal record"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Income from clients abroad of about twice the Spanish minimum wage (around €2,850 a month)",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of about €2,850 a month (twice the minimum wage)",
    "fee": 150,
    "time": "About 20 working days if applying in Spain; 1–2 months through a consulate",
    "valid": "1 year from a consulate, 3 years if applying in Spain; renewable for 2",
    "renew": "Remote income kept; no more than 20% from Spanish clients",
    "need": [
     "Work for employers or clients outside Spain for at least 3 months",
     "A degree or 3 years' experience",
     "Income of about €2,850 a month; clean criminal record"
    ]
   },
   {
    "type": "Passive income",
    "name": "Non-lucrative visa",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Passive income of about 4× Spain’s IPREM index (around €2,400 a month); you may not work",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; about €28,800 a year in income or savings, plus about €7,200 per relative",
    "fee": 100,
    "time": "1–3 months through a consulate",
    "valid": "1 year, then longer renewals",
    "renew": "Funds kept; at least 183 days a year in Spain",
    "need": [
     "Income or savings of about €28,800 a year",
     "Private Spanish health insurance with no co-payments",
     "Clean criminal record and a medical certificate"
    ]
   },
   {
    "type": "Investment",
    "name": "Golden Visa (property and investment)",
    "inv": 500000,
    "prYears": 5,
    "open": false,
    "note": "Closed to new applicants on 3 April 2025",
    "stay": "No minimum stay",
    "stayDays": 0
   }
  ],
  "cost": {
   "inc": 600,
   "legal": 3400,
   "office": 1500,
   "acct": 3000,
   "pay": 400,
   "permit": "Startup visa · 3 years, renewable",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "United Kingdom",
  "route": "Innovator Founder visa",
  "who": "For founders with an innovative, viable and scalable business idea endorsed by an approved body.",
  "inv": 0,
  "invNote": "No fixed minimum; endorsement fee £1,000 plus £500 for each progress check",
  "fee": 5200,
  "setup": 3200,
  "acct": 3500,
  "time": "3–8 weeks",
  "valid": "3 years",
  "pr": "After 3 years (kept for founders under the 2026 settlement rules)",
  "cit": 25,
  "pit": "45%",
  "div": 39,
  "need": [
   "Endorsement from an approved endorsing body",
   "An original business you will run",
   "English at B2 level"
  ],
  "pros": [
   "Settlement after 3 years, still the fastest route under the new settlement rules",
   "Deep pool of investors and talent",
   "English law and courts"
  ],
  "cons": [
   "Endorsement can be hard to get",
   "Visa fee about £1,360 plus a health surcharge of about £1,035 a year per person",
   "High company and dividend tax (dividends up to 39.35%)"
  ],
  "renew": "Endorsing body checks your progress",
  "stay": "For settlement: under 180 days away in any 12 months",
  "stayDays": 183,
  "citizen": "About 5–6 years",
  "citYears": 6,
  "dual": "Yes",
  "lang": "English B1 and Life in the UK test",
  "prYears": 3,
  "english": true,
  "eu": false,
  "alts": [
   {
    "type": "Talent",
    "name": "Global Talent visa",
    "inv": 0,
    "prYears": 3,
    "open": true,
    "note": "For leaders or rising stars in digital tech, research, academia or the arts, endorsed by an approved UK body (such as the Royal Academy of Engineering or the British Academy)",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; you need an endorsement or a major prize",
    "fee": 900,
    "time": "Endorsement 1–2 months, then visa about 3 weeks",
    "valid": "Up to 5 years at a time, renewable",
    "renew": "Still working in your field",
    "pr": "After 3 years for most endorsed applicants (5 for some)",
    "need": [
     "Endorsement from an approved body, or a recognised prize",
     "Evidence of your track record (publications, products, awards, letters)",
     "Health surcharge of about £1,035 (€1,200) a year, paid upfront"
    ]
   },
   {
    "type": "Talent",
    "name": "High Potential Individual visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For graduates of top-ranked universities outside the UK in the last 5 years; you can work, freelance or start a company",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; about £1,270 (€1,500) in savings",
    "fee": 1050,
    "time": "About 3 weeks",
    "valid": "2 years (3 with a PhD); cannot be extended",
    "renew": "Cannot be renewed: switch to another visa such as Skilled Worker or Global Talent",
    "pr": "No path on its own",
    "need": [
     "A degree from a university on the Global Universities List, earned in the last 5 years",
     "English at level B1",
     "Savings of about £1,270 and the health surcharge paid upfront"
    ]
   },
   {
    "type": "Investment",
    "name": "Investor visa",
    "inv": 2000000,
    "prYears": 5,
    "open": false,
    "note": "Closed in February 2022",
    "stay": "Live mainly in the UK",
    "stayDays": 183
   }
  ],
  "cost": {
   "inc": 60,
   "legal": 3140,
   "office": 600,
   "acct": 3500,
   "pay": 400,
   "permit": "Innovator Founder · 3 years; health surcharge included in the fee",
   "family": "Can join you",
   "market": "United Kingdom"
  }
 },
 {
  "name": "Ireland",
  "route": "Start-up Entrepreneur Programme",
  "who": "For founders of innovative, high-potential companies with funding behind them.",
  "inv": 50000,
  "invNote": "€50,000 in funding (€30,000 for each extra co-founder)",
  "fee": 300,
  "setup": 2500,
  "acct": 3000,
  "time": "3–6 months",
  "valid": "2 years (Stamp 4), then 3",
  "pr": "After 5 years",
  "cit": 12.5,
  "pit": "40%",
  "div": 52,
  "need": [
   "€50,000 in funding from any source (€30,000 for each extra co-founder)",
   "An innovative business able to reach about 10 jobs and €1 million in sales within 3–4 years",
   "Apply from outside Ireland"
  ],
  "pros": [
   "12.5% company tax",
   "English-speaking, common-law country",
   "European base of many tech firms"
  ],
  "cons": [
   "Dividends taxed at about 52% (income tax, USC and social insurance)",
   "Very expensive housing",
   "Funding and job targets up front"
  ],
  "renew": "Business plan targets met; jobs created",
  "stay": "Live in Ireland",
  "stayDays": 183,
  "citizen": "After 5 years (in the last 9)",
  "citYears": 5,
  "dual": "Yes",
  "lang": "No language test",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Talent",
    "name": "Critical Skills permit",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For skilled professionals with a job offer in a listed shortage role (tech, engineering, health, finance); family can join and work",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about €40,900 (with a degree) or €68,900",
    "fee": 1300,
    "time": "About 1–2 months for the permit, then a visa if needed",
    "valid": "2 years, then Stamp 4 (no permit needed) renewed for up to 5",
    "renew": "After 2 years move to Stamp 4 if still employed",
    "pr": "Long-term residence after 5 years",
    "need": [
     "A 2-year job offer in a Critical Skills role",
     "A relevant degree, or experience at the higher salary",
     "€1,000 permit fee plus €300 for the residence card"
    ]
   },
   {
    "type": "Passive income",
    "name": "Stamp 0 (independent means)",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For people with their own income who want to live in Ireland without working",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least €50,000 a year per person, plus savings for emergencies",
    "fee": 360,
    "time": "About 2–3 months for the visa",
    "valid": "1 year, renewable",
    "renew": "Income and private health insurance kept",
    "need": [
     "Income of at least €50,000 a year per person",
     "Savings to cover any large unexpected costs",
     "Private health insurance; no work and no public funds"
    ]
   },
   {
    "type": "Investment",
    "name": "Immigrant Investor Programme",
    "inv": 1000000,
    "prYears": 5,
    "open": false,
    "note": "Closed to new applicants in February 2023",
    "stay": "No minimum stay",
    "stayDays": 0
   }
  ],
  "cost": {
   "inc": 100,
   "legal": 2400,
   "office": 1200,
   "acct": 3000,
   "pay": 400,
   "permit": "Start-up Entrepreneur Programme · 2 years, then 3",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Netherlands",
  "route": "Startup visa",
  "who": "For founders of innovative companies working with an approved Dutch facilitator.",
  "inv": 0,
  "invNote": "No fixed minimum; approved facilitator",
  "fee": 423,
  "setup": 3000,
  "acct": 3000,
  "time": "Up to 90 days",
  "valid": "1 year, then self-employed permit",
  "pr": "After 5 years",
  "cit": 25.8,
  "pit": "49.5%",
  "div": 31,
  "need": [
   "A mentor agreement with an approved facilitator",
   "An innovative product or service",
   "Enough money to live on"
  ],
  "pros": [
   "English is the business language",
   "Company tax 19% on the first €200,000 of profit",
   "Active investor scene in Amsterdam"
  ],
  "cons": [
   "Housing shortage and high rents",
   "First permit lasts only one year",
   "High personal tax (49.5%) and dividend tax up to 31%"
  ],
  "renew": "Facilitator agreement, then points test as self-employed",
  "stay": "Main residence in the Netherlands",
  "stayDays": 183,
  "citizen": "After 5 years (plans to extend this are under discussion)",
  "citYears": 5,
  "dual": "Limited",
  "lang": "Dutch A2 civic integration",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Self-employed permit",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For freelancers and business owners whose work serves a Dutch economic interest; scored on a points test. US citizens can use the easier DAFT route instead",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "No fixed amount (DAFT for US citizens: at least €4,500 in a Dutch business)",
    "fee": 430,
    "time": "About 3–6 months (the points test is assessed by the Netherlands Enterprise Agency)",
    "valid": "2 years, then renewable for 5",
    "renew": "Business still active and earning enough to live on",
    "need": [
     "At least 90 points on the test: experience, business plan and value for the Netherlands",
     "Registration with the Dutch Chamber of Commerce",
     "Required licences and enough income from the business"
    ]
   },
   {
    "type": "Talent",
    "name": "Highly skilled migrant permit",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For employees hired by a recognised Dutch sponsor; family can join and work; the 30% tax ruling may apply",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about €5,940 a month (€4,360 under 30) in 2026",
    "fee": 430,
    "time": "About 2–4 weeks (the employer applies)",
    "valid": "As long as the job contract, up to 5 years",
    "renew": "Job with a recognised sponsor at the current salary threshold",
    "need": [
     "Job offer from an IND-recognised sponsor",
     "Salary above the 2026 threshold for your age",
     "Valid passport; family members apply with you"
    ]
   }
  ],
  "cost": {
   "inc": 400,
   "legal": 2600,
   "office": 1500,
   "acct": 3000,
   "pay": 400,
   "permit": "Startup visa · 1 year, then self-employed",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Belgium",
  "route": "Professional card for the self-employed",
  "who": "For non-EU founders whose business adds economic value in Belgium.",
  "inv": 0,
  "invNote": "No fixed minimum; the business must add economic value",
  "fee": 320,
  "setup": 3000,
  "acct": 3500,
  "time": "2–4 months",
  "valid": "Usually 2 years in Flanders, up to 5 in Brussels; renewable",
  "pr": "After 5 years",
  "cit": 25,
  "pit": "50%",
  "div": 30,
  "need": [
   "A professional card from the region (Flanders, Brussels or Wallonia)",
   "A business plan showing economic value for Belgium",
   "Clean record, health insurance and enough money to live on"
  ],
  "pros": [
   "EU capital with institutions and headquarters",
   "20% company tax on the first €100,000 for small companies",
   "Dividend tax can drop to 15% for small companies (VVPRbis)"
  ],
  "cons": [
   "Very high personal tax (50%)",
   "Slow professional-card process",
   "Rules differ by region"
  ],
  "renew": "Business still meets the professional-card conditions",
  "stay": "Main residence in Belgium",
  "stayDays": 183,
  "citizen": "After 5 years, with a language, integration and work requirement",
  "citYears": 5,
  "dual": "Yes",
  "lang": "Dutch, French or German A2",
  "prYears": 5,
  "english": true,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates with a highly qualified job offer; family can join; after 2 years you can move within the EU more easily",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of about €57,000 (Brussels) to €64,000–€69,000 (Flanders, Wallonia) a year in 2026",
    "fee": 370,
    "time": "About 1–3 months (regional work approval, then the residence card)",
    "valid": "Up to 3 years (4 in some regions), renewable",
    "renew": "Same or similar job at the current salary threshold",
    "need": [
     "A degree (or equivalent experience in IT)",
     "Job offer of at least 1 year at the regional salary threshold",
     "Application through the employer to the regional authority"
    ]
   }
  ],
  "cost": {
   "inc": 1000,
   "legal": 2000,
   "office": 1500,
   "acct": 3500,
   "pay": 500,
   "permit": "Professional card · €140 to apply, plus €90 for each year of validity",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Luxembourg",
  "route": "Residence for the self-employed",
  "who": "For founders who run their own business with a Luxembourg business licence.",
  "inv": 12000,
  "invNote": "SARL needs €12,000 share capital",
  "fee": 80,
  "setup": 4000,
  "acct": 4000,
  "time": "2–4 months",
  "valid": "3 years",
  "pr": "After 5 years",
  "cit": 23.9,
  "pit": "42%",
  "div": 23,
  "need": [
   "A business licence",
   "Share capital and a business plan",
   "Enough income to live on"
  ],
  "pros": [
   "Europe’s finance and fund hub",
   "Multilingual, international workforce",
   "High incomes"
  ],
  "cons": [
   "Very high cost of living",
   "Small home market",
   "Expensive housing"
  ],
  "renew": "Business licence active; income sufficient",
  "stay": "Main residence in Luxembourg",
  "stayDays": 183,
  "citizen": "After 5 years",
  "citYears": 5,
  "dual": "Yes",
  "lang": "Luxembourgish test (speaking A2, listening B1) and a civics course",
  "prYears": 5,
  "english": true,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates (or IT specialists with 3 years' experience) with a skilled job offer; family can join and work",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about €65,650 a year (from March 2026)",
    "fee": 160,
    "time": "About 1–2 months for the temporary authorisation, then the residence card",
    "valid": "Up to 4 years (or the contract length + 3 months), renewable",
    "renew": "Job at the current salary threshold",
    "pr": "After 5 years (time in other EU Blue Card countries can count)",
    "need": [
     "Job offer of at least 6 months at the salary threshold",
     "A degree, or 3 years of IT experience",
     "Declaration of arrival and medical check after you arrive"
    ]
   },
   {
    "type": "Investment",
    "name": "Residence permit for investors",
    "inv": 500000,
    "prYears": 5,
    "open": false,
    "note": "Closed to new applications and renewals from 5 December 2026",
    "stay": "Live there",
    "stayDays": 183
   }
  ],
  "cost": {
   "inc": 1500,
   "legal": 2500,
   "office": 2500,
   "acct": 4000,
   "pay": 600,
   "permit": "Self-employed residence · 3 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Germany",
  "route": "Residence for self-employment",
  "who": "For founders whose business serves an economic interest or regional need in Germany.",
  "inv": 12500,
  "invNote": "GmbH needs €25,000 share capital (half paid in)",
  "fee": 100,
  "setup": 3500,
  "acct": 4000,
  "time": "1–3 months",
  "valid": "Up to 3 years",
  "pr": "After 3 years",
  "cit": 30,
  "pit": "45%",
  "div": 26,
  "need": [
   "A viable business plan and financing",
   "Positive opinion from local business bodies",
   "Health insurance"
  ],
  "pros": [
   "Largest economy in the EU",
   "Berlin and Munich ecosystems",
   "Settlement possible after 3 years"
  ],
  "cons": [
   "Administration largely in German",
   "High company tax (about 30%), cut step by step from 2028",
   "Slow appointments at immigration offices"
  ],
  "renew": "Business successful; income covers your living",
  "stay": "Absences over 6 months can end the permit",
  "stayDays": 183,
  "citizen": "After 5 years (3-year fast track ended in 2025)",
  "citYears": 5,
  "dual": "Yes",
  "lang": "German B1",
  "prYears": 3,
  "english": false,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Self-employed",
    "name": "Residence for freelancers (Freiberufler)",
    "inv": 0,
    "prYears": 3,
    "open": true,
    "note": "For liberal professions such as IT, consulting, design, writing and teaching, working for your own clients",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; enough income from clients to live on (letters of intent help)",
    "fee": 175,
    "time": "1–3 months for the visa, longer in big cities",
    "valid": "Up to 3 years, renewable",
    "renew": "Freelance work still paying your living costs and taxes",
    "pr": "After 3 years with a successful business (otherwise 5)",
    "need": [
     "Letters of intent or contracts from German clients",
     "Professional qualification or licence for your field",
     "Health insurance; a pension plan if you are over 45"
    ]
   },
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 2,
    "open": true,
    "note": "For university graduates (or IT specialists with 3 years' experience) with a skilled job offer; family can join and work",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least €50,700 a year (2026; €45,934 in shortage jobs and for new graduates)",
    "fee": 175,
    "time": "About 1–3 months (faster with the employer's fast-track procedure)",
    "valid": "Up to 4 years, renewable",
    "renew": "Job at the current salary threshold",
    "pr": "After 21 months with German B1, or 27 months with A1",
    "need": [
     "A recognised degree, or 3 years of IT experience",
     "Job offer at the salary threshold",
     "Health insurance"
    ]
   },
   {
    "type": "Talent",
    "name": "Opportunity Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Points-based visa to come to Germany and look for a job, with part-time work and trial jobs allowed",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; about €1,100 a month in savings or a blocked account",
    "fee": 75,
    "time": "About 1–3 months",
    "valid": "Up to 1 year; then switch to a work permit or Blue Card",
    "renew": "Cannot be renewed as a job search; switch once you find work",
    "pr": "Not directly: counts once you switch to a work permit",
    "need": [
     "A recognised qualification, or 6 points (education, experience, languages, age, ties to Germany)",
     "German at A1 or English at B2",
     "Proof of funds and health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 1000,
   "legal": 2500,
   "office": 1500,
   "acct": 4000,
   "pay": 500,
   "permit": "Self-employment permit · up to 3 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "France",
  "route": "French Tech Visa (Talent permit)",
  "who": "For founders whose project a recognised French incubator or public body confirms as innovative.",
  "inv": 0,
  "invNote": "No fixed minimum once your project is recognised as innovative",
  "fee": 225,
  "setup": 3000,
  "acct": 3500,
  "time": "1–2 months",
  "valid": "Up to 4 years",
  "pr": "After 5 years",
  "cit": 25,
  "pit": "45%",
  "div": 31,
  "need": [
   "Recognition that your project is innovative (incubator or public body)",
   "Means of at least the minimum wage (about €21,900 a year)",
   "A real and serious business project"
  ],
  "pros": [
   "Family included in the permit",
   "Station F and the Paris ecosystem",
   "Strong public startup funding"
  ],
  "cons": [
   "High employer social charges",
   "Administration largely in French",
   "High personal tax"
  ],
  "renew": "Company active and project progressing",
  "stay": "Main residence in France (6+ months a year)",
  "stayDays": 183,
  "citizen": "After 5 years",
  "citYears": 5,
  "dual": "Yes",
  "lang": "French B2 and a civic exam for citizenship",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Startup",
    "name": "Talent permit — business creator",
    "inv": 30000,
    "prYears": 5,
    "open": true,
    "note": "For founders starting a real business in France with a degree or solid experience; now called “talent – project holder”",
    "stay": "Main residence in France",
    "stayDays": 183,
    "invNote": "At least €30,000 put into your own business",
    "fee": 325,
    "time": "About 2–4 weeks for the visa, then 2–3 months for the card",
    "valid": "Up to 4 years, renewable",
    "renew": "The business is running and pays you at least the minimum wage",
    "need": [
     "Business plan for a real and serious project",
     "Master’s degree or 5 years of experience at that level",
     "Proof of the €30,000 investment",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Self-employed",
    "name": "Residence permit for entrepreneurs and liberal professions",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For people running a business or working as a freelancer who do not qualify for a talent permit",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; the activity must pay you at least the French minimum wage (about €21,600 a year)",
    "fee": 325,
    "time": "About 1–3 months, including the business review",
    "valid": "1 year at first, then a multi-year card of up to 4 years",
    "renew": "Proof the business is viable and pays you at least the minimum wage",
    "need": [
     "Business plan and financial forecast",
     "Company registration or professional licence",
     "Enough money to live on until the business pays",
     "Health insurance"
    ]
   },
   {
    "type": "Investment",
    "name": "Talent permit — investor",
    "inv": 300000,
    "prYears": 5,
    "open": true,
    "note": "For people who invest directly in a French company and create or keep jobs there",
    "stay": "Main residence in France",
    "stayDays": 183,
    "invNote": "€300,000 directly into fixed assets of a French company, yourself or through a company you own",
    "fee": 325,
    "time": "About 2–4 weeks for the visa, then 2–3 months for the card",
    "valid": "Up to 4 years, renewable",
    "renew": "Investment kept and the job promise met",
    "need": [
     "Proof of the €300,000 investment",
     "Commitment to create or keep jobs in France within 4 years",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Talent",
    "name": "Talent permit — EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates (or people with 5 years’ experience) with a skilled job offer of at least a year; family can join",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least €59,373 a year (2026)",
    "fee": 325,
    "time": "About 1–3 months",
    "valid": "Up to 4 years, renewable",
    "renew": "Job at the salary threshold in force at renewal",
    "need": [
     "Degree of 3 years or more, or 5 years of experience",
     "Job contract of at least 1 year at the threshold",
     "Health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 2500,
   "office": 1500,
   "acct": 3500,
   "pay": 600,
   "permit": "French Tech Visa · up to 4 years",
   "family": "Included",
   "market": "EU single market"
  }
 },
 {
  "name": "Italy",
  "route": "Italia Startup Visa",
  "who": "A fast-track visa for founders of innovative startups set up in Italy.",
  "inv": 50000,
  "invNote": "€50,000 available for the startup",
  "fee": 120,
  "setup": 3500,
  "acct": 3000,
  "time": "1–2 months",
  "valid": "1 year, renewable",
  "pr": "After 5 years",
  "cit": 27.9,
  "pit": "43%",
  "div": 26,
  "need": [
   "€50,000 available for the company",
   "An innovative startup project",
   "Approval by the national committee"
  ],
  "pros": [
   "Fast online application",
   "Quality of life and a large home market",
   "Flat tax for wealthy new residents (€300,000 a year on foreign income)"
  ],
  "cons": [
   "Heavy bureaucracy",
   "High taxes",
   "Smaller venture capital market"
  ],
  "renew": "Startup still active and registered",
  "stay": "Absences over 6 months in a row can affect renewal",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "Yes",
  "lang": "Italian B1 for citizenship",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Self-employment visa (lavoro autonomo)",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For freelancers and business owners, within a yearly quota (about 650 places in 2026)",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; enough resources to set up the business and an income above about €9,000 a year",
    "fee": 250,
    "time": "3–6 months: a work permit (nulla osta) from Italy, then the visa",
    "valid": "Up to 2 years, renewable",
    "renew": "The activity is running and pays you enough to live on",
    "need": [
     "A place in the yearly quota",
     "Clearance (nulla osta) from the local police headquarters",
     "Chamber of Commerce statement on the money needed for the business",
     "Accommodation and health insurance"
    ]
   },
   {
    "type": "Investment",
    "name": "Investor visa",
    "inv": 250000,
    "prYears": 5,
    "open": true,
    "note": "For investors in Italian companies, startups or government bonds, or large donors",
    "stay": "No minimum stay",
    "stayDays": 0,
    "invNote": "€250,000 in an innovative startup, €500,000 in a company, €2m in government bonds or a €1m donation",
    "fee": 250,
    "time": "About 30 days for clearance, then a few weeks for the visa",
    "valid": "2 years, then 3 years",
    "renew": "Investment kept in full",
    "need": [
     "Proof the money is yours and legally earned",
     "Investment made within 3 months of arriving",
     "Clearance (nulla osta) from the investor visa committee",
     "Health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For highly skilled remote workers, employed or freelance, working for clients outside Italy",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least about €28,000 a year",
    "fee": 250,
    "time": "About 1–3 months",
    "valid": "1 year, renewable",
    "renew": "Same remote work and income",
    "need": [
     "Degree or high professional qualification",
     "At least 6 months of experience in remote work",
     "Health insurance and a place to live",
     "Clean criminal record"
    ]
   },
   {
    "type": "Passive income",
    "name": "Elective residence visa",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For people living on pensions, dividends, rent or other passive income; no work in Italy",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; passive income of at least about €31,000 a year, about 20% more for a spouse",
    "fee": 230,
    "time": "About 1–3 months",
    "valid": "1 year, then 2 years",
    "renew": "Same passive income and home in Italy",
    "need": [
     "Proof of steady passive income (not salary)",
     "A home bought or rented for at least a year",
     "Health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 1000,
   "legal": 2500,
   "office": 1200,
   "acct": 3000,
   "pay": 500,
   "permit": "Italia Startup Visa · 1 year, renewable",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Austria",
  "route": "Red-White-Red Card for start-up founders",
  "who": "For founders of innovative start-ups who meet a points test and bring capital.",
  "inv": 30000,
  "invNote": "€30,000 capital, at least half as equity",
  "fee": 160,
  "setup": 3000,
  "acct": 3500,
  "time": "2–3 months",
  "valid": "2 years, then Red-White-Red Card plus",
  "pr": "After 5 years",
  "cit": 23,
  "pit": "55%",
  "div": 27.5,
  "need": [
   "€30,000 capital, at least half equity",
   "At least 50 points (education, experience, age, incubator support)",
   "An innovative business plan"
  ],
  "pros": [
   "Central location in Europe",
   "Vienna’s quality of life",
   "Stable economy"
  ],
  "cons": [
   "Points test can be strict",
   "Very high top personal tax",
   "Administration in German"
  ],
  "renew": "Business plan carried out; capital in place",
  "stay": "Main residence in Austria",
  "stayDays": 183,
  "citizen": "After 10 years (6 with B2 German and integration)",
  "citYears": 10,
  "dual": "Limited",
  "lang": "German B1",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Red-White-Red Card for self-employed key workers",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For business owners whose company brings real benefit to Austria, such as new investment or jobs",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "Usually at least €100,000 of capital brought into Austria, or jobs created or kept",
    "fee": 160,
    "time": "About 2–3 months, including the labour office review",
    "valid": "Up to 2 years, renewable",
    "renew": "The business delivered the promised investment or jobs",
    "need": [
     "Business plan showing the benefit to Austria",
     "Proof of the capital or the planned jobs",
     "Housing, health insurance and enough to live on"
    ]
   },
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates (or IT specialists with 3 years' experience) with a skilled job offer of at least 6 months",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least €55,678 a year (2026)",
    "fee": 160,
    "time": "About 2–3 months",
    "valid": "Up to 2 years, renewable",
    "renew": "Job at the salary threshold",
    "pr": "Red-White-Red Card plus after 2 years; permanent residence after 5",
    "need": [
     "Degree of 3 years or more, or 3 years of IT experience",
     "Job offer at the salary threshold",
     "Housing and health insurance"
    ]
   },
   {
    "type": "Passive income",
    "name": "Residence for the financially independent",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For people with steady income from savings, investments or a pension; places are limited by a yearly quota and no work is allowed",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; regular income of at least about €2,620 a month after rent (about €4,130 for a couple)",
    "fee": 160,
    "time": "About 3–6 months, depending on quota places",
    "valid": "1 year, renewable",
    "renew": "Same income and housing; still no work in Austria",
    "need": [
     "A free place in the yearly quota",
     "Proof of steady income from outside work",
     "Housing and full health insurance",
     "German at A1 level within 2 years"
    ]
   }
  ],
  "cost": {
   "inc": 1000,
   "legal": 2000,
   "office": 1200,
   "acct": 3500,
   "pay": 500,
   "permit": "Red-White-Red Card · 2 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Switzerland",
  "route": "Permit through your company",
  "who": "No startup visa: non-EU founders get a permit when their company brings clear economic benefit.",
  "inv": 100000,
  "invNote": "Case by case; often CHF 100,000+ and local jobs",
  "fee": 150,
  "setup": 5000,
  "acct": 5000,
  "time": "2–4 months",
  "valid": "1 year, renewable",
  "pr": "After 10 years (5 for some nationalities)",
  "cit": 14,
  "pit": "40%",
  "div": 20,
  "need": [
   "A company with clear economic benefit",
   "Investment and new local jobs",
   "Approval by the canton and federal office"
  ],
  "pros": [
   "Low company tax in many cantons",
   "Stable, international economy",
   "Strong talent and universities"
  ],
  "cons": [
   "Very high costs",
   "Permits for non-EU founders are hard to get and quota-limited",
   "Long path to permanent residence"
  ],
  "renew": "Company keeps its economic benefit and jobs",
  "stay": "Main residence in Switzerland",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "Yes",
  "lang": "Local language: B1 spoken, A2 written",
  "prYears": 10,
  "english": false,
  "eu": false,
  "alts": [
   {
    "type": "Talent",
    "name": "Work permit for skilled specialists",
    "inv": 0,
    "prYears": 10,
    "open": true,
    "note": "For managers, specialists and highly qualified people hired by a Swiss employer, within a yearly quota",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; a salary in line with local Swiss pay for the role",
    "fee": 150,
    "time": "About 2–3 months for cantonal and federal approval",
    "valid": "1 year (B permit), renewable",
    "renew": "Same job, or an approved new one",
    "pr": "C permit after 10 years (5 for some nationalities)",
    "need": [
     "Job offer from a Swiss employer",
     "Proof no Swiss or EU candidate was found",
     "Degree and several years of experience",
     "A quota place for the canton"
    ]
   },
   {
    "type": "Passive income",
    "name": "Lump-sum taxation residence",
    "inv": 0,
    "prYears": 10,
    "open": true,
    "note": "For wealthy people who move to Switzerland but do not work there; tax is based on living costs, not income, and each canton decides",
    "stay": "Live there; no work in Switzerland",
    "stayDays": 183,
    "invNote": "None; tax paid on deemed spending of at least CHF 435,000 a year (federal minimum; cantons often ask more)",
    "fee": 200,
    "time": "About 2–4 months, including the tax ruling",
    "valid": "1 year (B permit), renewable",
    "renew": "Lump-sum tax paid; still no work in Switzerland",
    "need": [
     "Tax ruling agreed with the canton",
     "Canton approval that your stay is in its fiscal interest",
     "Home in Switzerland and health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 1000,
   "legal": 4000,
   "office": 3000,
   "acct": 5000,
   "pay": 600,
   "permit": "Permit through your company · 1 year, renewable",
   "family": "Can join you",
   "market": "Swiss market; EU access by agreements"
  }
 },
 {
  "name": "Denmark",
  "route": "Start-up Denmark",
  "who": "For founders whose business plan is approved by an expert panel.",
  "inv": 0,
  "invNote": "No fixed minimum; expert panel approval",
  "fee": 410,
  "setup": 2000,
  "acct": 3000,
  "time": "About 2 months after panel approval",
  "valid": "2 years, then 3",
  "pr": "After 8 years (4 with extra conditions)",
  "cit": 22,
  "pit": "56%",
  "div": 42,
  "need": [
   "Business plan approved by the expert panel",
   "An innovative, scalable idea",
   "About DKK 153,000 of personal funds if you come alone (2026)"
  ],
  "pros": [
   "One of the easiest places to do business",
   "English widely spoken",
   "Digital government"
  ],
  "cons": [
   "Very high personal tax",
   "High living costs",
   "Long path to permanent residence"
  ],
  "renew": "Business still active and approved",
  "stay": "Long absences can cancel the permit",
  "stayDays": 183,
  "citizen": "After 9 years",
  "citYears": 9,
  "dual": "Yes",
  "lang": "Danish B2 (Prøve i Dansk 3) and a citizenship test",
  "prYears": 8,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Talent",
    "name": "Pay Limit scheme",
    "inv": 0,
    "prYears": 8,
    "open": true,
    "note": "For anyone with a well-paid job offer from a Danish employer, in any field and without a degree check",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least DKK 552,000 a year (about €74,000, 2026)",
    "fee": 915,
    "time": "About 1 month (up to 3 if more information is needed)",
    "valid": "Up to 4 years, tied to the job contract",
    "renew": "Same job at the salary agreed when first approved",
    "pr": "After 8 years (4 in some cases with strong work and language records)",
    "need": [
     "Job contract of at least 30 hours a week",
     "Salary at the yearly minimum, paid into a Danish bank account",
     "Danish health cover after registration"
    ]
   }
  ],
  "cost": {
   "inc": 100,
   "legal": 1900,
   "office": 1500,
   "acct": 3000,
   "pay": 400,
   "permit": "Start-up Denmark · 2 years, then 3",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Sweden",
  "route": "Residence permit for self-employment",
  "who": "For founders who own at least half of a Swedish business and can support themselves.",
  "inv": 20000,
  "invNote": "About €20,000 own capital plus living funds",
  "fee": 180,
  "setup": 2500,
  "acct": 3000,
  "time": "6–12 months",
  "valid": "2 years",
  "pr": "After 4 years",
  "cit": 20.6,
  "pit": "52%",
  "div": 20,
  "need": [
   "At least 50% ownership of the business",
   "Capital to support you and your family",
   "Relevant experience"
  ],
  "pros": [
   "Innovation culture and unicorn track record",
   "English widely spoken",
   "Strong family benefits"
  ],
  "cons": [
   "Long processing times",
   "High personal tax",
   "Citizenship now takes 8 years"
  ],
  "renew": "Business profitable; you support yourself",
  "stay": "Live in Sweden",
  "stayDays": 183,
  "citizen": "After 8 years (since June 2026)",
  "citYears": 8,
  "dual": "Yes",
  "lang": "Civics test from August 2026; Swedish test from 2027 at the earliest",
  "prYears": 4,
  "english": true,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 4,
    "open": true,
    "note": "For university graduates (or people with 5 years' experience) with a skilled job offer of at least 6 months",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least SEK 53,625 a month (about €4,800, from July 2026)",
    "fee": 200,
    "time": "About 1–3 months (faster with a certified employer)",
    "valid": "Up to 2 years, renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree of 3 years or more, or 5 years of relevant experience",
     "Job offer of at least 6 months at the threshold",
     "Health insurance until you are registered in Sweden"
    ]
   },
   {
    "type": "Talent",
    "name": "Work permit",
    "inv": 0,
    "prYears": 4,
    "open": true,
    "note": "For anyone with a job offer from a Swedish employer paying at least 90% of the median salary",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about SEK 34,470 a month (from June 2026)",
    "fee": 200,
    "time": "About 10 days with a certified employer, otherwise 2–4 months",
    "valid": "Up to 2 years, renewable",
    "renew": "Same job and the current salary requirement",
    "need": [
     "Job offer at the salary floor with Swedish terms",
     "Employer-provided health, life and pension insurance",
     "Valid passport"
    ]
   }
  ],
  "cost": {
   "inc": 200,
   "legal": 2300,
   "office": 1500,
   "acct": 3000,
   "pay": 500,
   "permit": "Self-employment permit · 2 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Norway",
  "route": "Residence for the self-employed",
  "who": "For skilled founders running a sole proprietorship that can pay them a set minimum income.",
  "inv": 0,
  "invNote": "Income at a set minimum",
  "fee": 600,
  "setup": 2500,
  "acct": 3500,
  "time": "2–6 months",
  "valid": "1 year, renewable",
  "pr": "After 3 years",
  "cit": 22,
  "pit": "47%",
  "div": 37.8,
  "need": [
   "A sole proprietorship (not a limited company) with a set minimum profit",
   "Skilled-worker qualifications (education or long experience)",
   "Business plan and budget"
  ],
  "pros": [
   "High incomes and stability",
   "Settlement after 3 years",
   "Single-market access through the EEA"
  ],
  "cons": [
   "Very high costs",
   "Strict income test; no other work allowed, remote work included",
   "Outside the EU (EEA member)"
  ],
  "renew": "Business earns the required income",
  "stay": "Live in Norway",
  "stayDays": 183,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "Yes",
  "lang": "Norwegian B1 oral",
  "prYears": 3,
  "english": true,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Talent",
    "name": "Skilled worker permit",
    "inv": 0,
    "prYears": 3,
    "open": true,
    "note": "For people with a degree or vocational training who have a full-time job offer from a Norwegian employer",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; pay and conditions at least normal for the job in Norway (minimum levels set by UDI)",
    "fee": 540,
    "time": "About 1–3 months (faster with an approved employer)",
    "valid": "Up to 3 years at first, renewable",
    "renew": "Same job, or a new one that also qualifies",
    "pr": "After 3 years, with Norwegian at A2 and a civics test",
    "need": [
     "Degree, vocational training or special skills",
     "Full-time job offer at Norwegian pay",
     "Housing arranged in Norway"
    ]
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 2000,
   "office": 2000,
   "acct": 3500,
   "pay": 600,
   "permit": "Self-employed residence · 1 year, renewable",
   "family": "Can join you",
   "market": "EEA single market"
  }
 },
 {
  "name": "Finland",
  "route": "Startup permit",
  "who": "For founders whose startup is assessed as eligible by Business Finland.",
  "inv": 0,
  "invNote": "No fixed minimum; Business Finland approval",
  "fee": 400,
  "setup": 2000,
  "acct": 3000,
  "time": "2–4 weeks (fast track) after Business Finland approves",
  "valid": "2 years",
  "pr": "After 4 years",
  "cit": 20,
  "pit": "55%",
  "div": 34,
  "need": [
   "Eligibility decision from Business Finland",
   "A team and a scalable plan",
   "Means to support yourself"
  ],
  "pros": [
   "One of the fastest permits in Europe",
   "Business Finland support",
   "Company tax 20%, falling to 18% in 2027"
  ],
  "cons": [
   "High personal tax",
   "Cold, dark winters",
   "Citizenship now takes 8 years"
  ],
  "renew": "Business Finland reassesses the startup",
  "stay": "Live in Finland",
  "stayDays": 183,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "Yes",
  "lang": "Finnish or Swedish B1",
  "prYears": 4,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Residence permit for a self-employed person",
    "inv": 0,
    "prYears": 6,
    "open": true,
    "note": "For people who run and work in their own business in Finland; owning a company alone is not enough",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; the business must pay you a secure income (about €1,300 a month or more)",
    "fee": 750,
    "time": "About 3–6 months, including the business review",
    "valid": "Up to 4 years, renewable",
    "renew": "Business active in Finland and still paying you a secure income",
    "pr": "After 6 years with 2 years of work and Finnish or Swedish (4 years with income of €40,000+)",
    "need": [
     "Business registered in Finland",
     "Business plan approved by the local economic development office",
     "Funding for the first year",
     "Health insurance"
    ]
   },
   {
    "type": "Talent",
    "name": "Specialist permit or EU Blue Card",
    "inv": 0,
    "prYears": 6,
    "open": true,
    "note": "For graduates and experts with a skilled job offer; a 2-week fast track is available",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least €3,937 a month (2026)",
    "fee": 600,
    "time": "About 2 weeks on the fast track, otherwise 1–2 months",
    "valid": "Up to 2 years (Blue Card) or 4 years (specialist), renewable",
    "renew": "Same or similar job at the salary threshold",
    "pr": "After 6 years with 2 years of work and Finnish or Swedish (4 years with income of €40,000+)",
    "need": [
     "Degree or special expertise",
     "Job offer at the salary threshold",
     "Health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 400,
   "legal": 1600,
   "office": 1200,
   "acct": 3000,
   "pay": 400,
   "permit": "Startup permit · 2 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Estonia",
  "route": "Startup visa",
  "who": "For non-EU founders whose company is approved by Estonia’s startup committee.",
  "inv": 0,
  "invNote": "No fixed minimum",
  "fee": 100,
  "setup": 1500,
  "acct": 1800,
  "time": "2–6 weeks",
  "valid": "Up to 5 years",
  "pr": "After 5 years",
  "cit": 22,
  "retained": true,
  "pit": "22%",
  "div": 0,
  "need": [
   "Approval by the startup committee",
   "A scalable, innovative business model",
   "Proof of means of living"
  ],
  "pros": [
   "No company tax on profit kept in the company",
   "Fully digital administration",
   "Low set-up and running costs"
  ],
  "cons": [
   "Small home market",
   "Cold, dark winters",
   "Fewer late-stage investors"
  ],
  "renew": "Startup committee confirms progress",
  "stay": "At least 183 days a year in Estonia",
  "stayDays": 183,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "No",
  "lang": "Estonian B1 and constitution test",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Temporary residence for entrepreneurship",
    "inv": 16000,
    "prYears": 5,
    "open": true,
    "note": "For people running an established business in Estonia, as a sole trader or a company shareholder",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "€16,000 put into the business as a sole trader, or €65,000 as a shareholder in an Estonian company",
    "fee": 380,
    "time": "About 1–2 months",
    "valid": "Up to 5 years, renewable",
    "renew": "Business still active and the investment kept",
    "need": [
     "Business plan and proof the capital is invested in Estonia",
     "Company registered in Estonia",
     "Proof of legal income for living costs",
     "Health insurance"
    ]
   },
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates (or people with 5 years' experience) with a skilled job offer",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about 1.5 times the Estonian average wage (roughly €3,000 a month)",
    "fee": 280,
    "time": "About 1–2 months",
    "valid": "Up to 4 years (job contract plus 3 months), renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree or 5 years of relevant experience",
     "Job contract of at least 6 months",
     "Health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or freelancing for, companies outside Estonia",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least €4,500 a month before tax for the past 6 months",
    "fee": 100,
    "time": "About 2–4 weeks",
    "valid": "Up to 1 year; not renewable as a residence permit",
    "renew": "Cannot be renewed into residence; apply again or switch route",
    "need": [
     "Contract with a foreign employer or clients",
     "Bank statements showing the income",
     "Health insurance and a clean record"
    ]
   }
  ],
  "cost": {
   "inc": 300,
   "legal": 1200,
   "office": 300,
   "acct": 1800,
   "pay": 300,
   "permit": "Startup visa · up to 5 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Latvia",
  "route": "Startup visa",
  "who": "For founders whose innovative company is approved by the national startup committee.",
  "inv": 0,
  "invNote": "No fixed minimum; committee approval",
  "fee": 100,
  "setup": 1200,
  "acct": 1500,
  "time": "1–2 months",
  "valid": "Up to 3 years",
  "pr": "After 5 years",
  "cit": 20,
  "retained": true,
  "pit": "31%",
  "div": 0,
  "need": [
   "Approval by the startup committee",
   "An innovative, scalable business",
   "Savings of about €6,000 per adult and €1,800 per child"
  ],
  "pros": [
   "No company tax on profit kept in the company",
   "Low set-up and running costs",
   "Riga’s tech scene"
  ],
  "cons": [
   "Small home market",
   "Limited venture capital",
   "Administration in Latvian"
  ],
  "renew": "Business progressing as planned",
  "stay": "Live in Latvia",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "Limited",
  "lang": "Latvian test",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Real estate",
    "name": "Residence through property",
    "inv": 250000,
    "prYears": 5,
    "open": false,
    "note": "Closed to new applicants under the 2026 Immigration Law",
    "stay": "No minimum stay",
    "stayDays": 0
   }
  ],
  "cost": {
   "inc": 200,
   "legal": 1000,
   "office": 400,
   "acct": 1500,
   "pay": 300,
   "permit": "Startup visa · up to 3 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Lithuania",
  "route": "Startup Visa Lithuania",
  "who": "For founders whose innovative business is approved by an expert committee.",
  "inv": 0,
  "invNote": "No fixed minimum; committee approval",
  "fee": 120,
  "setup": 1200,
  "acct": 1500,
  "time": "1–2 months",
  "valid": "1 year, then up to 3",
  "pr": "After 5 years",
  "cit": 17,
  "pit": "32%",
  "div": 15,
  "need": [
   "Approval by Startup Lithuania’s expert committee",
   "An innovative business plan",
   "Means of living"
  ],
  "pros": [
   "Low set-up and running costs",
   "Fintech-friendly regulator",
   "7% company tax for small companies (17% standard)"
  ],
  "cons": [
   "Small home market",
   "Smaller investor pool",
   "Long winters"
  ],
  "renew": "Business still active",
  "stay": "Live mainly in Lithuania",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "Limited",
  "lang": "Lithuanian A2",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Residence as a company shareholder or manager",
    "inv": 14000,
    "prYears": 5,
    "open": true,
    "note": "For people who own at least a third of an active Lithuanian company and work in it",
    "stay": "Live mainly there",
    "stayDays": 183,
    "invNote": "About €14,000 of your own in a company with at least €28,000 of equity",
    "fee": 300,
    "time": "About 2–4 months (faster for an extra fee)",
    "valid": "1–2 years at first, renewable",
    "renew": "Company active for at least 6 months, with at least 1 employee besides you",
    "need": [
     "At least 33% ownership of the company",
     "Business plan and proof the money is invested",
     "Local staff hired as the business grows",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Investment",
    "name": "Residence through company investment",
    "inv": 300000,
    "prYears": 5,
    "open": true,
    "note": "For larger investors who put money into a Lithuanian company and create local jobs",
    "stay": "Live mainly there",
    "stayDays": 183,
    "invNote": "At least €300,000 invested in a Lithuanian company",
    "fee": 300,
    "time": "About 2–4 months",
    "valid": "Up to 2 years, renewable",
    "renew": "Investment kept and the jobs maintained",
    "need": [
     "Proof of the investment and where the money came from",
     "Company registered in Lithuania",
     "Jobs created for local staff",
     "Health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 200,
   "legal": 1000,
   "office": 400,
   "acct": 1500,
   "pay": 300,
   "permit": "Startup Visa · 1 year, then up to 3",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Poland",
  "route": "Temporary residence for business (Poland Business Harbour)",
  "who": "Residence for founders running a company in Poland, with a fast track for tech founders.",
  "inv": 0,
  "invNote": "No fixed minimum; fast track for tech",
  "fee": 100,
  "setup": 2000,
  "acct": 2000,
  "time": "1–3 months",
  "valid": "Up to 3 years",
  "pr": "After 5 years",
  "cit": 19,
  "pit": "32%",
  "div": 19,
  "need": [
   "A company registered in Poland",
   "Proof the business can support you",
   "Health insurance and address"
  ],
  "pros": [
   "Large home market",
   "Strong tech talent at lower cost",
   "9% company tax for small companies"
  ],
  "cons": [
   "Administration largely in Polish",
   "Slow residence-card offices",
   "Frequent tax rule changes"
  ],
  "renew": "Company active and supports you",
  "stay": "Under 6 months away in a row",
  "stayDays": 183,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "Yes",
  "lang": "Polish B1",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates with a skilled job offer of at least 6 months; family can join and work",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about PLN 13,355 a month (about €3,100, 2026)",
    "fee": 125,
    "time": "Officially 1–2 months, often 4–9 months in practice",
    "valid": "Up to 3 years (job contract plus 3 months), renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree of 3 years or more, or 5 years of relevant experience",
     "Job contract of at least 6 months at the threshold",
     "Health insurance and a place to live"
    ]
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 1500,
   "office": 600,
   "acct": 2000,
   "pay": 300,
   "permit": "Temporary residence for business · up to 3 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Czech Republic",
  "route": "Residence for business (trade licence)",
  "who": "For founders running a business under a Czech trade licence or company.",
  "inv": 0,
  "invNote": "No fixed minimum",
  "fee": 100,
  "setup": 1500,
  "acct": 1500,
  "time": "2–3 months",
  "valid": "Visa up to 1 year, then permit up to 2 years",
  "pr": "After 5 years",
  "cit": 21,
  "pit": "23%",
  "div": 15,
  "need": [
   "A trade licence or Czech company",
   "Proof of accommodation and funds",
   "Health insurance"
  ],
  "pros": [
   "Low costs and personal tax",
   "Prague’s central location",
   "Strong engineering talent"
  ],
  "cons": [
   "Administration in Czech",
   "Smaller venture capital market",
   "Slow renewals"
  ],
  "renew": "Trade licence active; taxes paid",
  "stay": "Under 6 months away in a row",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "Yes",
  "lang": "Czech B1",
  "prYears": 5,
  "english": false,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates (or IT specialists with 3 years' experience) with a skilled job offer of at least 6 months",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least CZK 73,823 a month (about €2,950, from May 2026)",
    "fee": 100,
    "time": "About 1–3 months",
    "valid": "Up to 2 years (job contract plus 3 months), renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree of 3 years or more, or 3 years of IT experience",
     "Job contract of at least 6 months at the threshold",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For highly skilled IT professionals from a short list of countries (such as the US, UK, Canada, Australia and Japan)",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least about 1.5 times the Czech average wage (roughly €2,900 a month)",
    "fee": 100,
    "time": "About 1–3 months",
    "valid": "Up to 1 year, renewable",
    "renew": "Same remote work and income",
    "need": [
     "Citizenship of an eligible country",
     "Degree or 3 years of IT experience",
     "Contracts with foreign clients or employer",
     "Health insurance and a place to live"
    ]
   }
  ],
  "cost": {
   "inc": 300,
   "legal": 1200,
   "office": 600,
   "acct": 1500,
   "pay": 300,
   "permit": "Business residence · 1–2 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Hungary",
  "route": "Guest Investor residence",
  "who": "Long-term residence for people who invest in a Hungarian real estate fund.",
  "inv": 250000,
  "invNote": "From €250,000 in a real estate fund",
  "fee": 1000,
  "setup": 2500,
  "acct": 1500,
  "time": "1–2 months",
  "valid": "10 years",
  "pr": "After 3+ years",
  "cit": 9,
  "pit": "15%",
  "div": 15,
  "need": [
   "€250,000+ in an approved real estate fund",
   "Clean record and health insurance",
   "Apply within 30 days of arriving in Hungary"
  ],
  "pros": [
   "9% company tax",
   "Ten-year permit; you may also run your own business",
   "No minimum stay"
  ],
  "cons": [
   "Investment needed up front",
   "Rules changed recently",
   "Administration in Hungarian"
  ],
  "renew": "Keep the investment",
  "stay": "No minimum stay",
  "stayDays": 0,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "Yes",
  "lang": "Hungarian for citizenship",
  "prYears": 3,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Remote work",
    "name": "White Card",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or owning, a company outside Hungary; no work for Hungarian clients",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; net income of at least €3,000 a month for the past 6 months",
    "fee": 110,
    "time": "About 1 month",
    "valid": "1 year, renewable once for another year",
    "renew": "Same remote work and income kept up",
    "need": [
     "Contract with a foreign employer, or ownership of a foreign company",
     "6 months of bank statements",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Real estate",
    "name": "Guest Investor — property purchase",
    "inv": 500000,
    "prYears": 3,
    "open": false,
    "note": "Removed in January 2025; only the fund and donation options remain",
    "stay": "No minimum stay",
    "stayDays": 0
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 2000,
   "office": 600,
   "acct": 1500,
   "pay": 300,
   "permit": "Guest Investor · 10 years",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Slovenia",
  "route": "Residence for the self-employed or company founders",
  "who": "For founders running a Slovenian company or registered as self-employed.",
  "inv": 0,
  "invNote": "No fixed minimum",
  "fee": 100,
  "setup": 2000,
  "acct": 2000,
  "time": "2–3 months",
  "valid": "Up to 1 year at a time, renewable",
  "pr": "After 5 years",
  "cit": 22,
  "pit": "50%",
  "div": 25,
  "need": [
   "A registered company or sole proprietorship in Slovenia",
   "Proof of funds",
   "Health insurance"
  ],
  "pros": [
   "High quality of life",
   "Eurozone, central location",
   "Low crime"
  ],
  "cons": [
   "High personal tax",
   "Small home market",
   "Administration in Slovene"
  ],
  "renew": "Company active; taxes paid",
  "stay": "Live in Slovenia",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "Limited",
  "lang": "Slovene",
  "prYears": 5,
  "english": true,
  "eu": true,
  "routeType": "Self-employed",
  "alts": [
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For university graduates with a skilled job offer of at least 6 months; family can join",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least about 1.2 times the Slovenian average gross wage (roughly €3,100 a month)",
    "fee": 100,
    "time": "About 1–2 months",
    "valid": "Up to 2 years (job contract plus 3 months), renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree of 3 years or more",
     "Job contract of at least 6 months at the threshold",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or freelancing for, companies outside Slovenia; no work for Slovenian clients",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least twice the average Slovenian net salary (about €3,100 a month)",
    "fee": 100,
    "time": "About 1–2 months",
    "valid": "1 year; cannot be renewed straight away",
    "renew": "Not renewable in a row; leave and apply again later",
    "need": [
     "Contract with a foreign employer or clients",
     "Proof of income for recent months",
     "Health insurance and a place to live",
     "Clean criminal record"
    ]
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 1500,
   "office": 800,
   "acct": 2000,
   "pay": 400,
   "permit": "Business residence · 1 year, renewable",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Croatia",
  "route": "Residence for company founders",
  "who": "For founders who set up and run a Croatian company or trade.",
  "inv": 26545,
  "invNote": "At least €26,545 invested in the company",
  "fee": 100,
  "setup": 2000,
  "acct": 1500,
  "time": "1–3 months",
  "valid": "1 year, renewable",
  "pr": "After 5 years",
  "cit": 18,
  "pit": "33%",
  "div": 10,
  "need": [
   "A Croatian company or trade that you run",
   "About €26,545 invested in it",
   "Proof of funds and a business plan"
  ],
  "pros": [
   "Adriatic lifestyle",
   "Eurozone and Schengen",
   "10% company tax for small firms"
  ],
  "cons": [
   "About €26,500 must be invested up front",
   "Seasonal economy",
   "Bureaucracy"
  ],
  "renew": "Company active; taxes and contributions paid",
  "stay": "Live in Croatia",
  "stayDays": 183,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "Limited",
  "lang": "Croatian",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Remote work",
    "name": "Digital nomad permit",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or freelancing for, companies outside Croatia; foreign income is free of Croatian income tax",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least €3,622.50 a month (2026), or savings of €43,470 for a year",
    "fee": 100,
    "time": "About 1–2 months",
    "valid": "Up to 18 months; not renewable straight away",
    "renew": "Not renewable in a row; leave for 6 months before applying again",
    "need": [
     "Proof of remote work for a foreign employer or clients",
     "Bank statements showing the income or savings",
     "Health insurance and a Croatian address",
     "Clean criminal record"
    ]
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 1500,
   "office": 600,
   "acct": 1500,
   "pay": 300,
   "permit": "Founder residence · 1 year, renewable",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "Romania",
  "route": "Long-stay visa for business (investor)",
  "who": "For founders who invest in their own Romanian company and hire local staff.",
  "inv": 70000,
  "invNote": "About €50,000 (limited company) to €70,000 (joint-stock company), plus 10–15 local jobs",
  "fee": 100,
  "setup": 1500,
  "acct": 1200,
  "time": "2–3 months (business approval, visa, then residence permit)",
  "valid": "1 year, renewable",
  "pr": "After 5 years",
  "cit": 16,
  "pit": "10%",
  "div": 16,
  "need": [
   "Approval of a business plan by the Romanian authorities",
   "Investment of about €50,000–€70,000 in the company",
   "At least 10 full-time local jobs (15 for a joint-stock company) within 12 months",
   "Proof of funds, accommodation and health insurance"
  ],
  "pros": [
   "Micro-company tax of 1% of turnover (income under €100,000)",
   "10% personal income tax",
   "Strong IT talent and low running costs"
  ],
  "cons": [
   "Investment and local hiring required",
   "Dividend tax rose to 16% in 2026",
   "Slow, paper-heavy administration"
  ],
  "renew": "Investment and jobs kept",
  "stay": "Live in Romania",
  "stayDays": 183,
  "citizen": "After 8 years",
  "citYears": 8,
  "dual": "Yes",
  "lang": "Romanian (B1) and a culture test for citizenship",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Residence for independent activity",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For freelancers and professionals registered in Romania; no work permit needed, long-stay visa first",
    "stay": "Live in Romania",
    "stayDays": 183,
    "invNote": "None; enough income to live on, at least the Romanian minimum wage",
    "fee": 350,
    "time": "About 1–2 months for the visa, then about 1 month for the permit",
    "valid": "1 year, renewable",
    "renew": "Registered activity with income and paid taxes",
    "need": [
     "Registration as a self-employed professional (PFA) or licence for your profession",
     "Proof of qualifications for the activity",
     "Proof of means and a place to live",
     "Health insurance"
    ]
   },
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Job offer with a salary of about the average gross wage (indexed each year) and a degree or relevant experience",
    "stay": "Live in Romania",
    "stayDays": 183,
    "invNote": "None; salary of at least the Romanian average gross wage (roughly €1,900 a month in 2026)",
    "fee": 350,
    "time": "About 1–2 months for the work permit, then the visa",
    "valid": "Up to 2 years, renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree, or 5 years of relevant experience (3 in IT)",
     "Job contract of at least 6 months at the threshold",
     "Work permit obtained by the employer",
     "Health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "About 3× the Romanian average gross wage (roughly €5,500 a month) from clients abroad; up to 2 years",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least 3 times the Romanian average gross wage (roughly €5,500 a month) for the past 6 months",
    "fee": 350,
    "time": "About 1–2 months",
    "valid": "1 year, renewable for another year",
    "renew": "Same remote work and income",
    "need": [
     "Contract with a foreign employer, or ownership of a foreign company",
     "Bank statements for the last 6 months",
     "Health insurance and a clean criminal record"
    ]
   }
  ],
  "cost": {
   "inc": 300,
   "legal": 1200,
   "office": 500,
   "acct": 1200,
   "pay": 250,
   "permit": "Investor residence · 1 year, renewable",
   "family": "Can join you",
   "market": "EU single market"
  },
  "routeType": "Investment"
 },
 {
  "name": "Bulgaria",
  "route": "Startup Visa",
  "who": "For non-EU founders with an innovative or high-tech project approved by the Bulgarian government.",
  "inv": 0,
  "invNote": "No fixed investment; the project is scored by the Ministry",
  "fee": 200,
  "setup": 1500,
  "acct": 1200,
  "time": "About 3 months (certificate, visa, then residence permit)",
  "valid": "Up to 1 year, renewable",
  "pr": "After 5 years",
  "cit": 10,
  "pit": "10%",
  "div": 5,
  "need": [
   "A Startup Visa certificate for an innovative or high-tech project (applications online since January 2026)",
   "A business plan that passes the Ministry's points test",
   "Proof of funds, accommodation and health insurance"
  ],
  "pros": [
   "10% flat company and personal tax",
   "5% dividend tax",
   "Low running costs; euro since January 2026"
  ],
  "cons": [
   "The certificate is not a visa: you still apply for a long-stay visa and residence permit",
   "Smaller investor pool",
   "Slower administration"
  ],
  "renew": "Project still active and certificate extended",
  "stay": "Live in Bulgaria most of the year",
  "stayDays": 183,
  "citizen": "After 5 years of permanent residence (about 10 years in total)",
  "citYears": 10,
  "dual": "Limited",
  "lang": "Bulgarian language test for citizenship",
  "prYears": 5,
  "english": false,
  "eu": true,
  "alts": [
   {
    "type": "Self-employed",
    "name": "Residence through your own company",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Company that employs local staff or brings investment; assessed case by case",
    "stay": "Live in Bulgaria most of the year",
    "stayDays": 183,
    "invNote": "None fixed; the company must hire local staff or bring in investment",
    "fee": 250,
    "time": "About 2–3 months, including the visa",
    "valid": "1 year, renewable",
    "renew": "Company active, with local staff kept on",
    "need": [
     "Bulgarian company that you own or manage",
     "Business plan approved by the investment agency",
     "Local staff, often at least 10 Bulgarian employees",
     "Health insurance and a place to live"
    ]
   },
   {
    "type": "Investment",
    "name": "Residence by investment",
    "inv": 512000,
    "prYears": 0,
    "open": true,
    "note": "For investors who want permanent residence straight away, with no minimum stay",
    "stay": "No minimum stay",
    "stayDays": 0,
    "invNote": "About €512,000 (formerly BGN 1 million) in a Bulgarian company or approved fund",
    "fee": 250,
    "time": "About 3–6 months, including the investment certificate",
    "valid": "Permanent residence from the start, renewed every 5 years",
    "renew": "Investment kept for at least 2 years after permanent residence",
    "pr": "Permanent residence straight away",
    "need": [
     "Certificate from the Bulgarian Investment Agency",
     "Proof the money is legally earned",
     "Clean criminal record"
    ]
   },
   {
    "type": "Talent",
    "name": "EU Blue Card",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Job offer with a salary of at least the average gross wage and a degree",
    "stay": "Live in Bulgaria",
    "stayDays": 183,
    "invNote": "None; salary of at least the Bulgarian average gross wage (roughly €1,250 a month)",
    "fee": 250,
    "time": "About 1–2 months",
    "valid": "Up to 4 years, renewable",
    "renew": "Job at the current salary threshold",
    "need": [
     "Degree, or 5 years of relevant experience",
     "Job contract of at least 6 months at the threshold",
     "Health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "New since December 2025; income of roughly €31,000 a year from clients abroad",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least about €31,000 a year (50 × the monthly minimum wage)",
    "fee": 250,
    "time": "About 1–2 months",
    "valid": "1 year, renewable for another year",
    "renew": "Same remote work and income",
    "need": [
     "Work for a foreign employer or clients only",
     "Proof of income",
     "Health insurance and a place to live",
     "Apply for the permit within 14 days of arrival"
    ]
   }
  ],
  "cost": {
   "inc": 200,
   "legal": 1300,
   "office": 400,
   "acct": 1200,
   "pay": 250,
   "permit": "Residence through your company · 1 year, renewable",
   "family": "Can join you",
   "market": "EU single market"
  },
  "routeType": "Startup"
 },
 {
  "name": "Greece",
  "route": "Golden Visa (residence by investment)",
  "who": "Five-year residence for investors and founders who invest in Greek property, companies or funds.",
  "inv": 250000,
  "invNote": "From €250,000 (startup shares or a property converted to housing); most homes €400,000–€800,000",
  "fee": 2000,
  "setup": 3000,
  "acct": 2000,
  "time": "2–4 months",
  "valid": "5 years, renewable",
  "pr": "After 7 years",
  "cit": 22,
  "pit": "44%",
  "div": 5,
  "need": [
   "A qualifying investment",
   "Clean criminal record",
   "Health insurance",
   "Property must be used as a home: no short-term rentals"
  ],
  "pros": [
   "5% dividend tax",
   "50% income tax break for 7 years for new residents moving for work",
   "€100,000 a year flat tax on foreign income (non-dom regime, up to 15 years)"
  ],
  "cons": [
   "Property prices for the Golden Visa doubled in popular areas",
   "Bureaucracy",
   "Smaller venture capital market"
  ],
  "renew": "Keep the investment",
  "stay": "No minimum stay (but time abroad does not count to citizenship)",
  "stayDays": 0,
  "citizen": "After 7 years of living there",
  "citYears": 7,
  "dual": "Yes",
  "lang": "Greek (B1) and a citizenship exam",
  "prYears": 7,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Real estate",
    "name": "Golden Visa (real estate)",
    "inv": 400000,
    "prYears": 7,
    "open": true,
    "note": "For people buying Greek property who want residence for the family without having to live there",
    "stay": "No minimum stay",
    "stayDays": 0,
    "fee": 2000,
    "time": "About 6–9 months for the permit; you can live there while it is processed",
    "valid": "5 years, renewable for as long as you keep the investment",
    "renew": "Investment still held",
    "invNote": "€800,000 in Attica, Thessaloniki, Mykonos, Santorini and larger islands; €400,000 elsewhere; €250,000 for converted buildings",
    "need": [
     "One property at the full threshold (no splitting across homes)",
     "No short-term rental such as Airbnb",
     "Proof the money came from abroad and is legally earned",
     "Health insurance; €150 fee per adult family member"
    ]
   },
   {
    "type": "Investment",
    "name": "Golden Visa (funds, shares or deposits)",
    "inv": 350000,
    "prYears": 7,
    "open": true,
    "note": "For investors who prefer financial assets to property; no requirement to live in Greece",
    "stay": "No minimum stay",
    "stayDays": 0,
    "fee": 2000,
    "time": "About 6–9 months for the permit; you can live there while it is processed",
    "valid": "5 years, renewable for as long as you keep the investment",
    "renew": "Investment still held",
    "invNote": "€350,000 in an approved Greek fund, or €500,000 in deposits, government bonds or listed shares",
    "need": [
     "Investment made through a Greek bank or fund",
     "Proof the money came from abroad and is legally earned",
     "Health insurance; €150 fee per adult family member"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 7,
    "open": true,
    "note": "At least €3,500 a month net from clients abroad; apply at a Greek consulate (in-country applications ended in 2026)",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; net income of at least €3,500 a month (20% more for a spouse, 15% more per child)",
    "fee": 1075,
    "time": "About 1 month at the consulate, then 2–3 months for the permit",
    "valid": "1-year visa, then a 2-year permit renewable for 2 more",
    "renew": "Same remote work and income",
    "need": [
     "Contract with a foreign employer or clients",
     "Proof of income",
     "Apply at a Greek consulate before travelling",
     "Health insurance"
    ]
   },
   {
    "type": "Passive income",
    "name": "Financially independent person visa",
    "inv": 0,
    "prYears": 7,
    "open": true,
    "note": "About €3,500 a month passive income; no work in Greece",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; passive income of at least €3,500 a month (20% more for a spouse, 15% more per child)",
    "fee": 1075,
    "time": "About 1 month at the consulate, then 2–3 months for the permit",
    "valid": "3 years, renewable",
    "renew": "Same passive income, still no work in Greece",
    "need": [
     "Proof of steady passive income (pension, rent, dividends)",
     "A home rented or bought in Greece",
     "Health insurance"
    ]
   }
  ],
  "cost": {
   "inc": 800,
   "legal": 2200,
   "office": 1000,
   "acct": 2000,
   "pay": 400,
   "permit": "Residence by investment · 5 years, renewable",
   "family": "Included",
   "market": "EU single market"
  },
  "routeType": "Investment"
 },
 {
  "name": "Montenegro",
  "route": "Temporary residence for business",
  "who": "For founders who register and run a company in Montenegro.",
  "inv": 0,
  "invNote": "No fixed minimum",
  "fee": 100,
  "setup": 1000,
  "acct": 1000,
  "time": "About 1 month",
  "valid": "1 year, renewable",
  "pr": "After 5 years",
  "cit": 9,
  "pit": "15%",
  "div": 15,
  "need": [
   "A registered Montenegrin company that really operates",
   "Proof of funds, accommodation and health insurance",
   "Work permit as director, applied for with the residence permit"
  ],
  "pros": [
   "Company tax 9% on the first €100,000 of profit (12–15% above)",
   "Uses the euro",
   "Digital nomads pay no tax on foreign income"
  ],
  "cons": [
   "Small market",
   "Outside the EU (candidate country)",
   "Citizenship takes 10 years and you must give up your other passport"
  ],
  "renew": "Company active and taxes paid",
  "stay": "Live in Montenegro",
  "stayDays": 183,
  "citizen": "After 10 years",
  "citYears": 10,
  "dual": "No",
  "lang": "Montenegrin language test for citizenship",
  "prYears": 5,
  "english": false,
  "eu": false,
  "alts": [
   {
    "type": "Real estate",
    "name": "Residence through property ownership",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Owning a home there supports a one-year permit, renewed yearly; no fixed minimum price, but rules tightened in 2026",
    "stay": "Live there part of the year",
    "stayDays": 90,
    "invNote": "Owning a home in Montenegro; no fixed minimum price",
    "fee": 100,
    "time": "About 1–2 months",
    "valid": "1 year, renewed yearly",
    "renew": "Still owning the home, with means to live on",
    "need": [
     "Title deed for a home in Montenegro",
     "Proof of means to live on",
     "Health insurance",
     "Clean criminal record"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad residence",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or owning, a company outside Montenegro; the scheme is legislated only until the end of 2026",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income from abroad, roughly €1,400–€1,600 a month (no fixed official minimum)",
    "fee": 100,
    "time": "About 2–4 weeks",
    "valid": "2 years, renewable once (4 years in total)",
    "renew": "Same remote work and income; apply in person 30 days before expiry",
    "need": [
     "Contract with a foreign employer or own foreign company",
     "Proof of income and a place to live",
     "Health insurance",
     "Clean criminal record"
    ]
   },
   {
    "type": "Investment",
    "name": "Citizenship by investment",
    "inv": 250000,
    "prYears": 0,
    "open": false,
    "note": "Ended at the end of 2022",
    "stay": "—",
    "stayDays": 0
   }
  ],
  "cost": {
   "inc": 200,
   "legal": 800,
   "office": 400,
   "acct": 1000,
   "pay": 250,
   "permit": "Business residence · 1 year, renewable",
   "family": "Can join you",
   "market": "Montenegro (EU candidate)"
  }
 },
 {
  "name": "Malta",
  "route": "Malta Start-up Residence Programme",
  "who": "For non-EU founders of innovative start-ups, with family included.",
  "inv": 25000,
  "invNote": "€25,000 in share capital or investment (€10,000 more per co-founder beyond four)",
  "fee": 750,
  "setup": 4000,
  "acct": 3500,
  "time": "2–4 months",
  "valid": "3 years, then renewable for 5",
  "pr": "After 5 years",
  "cit": 35,
  "pit": "35%",
  "div": 0,
  "need": [
   "Business plan approved by Malta Enterprise",
   "€25,000 paid-up capital or investment in the Maltese company",
   "Health insurance and a clean criminal record"
  ],
  "pros": [
   "English-speaking",
   "Tax refunds can cut company tax sharply",
   "Hub for gaming and fintech"
  ],
  "cons": [
   "35% headline company tax before refunds",
   "Small home market",
   "Higher set-up costs"
  ],
  "renew": "Company still innovative and active",
  "stay": "Live in Malta",
  "stayDays": 183,
  "citizen": "Usually after 5 of the last 7 years; discretionary",
  "citYears": 7,
  "dual": "Yes",
  "lang": "English or Maltese",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Real estate",
    "name": "Permanent Residence Programme",
    "inv": 375000,
    "prYears": 0,
    "open": true,
    "note": "For wealthy families who want permanent EU residence without having to live in Malta",
    "stay": "No minimum stay",
    "stayDays": 0,
    "invNote": "Buy property for at least €375,000 or rent for €14,000 a year (kept for 5 years), plus a €60,000 administration fee, €37,000 contribution and €2,000 donation",
    "time": "About 6–8 months",
    "valid": "Permanent; residence card renewed every 5 years",
    "renew": "Property kept for 5 years and the card renewed",
    "pr": "Permanent residence straight away",
    "need": [
     "Assets of at least €500,000 (€150,000 of them in financial assets)",
     "Proof the money is legally earned",
     "Health insurance and a clean record",
     "Fees are per family, not per person; €7,500 more per extra adult"
    ]
   },
   {
    "type": "Talent",
    "name": "Key Employee Initiative",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "Fast-track work permit for managers and highly qualified specialists hired by a Maltese company",
    "stay": "Live in Malta",
    "stayDays": 183,
    "invNote": "None; salary of at least about €45,000 a year",
    "fee": 310,
    "time": "About 5–10 working days once the file is complete",
    "valid": "1 year, renewable (up to 3 years at a time)",
    "renew": "Same job at the salary threshold",
    "need": [
     "Degree or proven experience for the role",
     "Employer's statement that the job is highly specialised",
     "Job contract at the salary threshold",
     "Health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Nomad residence permit",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or freelancing for, companies outside Malta",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; gross income of at least €42,000 a year",
    "fee": 300,
    "time": "About 1 month",
    "valid": "1 year, renewable up to 4 years in total",
    "renew": "Same remote work and income",
    "need": [
     "Contract with a foreign employer or clients",
     "Proof of income",
     "Health insurance and a rental contract in Malta",
     "Clean criminal record"
    ]
   },
   {
    "type": "Investment",
    "name": "Citizenship by investment",
    "inv": 600000,
    "prYears": 0,
    "open": false,
    "note": "Ended after the EU Court of Justice ruling of April 2025",
    "stay": "—",
    "stayDays": 0
   }
  ],
  "cost": {
   "inc": 1000,
   "legal": 3000,
   "office": 1500,
   "acct": 3500,
   "pay": 400,
   "permit": "Start-up Residence · 3 years, renewable",
   "family": "Included",
   "market": "EU single market"
  }
 },
 {
  "name": "Cyprus",
  "route": "Start-up visa scheme",
  "who": "For non-EU founders who set up an innovative company with its head office in Cyprus.",
  "inv": 20000,
  "invNote": "About €20,000 starting capital (less for a solo founder)",
  "fee": 200,
  "setup": 3000,
  "acct": 2500,
  "time": "1–2 months",
  "valid": "1 year, renewable",
  "pr": "After 5 years",
  "cit": 15,
  "pit": "35%",
  "div": 0,
  "need": [
   "About €20,000 starting capital",
   "An innovative business plan approved by the Deputy Ministry of Research",
   "Head office and tax residence in Cyprus",
   "Team of up to 5 founders"
  ],
  "pros": [
   "15% company tax (from 2026)",
   "Dividends: 0% for non-domiciled residents, 5% for others (from 2026)",
   "English widely used in business"
  ],
  "cons": [
   "Start-up scheme currently runs to December 2026, with a quota of 150 visas",
   "Small home market",
   "Limited venture capital"
  ],
  "renew": "Company active; head office in Cyprus",
  "stay": "Live in Cyprus",
  "stayDays": 183,
  "citizen": "After 7 years (faster for skilled)",
  "citYears": 7,
  "dual": "Yes",
  "lang": "Greek B1",
  "prYears": 5,
  "english": true,
  "eu": true,
  "alts": [
   {
    "type": "Real estate",
    "name": "Permanent residence by property",
    "inv": 300000,
    "prYears": 0,
    "open": true,
    "note": "For people buying new property in Cyprus who want permanent residence and have a secure income from abroad",
    "stay": "A visit every 2 years",
    "stayDays": 1,
    "invNote": "€300,000 in new property (or approved alternatives), plus €50,000 a year of income from abroad",
    "fee": 500,
    "time": "About 2–4 months",
    "valid": "Permanent; you must visit at least once every 2 years",
    "renew": "Property kept; visit Cyprus every 2 years",
    "pr": "Permanent residence straight away",
    "need": [
     "New property from a developer, paid at least €300,000",
     "Proof of €50,000 a year in foreign income",
     "€30,000 in a Cypriot bank for 3 years",
     "Clean criminal record"
    ]
   },
   {
    "type": "Talent",
    "name": "Work permit through a foreign-owned company",
    "inv": 0,
    "prYears": 5,
    "open": true,
    "note": "For directors and staff of foreign-owned companies (Business Facilitation Unit); salary of about €2,500 a month or more; family can join",
    "stay": "Live in Cyprus",
    "stayDays": 183,
    "invNote": "None; salary of at least about €2,500 a month",
    "fee": 140,
    "time": "About 1 month through the Business Facilitation Unit",
    "valid": "Up to 3 years, renewable",
    "renew": "Same job with the foreign-owned company",
    "need": [
     "Employer registered as a foreign-interest company",
     "Degree or relevant experience",
     "Job contract at the salary threshold",
     "Health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Digital nomad visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or freelancing for, companies outside Cyprus",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; net income of at least €3,500 a month (more with family)",
    "fee": 140,
    "time": "About 1–2 months",
    "valid": "1 year, renewable for 2 more (3 years in total)",
    "renew": "Same remote work and income",
    "need": [
     "Contract with a foreign employer or clients",
     "Proof of income",
     "Health insurance and a place to live",
     "Clean criminal record"
    ]
   }
  ],
  "cost": {
   "inc": 500,
   "legal": 2500,
   "office": 1200,
   "acct": 2500,
   "pay": 300,
   "permit": "Start-up visa · 1 year, renewable",
   "family": "Can join you",
   "market": "EU single market"
  }
 },
 {
  "name": "UAE",
  "route": "Golden Visa for entrepreneurs",
  "who": "Long-term residence for entrepreneurs who own or found an approved or qualifying project.",
  "inv": 125000,
  "invNote": "A project worth at least AED 500,000 (about €120,000), or approval from an accredited incubator",
  "fee": 3000,
  "setup": 10000,
  "acct": 4000,
  "time": "2–6 weeks",
  "valid": "10 years",
  "pr": "Long-term residence; citizenship rare",
  "cit": 9,
  "pit": "0%",
  "div": 0,
  "need": [
   "A UAE company (free zone or mainland) worth at least AED 500,000, or an incubator endorsement",
   "Approval from the economy ministry or the local economic department",
   "Health insurance"
  ],
  "pros": [
   "No personal income tax",
   "Company tax 0% on the first AED 375,000 of profit",
   "Ten-year residence without a local sponsor, family included"
  ],
  "cons": [
   "Higher set-up and office costs",
   "Citizenship rarely available",
   "9% company tax above AED 375,000 of profit"
  ],
  "renew": "Keep the qualifying business or investment",
  "stay": "No minimum stay",
  "stayDays": 0,
  "citizen": "Not generally available",
  "citYears": 99,
  "dual": "No",
  "lang": "None",
  "prYears": 99,
  "english": true,
  "eu": false,
  "alts": [
   {
    "type": "Real estate",
    "name": "Golden Visa through property",
    "inv": 470000,
    "prYears": 99,
    "open": true,
    "note": "For property buyers who want long-term residence for the family; no need to live there",
    "stay": "No minimum stay",
    "stayDays": 0,
    "fee": 1250,
    "time": "About 2–4 weeks once the documents are ready",
    "valid": "10 years, renewable",
    "invNote": "Property worth at least AED 2 million (about €470,000), alone or in a portfolio; mortgaged homes allowed",
    "renew": "Still owning property of the same value",
    "need": [
     "Title deed with a valuation of at least AED 2 million",
     "Medical test and Emirates ID",
     "Health insurance"
    ]
   },
   {
    "type": "Investment",
    "name": "Golden Visa for investors",
    "inv": 470000,
    "prYears": 99,
    "open": true,
    "note": "For investors in UAE companies or approved funds, or owners of large tax-paying companies",
    "stay": "No minimum stay",
    "stayDays": 0,
    "fee": 1250,
    "time": "About 2–4 weeks once the documents are ready",
    "valid": "10 years, renewable",
    "invNote": "AED 2 million (about €470,000) in an approved fund or company capital, or a company paying AED 250,000 a year in tax",
    "renew": "Investment or company still in place",
    "need": [
     "Bank letter or fund statement for the investment",
     "Company documents and trade licence where relevant",
     "Medical test and health insurance"
    ]
   },
   {
    "type": "Self-employed",
    "name": "Green Visa for freelancers",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For freelancers and self-employed people who want to sponsor themselves without an employer",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; a freelance permit plus a degree, or about AED 360,000 a year income over the last 2 years",
    "fee": 850,
    "time": "About 2–4 weeks",
    "valid": "5 years, renewable",
    "renew": "Freelance permit kept and income or degree still shown",
    "need": [
     "Freelance permit from the Ministry of Human Resources",
     "Bachelor's degree or proof of AED 360,000 a year income",
     "Medical test and health insurance"
    ]
   },
   {
    "type": "Remote work",
    "name": "Remote work visa",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For remote workers employed by, or owning, a company outside the UAE",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; income of at least about US$3,500 a month",
    "fee": 560,
    "time": "About 1–2 weeks",
    "valid": "1 year, renewable",
    "renew": "Same remote work and income",
    "need": [
     "Employment contract or company ownership abroad",
     "Last 3 months' payslips or bank statements",
     "Health insurance valid in the UAE"
    ]
   }
  ],
  "cost": {
   "inc": 4000,
   "legal": 6000,
   "office": 5000,
   "acct": 4000,
   "pay": 500,
   "permit": "Golden Visa · 10 years",
   "family": "Can join you",
   "market": "Gulf, Africa, South Asia"
  }
 },
 {
  "name": "Singapore",
  "route": "EntrePass",
  "who": "For founders starting a venture-backed or innovative business in Singapore.",
  "inv": 0,
  "invNote": "No fixed amount: venture funding, intellectual property, research ties or a strong track record",
  "fee": 230,
  "setup": 3000,
  "acct": 3000,
  "time": "About 8 weeks",
  "valid": "1 year, then 2",
  "pr": "Case by case",
  "cit": 17,
  "pit": "24%",
  "div": 0,
  "need": [
   "A Singapore private limited company (or one you will register)",
   "At least one EntrePass criterion: venture funding, own intellectual property, research ties or a strong track record",
   "A business plan"
  ],
  "pros": [
   "Hub for Asia-Pacific",
   "17% company tax with start-up exemptions; no dividend tax",
   "Efficient government"
  ],
  "cons": [
   "High living and office costs",
   "Renewal needs local spending and hiring targets",
   "Permanent residence not guaranteed"
  ],
  "renew": "Business meets spending and hiring targets",
  "stay": "Live in Singapore",
  "stayDays": 183,
  "citizen": "Case by case, usually after 2 years as a permanent resident",
  "citYears": 99,
  "dual": "No",
  "lang": "None",
  "prYears": 8,
  "english": true,
  "eu": false,
  "alts": [
   {
    "type": "Investment",
    "name": "Global Investor Programme",
    "inv": 6600000,
    "prYears": 0,
    "open": true,
    "note": "For established business owners and family offices who want permanent residence from day one",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "S$10 million (about €6.6m) in a new or expanding Singapore business with hiring targets, or S$25 million in an approved fund",
    "time": "About 6–9 months",
    "valid": "Permanent residence; re-entry permit for 5 years, then reviewed",
    "renew": "Investment and hiring targets met within 5 years",
    "pr": "Permanent residence straight away",
    "need": [
     "Business turnover of at least S$200 million (or family office assets of S$200 million+)",
     "Detailed business or investment plan",
     "Several years of entrepreneurial track record"
    ]
   },
   {
    "type": "Talent",
    "name": "Employment Pass",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "Job offer paying at least about S$5,600 a month (more in finance), scored under the COMPASS points system; permanent residence case by case",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least S$5,600 a month (S$6,200 in finance), higher with age; rising to S$6,000 from 2027",
    "fee": 230,
    "time": "About 2–3 weeks online",
    "valid": "Up to 2 years at first, then up to 3",
    "renew": "Same job, still scoring enough under COMPASS",
    "need": [
     "Job offer from a Singapore employer",
     "Enough COMPASS points (salary, qualifications, employer)",
     "Degree or strong professional record"
    ]
   },
   {
    "type": "Talent",
    "name": "ONE Pass (Overseas Networks and Expertise Pass)",
    "inv": 0,
    "prYears": 99,
    "open": true,
    "note": "For top talent earning about S$30,000 a month or with outstanding achievements; 5 years, can run several companies",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; salary of at least S$30,000 a month, or outstanding achievements in arts, sport, science or research",
    "fee": 230,
    "time": "About 4–8 weeks",
    "valid": "5 years, renewable for 5",
    "renew": "Salary still at the threshold over the past 5 years",
    "need": [
     "Salary of S$30,000 a month (last job abroad or new Singapore job)",
     "Or proof of outstanding achievements",
     "Lets you start, run and work for several companies at once"
    ]
   }
  ],
  "cost": {
   "inc": 300,
   "legal": 2700,
   "office": 2400,
   "acct": 3000,
   "pay": 500,
   "permit": "EntrePass · 1 year, then 2",
   "family": "Can join with passes",
   "market": "Asia-Pacific"
  }
 },
 {
  "name": "Canada",
  "route": "Owner-operator work permit (C11)",
  "who": "For founders who buy or start a Canadian business they control and run themselves. A work permit, not permanent residence.",
  "inv": 0,
  "invNote": "No fixed minimum; the investment must be substantial and the business must benefit Canada",
  "fee": 110,
  "setup": 2000,
  "acct": 3000,
  "time": "Several months",
  "valid": "Usually 1–2 years, renewable",
  "pr": "Not by itself: later through Express Entry or a provincial programme",
  "cit": 26.5,
  "pit": "53%",
  "div": 39,
  "need": [
   "At least 50% ownership of a Canadian business you run",
   "A business plan showing jobs or other benefits for Canada",
   "Proof of funds and a substantial investment"
  ],
  "pros": [
   "Family can come with you (spouse can work)",
   "Access to the North American market",
   "Strong universities and talent"
  ],
  "cons": [
   "The Start-up Visa closed in 2026; its replacement pilot is not open yet",
   "Permanent residence is not guaranteed",
   "High personal tax"
  ],
  "renew": "Business still active and benefiting Canada",
  "stay": "Live in Canada",
  "stayDays": 183,
  "citizen": "After 3 years",
  "citYears": 3,
  "dual": "Yes",
  "lang": "English or French CLB 4",
  "prYears": 2,
  "english": true,
  "eu": false,
  "alts": [
   {
    "type": "Startup",
    "name": "Start-up Visa Program",
    "inv": 50000,
    "prYears": 0,
    "open": false,
    "note": "Paused: no new commitment certificates since 2025 and final applications closed on 30 June 2026; a new High Impact Start-up Pilot is announced but not open",
    "stay": "2 years in Canada in every 5",
    "stayDays": 146
   },
   {
    "type": "Self-employed",
    "name": "Self-employed Persons Program",
    "inv": 0,
    "prYears": 0,
    "open": false,
    "note": "Paused since April 2024 until further notice",
    "stay": "2 years in Canada in every 5",
    "stayDays": 146
   },
   {
    "type": "Investment",
    "name": "Provincial entrepreneur streams",
    "inv": 100000,
    "prYears": 2,
    "open": true,
    "note": "Each province sets its own rules, often CA$150,000–CA$600,000 investment and net-worth tests; work permit first, permanent residence once the business runs",
    "stay": "Live in the province",
    "stayDays": 183,
    "invNote": "Set by each province; often CA$150,000–CA$600,000 invested, plus a personal net-worth test",
    "fee": 1450,
    "time": "About 6–12 months for the nomination, then about 6 months for permanent residence",
    "valid": "Work permit for about 2 years while you run the business",
    "renew": "Business performance agreement met (investment, jobs, active management)",
    "pr": "After about 2 years once the province confirms the business targets",
    "need": [
     "Expression of interest and business plan for one province",
     "Proof of net worth and legally earned funds",
     "Exploratory visit or interview in many provinces",
     "Active management of the business in that province"
    ]
   },
   {
    "type": "Talent",
    "name": "Express Entry",
    "inv": 0,
    "prYears": 0,
    "open": true,
    "note": "Skilled workers, points-based; Canadian work experience helps; permanent from the start",
    "stay": "Live there",
    "stayDays": 183,
    "invNote": "None; points for age, education, language, work experience and a job offer",
    "fee": 1450,
    "time": "About 6–7 months after an invitation",
    "valid": "Permanent residence; PR card renewed every 5 years",
    "renew": "Live in Canada 2 years in every 5",
    "pr": "Permanent residence straight away",
    "need": [
     "Language test results in English or French",
     "Education credential assessment",
     "Skilled work experience (Canadian experience scores higher)",
     "Proof of settlement funds unless you have a job offer"
    ]
   }
  ],
  "cost": {
   "inc": 300,
   "legal": 1700,
   "office": 1200,
   "acct": 3000,
   "pay": 400,
   "permit": "Owner-operator work permit · 1–2 years, renewable",
   "family": "Included",
   "market": "North America"
  },
  "routeType": "Self-employed"
 },
 {
  "name": "Chile",
  "route": "Start-Up Chile (with Tech Visa)",
  "who": "A government accelerator that funds selected founders and fast-tracks a two-year visa to build from Chile.",
  "inv": 0,
  "invNote": "No investment needed: selected teams get CLP 15–75 million (about €14,000–€70,000) equity-free",
  "fee": 200,
  "setup": 1500,
  "acct": 1500,
  "time": "About 1 month after selection",
  "valid": "2 years (temporary residence)",
  "pr": "After 2 years",
  "cit": 27,
  "pit": "40%",
  "div": 10,
  "need": [
   "Selection in a Start-Up Chile call (Build, Ignite or Growth)",
   "A scalable, tech-based business",
   "Temporary residence applied for before the funding agreement is signed"
  ],
  "pros": [
   "Equity-free funding for selected teams",
   "Company tax falling to 23% by 2029 (12.5% for small firms until 2027)",
   "Base for Latin American expansion"
  ],
  "cons": [
   "Selection is competitive and calls open only a few times a year",
   "Company tax still 27% in 2026",
   "Distance from Europe and the US"
  ],
  "renew": "Programme and business still active",
  "stay": "Under 180 days a year abroad",
  "stayDays": 183,
  "citizen": "After 5 years",
  "citYears": 5,
  "dual": "Yes",
  "lang": "None (Spanish needed day to day)",
  "prYears": 2,
  "english": false,
  "eu": false,
  "alts": [
   {
    "type": "Investment",
    "name": "Temporary residence for investors",
    "inv": 0,
    "prYears": 2,
    "open": true,
    "note": "For people investing in an active Chilean business, not property or bank deposits",
    "stay": "Live mainly there",
    "stayDays": 183,
    "invNote": "No fixed legal minimum; in practice about US$500,000 in an active, productive business",
    "fee": 100,
    "time": "About 2–6 months",
    "valid": "Up to 2 years",
    "renew": "Investment active and documented",
    "pr": "Permanent residence after 2 years",
    "need": [
     "Proof of the investment and its source",
     "Business plan or company documents",
     "Clean criminal record",
     "Health insurance"
    ]
   },
   {
    "type": "Talent",
    "name": "Tech Visa for professionals",
    "inv": 0,
    "prYears": 2,
    "open": true,
    "note": "Fast-track temporary residence for tech specialists with a job offer from a certified Chilean company",
    "stay": "Live mainly there",
    "stayDays": 183,
    "invNote": "None; a job contract of at least 3 months with a certified tech company",
    "fee": 100,
    "time": "About 15 working days",
    "valid": "Up to 2 years",
    "renew": "Same job or another certified tech employer",
    "pr": "Permanent residence after 2 years",
    "need": [
     "Job contract with a certified tech company",
     "Sponsorship letter from InvestChile or Start-Up Chile",
     "Degree or proven tech experience",
     "Clean criminal record"
    ]
   }
  ],
  "cost": {
   "inc": 200,
   "legal": 1300,
   "office": 800,
   "acct": 1500,
   "pay": 300,
   "permit": "Temporary residence via Start-Up Chile · 2 years",
   "family": "Can join you",
   "market": "Latin America"
  },
  "routeType": "Startup"
 }
];

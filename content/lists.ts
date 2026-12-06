/**
 * Lists in Insights. INDICATIVE figures (approximate last-round valuations and net worth, US$ bn) — the pages say so.
 * Update the figures here (or ask for an admin editor) before relying on them.
 */
export type Unicorn = { name: string; what: string; country: string; region: "latam" | "europe" | "na" | "asia" | "mea"; sector: string; valueBn: number; since: number };
export type Fortune = { name: string; source: string; industry: string; origin: "Founder" | "Inherited"; worthBn: number };
export const listsUpdated = "December 2026";
export const regions = [["all", "All regions"], ["latam", "Latin America"], ["europe", "Europe"], ["na", "North America"], ["asia", "Asia"], ["mea", "Middle East & Africa"]] as const;
export const unicorns: Unicorn[] = [
 {
  "name": "Revolut",
  "what": "Digital banking",
  "country": "United Kingdom",
  "region": "europe",
  "sector": "Fintech",
  "valueBn": 45,
  "since": 2018
 },
 {
  "name": "Celonis",
  "what": "Process-mining software",
  "country": "Germany",
  "region": "europe",
  "sector": "Software",
  "valueBn": 13,
  "since": 2018
 },
 {
  "name": "N26",
  "what": "Mobile bank",
  "country": "Germany",
  "region": "europe",
  "sector": "Fintech",
  "valueBn": 9,
  "since": 2019
 },
 {
  "name": "Mistral AI",
  "what": "Open AI models",
  "country": "France",
  "region": "europe",
  "sector": "AI",
  "valueBn": 6,
  "since": 2023
 },
 {
  "name": "Kavak",
  "what": "Used-car marketplace",
  "country": "Mexico",
  "region": "latam",
  "sector": "Marketplace",
  "valueBn": 8.7,
  "since": 2020
 },
 {
  "name": "Rappi",
  "what": "Delivery super-app",
  "country": "Colombia",
  "region": "latam",
  "sector": "Consumer",
  "valueBn": 5.25,
  "since": 2018
 },
 {
  "name": "QuintoAndar",
  "what": "Home rentals and sales",
  "country": "Brazil",
  "region": "latam",
  "sector": "Proptech",
  "valueBn": 5.1,
  "since": 2019
 },
 {
  "name": "Creditas",
  "what": "Secured lending",
  "country": "Brazil",
  "region": "latam",
  "sector": "Fintech",
  "valueBn": 4.8,
  "since": 2020
 },
 {
  "name": "Ualá",
  "what": "Mobile banking",
  "country": "Argentina",
  "region": "latam",
  "sector": "Fintech",
  "valueBn": 2.75,
  "since": 2021
 },
 {
  "name": "Bitso",
  "what": "Crypto exchange",
  "country": "Mexico",
  "region": "latam",
  "sector": "Fintech",
  "valueBn": 2.2,
  "since": 2021
 },
 {
  "name": "NotCo",
  "what": "Plant-based food",
  "country": "Chile",
  "region": "latam",
  "sector": "Food",
  "valueBn": 1.5,
  "since": 2021
 },
 {
  "name": "Habi",
  "what": "Home buying",
  "country": "Colombia",
  "region": "latam",
  "sector": "Proptech",
  "valueBn": 1,
  "since": 2021
 },
 {
  "name": "Stripe",
  "what": "Online payments",
  "country": "United States",
  "region": "na",
  "sector": "Fintech",
  "valueBn": 70,
  "since": 2014
 },
 {
  "name": "Databricks",
  "what": "Data and AI platform",
  "country": "United States",
  "region": "na",
  "sector": "AI",
  "valueBn": 62,
  "since": 2019
 },
 {
  "name": "Anduril",
  "what": "Defence technology",
  "country": "United States",
  "region": "na",
  "sector": "Hardware",
  "valueBn": 30,
  "since": 2019
 },
 {
  "name": "Shein",
  "what": "Online fashion",
  "country": "Singapore",
  "region": "asia",
  "sector": "Consumer",
  "valueBn": 66,
  "since": 2018
 },
 {
  "name": "Zepto",
  "what": "Quick commerce",
  "country": "India",
  "region": "asia",
  "sector": "Consumer",
  "valueBn": 5,
  "since": 2023
 },
 {
  "name": "Ninja",
  "what": "Quick commerce",
  "country": "Saudi Arabia",
  "region": "mea",
  "sector": "Consumer",
  "valueBn": 1.5,
  "since": 2023
 },
 {
  "name": "Tabby",
  "what": "Buy now, pay later",
  "country": "Saudi Arabia",
  "region": "mea",
  "sector": "Fintech",
  "valueBn": 3.3,
  "since": 2023
 },
 {
  "name": "Flutterwave",
  "what": "Payments for Africa",
  "country": "Nigeria",
  "region": "mea",
  "sector": "Fintech",
  "valueBn": 3,
  "since": 2021
 }
];
export const richLatam: Record<string, Fortune[]> = {
 "Brazil": [
  {
   "name": "Vicky Safra & family",
   "source": "Safra Group",
   "industry": "Banking",
   "origin": "Inherited",
   "worthBn": 20
  },
  {
   "name": "Jorge Paulo Lemann & family",
   "source": "3G Capital, AB InBev",
   "industry": "Beverages",
   "origin": "Founder",
   "worthBn": 16
  },
  {
   "name": "Marcel Herrmann Telles",
   "source": "3G Capital, AB InBev",
   "industry": "Beverages",
   "origin": "Founder",
   "worthBn": 11
  },
  {
   "name": "Carlos Alberto Sicupira & family",
   "source": "3G Capital, AB InBev",
   "industry": "Beverages",
   "origin": "Founder",
   "worthBn": 9
  },
  {
   "name": "André Esteves",
   "source": "BTG Pactual",
   "industry": "Banking",
   "origin": "Founder",
   "worthBn": 7
  },
  {
   "name": "Rubens Ometto Silveira Mello",
   "source": "Cosan",
   "industry": "Energy",
   "origin": "Inherited",
   "worthBn": 3
  }
 ],
 "Mexico": [
  {
   "name": "Carlos Slim Helú & family",
   "source": "América Móvil, Grupo Carso",
   "industry": "Telecom",
   "origin": "Founder",
   "worthBn": 100
  },
  {
   "name": "Germán Larrea Mota-Velasco & family",
   "source": "Grupo México",
   "industry": "Mining",
   "origin": "Inherited",
   "worthBn": 30
  },
  {
   "name": "Ricardo Salinas Pliego",
   "source": "Grupo Salinas",
   "industry": "Retail, media",
   "origin": "Inherited",
   "worthBn": 12
  },
  {
   "name": "Juan Beckmann Vidal & family",
   "source": "Becle (Cuervo)",
   "industry": "Spirits",
   "origin": "Inherited",
   "worthBn": 8
  },
  {
   "name": "Alejandro Baillères Gual & family",
   "source": "Grupo Bal",
   "industry": "Mining, retail",
   "origin": "Inherited",
   "worthBn": 8
  },
  {
   "name": "María Asunción Aramburuzabala",
   "source": "Tresalia Capital",
   "industry": "Investments",
   "origin": "Inherited",
   "worthBn": 7
  }
 ],
 "Chile": [
  {
   "name": "Iris Fontbona & family",
   "source": "Antofagasta (Luksic)",
   "industry": "Mining",
   "origin": "Inherited",
   "worthBn": 30
  },
  {
   "name": "Julio Ponce Lerou",
   "source": "SQM",
   "industry": "Chemicals",
   "origin": "Founder",
   "worthBn": 4
  },
  {
   "name": "Horst Paulmann & family",
   "source": "Cencosud",
   "industry": "Retail",
   "origin": "Founder",
   "worthBn": 3
  },
  {
   "name": "Roberto Angelini Rossi",
   "source": "Empresas Copec",
   "industry": "Forestry, fuel",
   "origin": "Inherited",
   "worthBn": 3
  },
  {
   "name": "Matte family",
   "source": "CMPC",
   "industry": "Forestry",
   "origin": "Inherited",
   "worthBn": 3
  }
 ],
 "Colombia": [
  {
   "name": "Luis Carlos Sarmiento Angulo",
   "source": "Grupo Aval",
   "industry": "Banking",
   "origin": "Founder",
   "worthBn": 9
  },
  {
   "name": "Jaime Gilinski Bacal",
   "source": "GNB Sudameris",
   "industry": "Banking",
   "origin": "Inherited",
   "worthBn": 7
  },
  {
   "name": "Alejandro Santo Domingo & family",
   "source": "Valorem, AB InBev",
   "industry": "Beverages",
   "origin": "Inherited",
   "worthBn": 5
  },
  {
   "name": "Ardila Lülle family",
   "source": "Organización Ardila Lülle",
   "industry": "Beverages, media",
   "origin": "Inherited",
   "worthBn": 2
  }
 ],
 "Argentina": [
  {
   "name": "Marcos Galperin",
   "source": "MercadoLibre",
   "industry": "E-commerce",
   "origin": "Founder",
   "worthBn": 8
  },
  {
   "name": "Paolo Rocca & family",
   "source": "Techint",
   "industry": "Steel, energy",
   "origin": "Inherited",
   "worthBn": 6
  },
  {
   "name": "Alejandro Bulgheroni & family",
   "source": "Pan American Energy",
   "industry": "Energy",
   "origin": "Inherited",
   "worthBn": 6
  },
  {
   "name": "Eduardo Eurnekian",
   "source": "Corporación América",
   "industry": "Airports",
   "origin": "Founder",
   "worthBn": 2
  }
 ],
 "Peru": [
  {
   "name": "Brescia family",
   "source": "Grupo Breca",
   "industry": "Mining, industry",
   "origin": "Inherited",
   "worthBn": 6
  },
  {
   "name": "Carlos Rodríguez-Pastor",
   "source": "Intercorp",
   "industry": "Banking, retail",
   "origin": "Inherited",
   "worthBn": 5
  },
  {
   "name": "Eduardo Hochschild",
   "source": "Hochschild Mining",
   "industry": "Mining",
   "origin": "Inherited",
   "worthBn": 2
  }
 ]
};

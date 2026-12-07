/**
 * LP-ONLY. The three annexes of the LP site, in English. Spanish: annex.es.ts (same shape).
 * Source: "Malbec Ventures - LP Website Annex Content Pack - DEC 2026" (prepared 6 Dec 2026).
 * HEADLINE / BODY COPY from the pack is used as written. Fund figures follow the site's current figures
 * (fund.ts), not the older ones in the pack. Items the pack marks CONFIRM are left out or shown as
 * "to be confirmed"; see docs/open-items.md.
 */

export const annexDisclaimer =
  "For information only. This is not an offer to sell or a solicitation to buy any security. Venture capital investments are illiquid, high-risk and may result in the loss of the entire amount invested. Historical asset-class performance is not a guide to the future performance of any Malbec Ventures vehicle. Market data comes from the third-party sources cited and has not been independently verified. Portfolio marks, where shown, are unrealized and unaudited.";

/* ------------------------------------------------------------------ Annex 1 */
export const annexVc = {
  quote: {
    short: "We have the best risk capital system in the world, by far. ... You can raise $50 million of seed capital to do something that only has a 10% chance of working. That's crazy.",
    highlight: "10% chance of working",
    long: "We have the best risk capital system in the world, by far. So people get confused about why does the United States have so much venture success, so much entrepreneurial success? Why are the big tech companies here and not somewhere else? ... There are a bunch of reasons for that, but the biggest one, eight of 10 points there, is that we have better risk capital. ... It's not the banking system. We have a good banking system, but so does Europe. ... You can raise $50 million of seed capital to do something that only has a 10% chance of working. That's crazy.",
    longLabel: "Read the longer passage",
    who: "Jeff Bezos",
    where: "New York Times DealBook Summit, 4 December 2024",
    href: "https://www.nytimes.com/live/2024/12/04/business/dealbook-summit-news",
  },
  opening: {
    headline: "The world's most valuable companies started as someone's risky bet.",
    body: [
      "Bezos was explaining why so many of the world's great technology companies are American. His answer was not talent, universities or banks. It was capital that is willing to be wrong nine times in order to be very right once.",
      "That kind of capital has a name. It is venture capital. This page explains how it works, what it costs in risk and patience, and what it has returned to the investors who do it well.",
    ],
  },
  what: {
    headline: "Patient money for companies that do not exist yet.",
    body: [
      "Venture capital is equity financing for young, private companies with the potential to grow very large. A venture fund pools money from investors, called limited partners, and a professional manager, the general partner, invests it in a portfolio of startups over several years.",
      "Three things set it apart from other investments. First, the investor buys ownership, not debt: there is no interest, no collateral and no repayment schedule. The return comes only if the company succeeds and is sold or goes public. Second, the money is locked in. A fund typically runs for eight to ten years, and investors cannot withdraw along the way. Third, the manager is active. Good venture investors open doors, recruit executives, help raise the next round and sit on boards.",
      "In return for the risk and the wait, venture investors own a piece of companies before the rest of the market can.",
    ],
    stepsTitle: "How a fund works, in five steps",
    steps: [
      { title: "Commit", text: "Investors commit capital to the fund. The manager commits its own money alongside them." },
      { title: "Invest", text: "Over the first three to four years the fund buys minority stakes in early-stage companies." },
      { title: "Build", text: "The manager works with the founders and reserves capital to invest again in the companies that are winning." },
      { title: "Exit", text: "Companies are acquired or listed on a stock exchange, usually five to ten years after the first investment." },
      { title: "Distribute", text: "Proceeds go back to investors. The manager shares in the profit only after investors get their capital back." },
    ],
    stagesTitle: "The stages",
    stagesHead: ["Stage", "What the company has", "What the money is for"],
    stages: [
      ["Pre-seed", "A team and an idea, sometimes a prototype", "Building the first product"],
      ["Seed", "A working product and first customers", "Proving that customers want it"],
      ["Series A", "Repeatable revenue", "Building the sales engine and the team"],
      ["Growth (Series B onward)", "A scaling business", "Expanding into new markets and products"],
    ],
    malbecStages: "Malbec Ventures invests at the first three stages, from pre-seed to Series A, where entry prices are lowest and the manager's work matters most.",
  },
  powerLaw: {
    headline: "A few companies make all the difference.",
    body: [
      "In most investing, results cluster around an average. In venture they do not. Most startups fail or return little. A small number return ten, fifty or a hundred times the money invested, and those few produce most of the profit of the whole portfolio. Investors call this the power law.",
      "The numbers are stark. In one study of more than 21,000 US venture financings, almost two thirds lost money, and only about 4% returned ten times the investment or more. Data from Horsley Bridge, an investor in hundreds of venture funds since 1985, shows that about 6% of deals produced about 60% of all returns.",
      "This changes how a venture investor has to think. The goal is not to avoid losses. It is to make sure the portfolio is positioned to hold one or two of the outliers, and to own enough of them when they arrive.",
    ],
    chartTitle: "100 venture financings, by outcome",
    groups: [
      { label: "Lost money (less than 1x)", n: 65 },
      { label: "Returned 1x to 10x", n: 31 },
      { label: "Returned 10x or more", n: 4 },
    ],
    annotation: "This 4% drives the returns.",
    curves: {
      title: "Two curves every venture investor lives with",
      illustrative: "Illustrative shapes, not Malbec data.",
      tail: {
        title: "The long tail",
        text: "Line up a portfolio's companies from best to worst. The first one or two return more than all the others combined; the rest form a long, flat tail near or below the money invested. This is why a venture fund needs enough companies to catch an outlier, and reserves to back it.",
        x: "Companies, best to worst", y: "Multiple returned",
      },
      j: {
        title: "The J-curve",
        text: "A fund's value usually dips in its first years: fees and set-up costs come first, weak companies are written down early, and the winners take years to be repriced. Value then climbs as the best companies raise larger rounds and exit. Patience is part of the return.",
        x: "Years since first close", y: "Net value to investors", zero: "Money invested",
      },
    },
    caption: "Rounded from the two headline findings: almost two thirds of financings lost money; about 4% returned 10x or more. The middle group is the remainder.",
    source: "Correlation Ventures, analysis of 21,640 US venture financings exited 2004 to 2013 (later updates in 2019 and 2023 found the same shape). Horsley Bridge data as published by Andreessen Horowitz, 2015.",
  },
  risks: {
    headline: "High risk, clearly stated.",
    intro: "Venture capital sits at the far end of the risk spectrum. An investor should go in knowing exactly what the risks are.",
    items: [
      { title: "Loss of capital", text: "Most early-stage companies fail. In a typical portfolio, more than half the investments return less than was put in, and some return nothing." },
      { title: "Illiquidity", text: "Capital is locked for the life of the fund, typically eight to ten years. There is no ready market on which to sell." },
      { title: "Long wait, uneven timing", text: "Losses tend to show early and winners take years to mature. Reported fund value usually dips before it rises (the J-curve)." },
      { title: "Manager dispersion", text: "The gap between the best and worst venture funds is far wider than in public markets. Choosing the manager matters more than choosing the asset class." },
      { title: "Concentration", text: "A fund's result depends on a handful of companies. Missing the winners, or owning too little of them, decides the outcome." },
      { title: "Dilution", text: "Later funding rounds reduce early investors' ownership unless they invest again." },
      { title: "Valuation uncertainty", text: "Until a company is sold, its value is an estimate. Interim marks are unrealized and can move in either direction." },
      { title: "Macro and currency", text: "Startups are exposed to funding cycles, interest rates and, in cross-border investing, to local economic and currency conditions." },
    ],
    closing: "For these reasons venture capital suits only investors who can afford to lose the amount invested and can leave it untouched for many years. It is normally a small part of a diversified portfolio.",
  },
  mitigation: {
    headline: "Risk cannot be removed.",
    headlineEm: "It can be managed.",
    intro: "Experienced venture investors do not try to avoid failure. They build a structure in which failures are affordable and winners are owned in size. These are the tools, and how Malbec Ventures applies them.",
    head: ["Tool", "How it works", "At Malbec Ventures"],
    rows: [
      ["Diversification", "Enough companies to give the power law room to work, across sectors, stages and vintages", "10–15 companies in the POC and 20–25 in Malbec 1, across two ecosystems and several sectors"],
      ["Selectivity", "Seeing many companies and investing in very few", "250+ startups reviewed to build a portfolio of 7"],
      ["Small first cheques, reserved follow-ons", "Start small, then put more capital behind the companies that prove themselves", "About 35% of Malbec 1's investable capital reserved for follow-on investments"],
      ["Entry price", "The lower the valuation at entry, the more room for the multiple", "Early-stage entry in Israel and in Argentina, where seed valuations are well below US levels"],
      ["Co-investors", "Investing alongside established funds adds diligence, capital and credibility", "Portfolio companies are co-invested with recognised Israeli and Latin American funds"],
      ["Hands-on support", "Introductions, hiring, follow-on fundraising, board work", "Partners on the ground in both ecosystems, with a network across government, academia, industry and defence-technology alumni"],
      ["Structure and currency", "A familiar fund structure, professional governance and hard-currency investments", "US-dollar investments; the POC is held in trust by IBI Capital as trustee"],
    ] as [string, string, string][],
  },
  delivered: {
    headline: "Over the long run, venture has paid for its risk. Not evenly, and not every year.",
    body: [
      "The standard benchmark for US venture capital is the Cambridge Associates US Venture Capital Index, which pools the net returns of institutional venture funds. Over the 15 and 20 years to the end of 2025 it returned 15.5% and 12.9% a year, ahead of the equivalent investment in the S&P 500. Over the last 10 years it was level with the S&P 500, and over the last three and five years it trailed a very strong public market.",
      "Two lessons follow. Venture rewards patience: the case for it is made over decades, not quarters. And the average hides a wide spread. The best funds have returned far more than the index and the weakest have lost money, which is why access, selection and entry price matter so much.",
    ],
    chartTitle: "Annualised net returns to 31 December 2025",
    horizons: ["1 year", "3 years", "5 years", "10 years", "15 years", "20 years", "25 years"],
    series: [
      { name: "US Venture Capital Index", values: [21.1, 8.7, 10.2, 14.9, 15.5, 12.9, 8.1] },
      { name: "S&P 500 (public market equivalent)", values: [18.0, 22.8, 14.8, 15.0, 14.2, 11.3, 9.9] },
      { name: "Nasdaq (public market equivalent)", values: [21.3, 31.1, 14.0, 17.8, 16.7, 13.7, 11.7] },
      { name: "Russell 2000 (public market equivalent)", values: [13.3, 13.8, 6.8, 9.7, 9.7, 8.6, 8.8] },
    ],
    chartHorizons: [2, 3, 4, 5], // 5, 10, 15 and 20 years in the chart; the table shows all
    tableLabel: "Show the full table",
    source: "Cambridge Associates, US PE/VC Benchmark Commentary, calendar year 2025 (published July 2026). Pooled horizon returns, net of fees, expenses and carried interest. Public indices shown on a modified public market equivalent (mPME) basis. The 25-year figure starts at the peak of the dot-com bubble.",
    caveat: "These figures describe the US asset class as a whole. They are historical, they are not a forecast, and they say nothing about what any Malbec Ventures vehicle will return.",
    tiles: [
      { value: "~$320B", label: "US venture investment in 2025, across more than 15,000 deals: the second-highest year on record", note: "NVCA 2026 Yearbook; PitchBook-NVCA Venture Monitor" },
      { value: "$515.8B", label: "US venture investment in the first nine months of 2026, already a record; 82.7% went to AI companies", note: "PitchBook-NVCA Venture Monitor, Q3 2026" },
      { value: "859", label: "US venture-backed unicorns, valued at $4.34 trillion", note: "NVCA 2026 Yearbook" },
    ],
  },
  economy: {
    headline: "A small asset class that builds a large share of the future.",
    body: [
      "Venture capital is a small part of the financial system and a large part of how new industries get built. A Stanford study of US public companies found that those backed by venture capital made up less than a fifth of listed companies but accounted for 42% of all research and development spending and employed about four million people. Among companies founded since 1979, the venture-backed ones accounted for 57% of market value and 82% of R&D.",
      "Apple, Amazon, Google, Nvidia and Tesla all began with venture funding. So did most of the tools the modern economy runs on.",
      "Israel is the clearest national example. A government programme called Yozma seeded the country's first venture funds in 1993. One generation later, high-tech produces 18.3% of Israel's GDP and 58% of its exports, about $85 billion a year, and employs roughly 400,000 people. In 2025 the sector contributed half of the country's economic growth.",
      "That is the playbook Malbec Ventures knows from the inside, and the reason we believe it can be applied again.",
    ],
    tiles: [
      { value: "42%", label: "of US public-company R&D comes from venture-backed companies", note: "Gornall and Strebulaev, Stanford GSB (data to 2013)" },
      { value: "57%", label: "of market value among US public companies founded since 1979", note: "Same study" },
      { value: "18.3%", label: "Israeli high-tech as a share of GDP, 2025", note: "Israel Innovation Authority, State of High-Tech 2026" },
      { value: "58%", label: "Israeli high-tech as a share of exports, 2025 (about $85 billion)", note: "Same report" },
    ],
    timeline: [
      { year: "1993", text: "Yozma seeds Israel's first venture funds" },
      { year: "2025", text: "High-tech is 58% of Israel's exports" },
    ],
  },
  bridge: {
    headline: "The model works. The question is where to apply it next.",
    body: "Venture capital built Silicon Valley and then built Israel's economy. The next annex compares Israel with a country that has the talent and is still missing the capital: Argentina.",
    cta: "Compare the two ecosystems",
  },
  heads: {
    what: "What venture capital is", powerLaw: "The power law", risks: "The risk profile", mitigation: "How risk is managed",
    delivered: "What the asset class has delivered", economy: "Why it matters to the economy",
  },
};

/* ------------------------------------------------------------------ Annex 2 */
export const annexEco = {
  opening: {
    subhead: "Israel built one of the world's deepest venture markets. Argentina built world-class companies almost without one.",
    body: [
      "Israel and Argentina look nothing alike on a map. One has ten million people on the eastern Mediterranean, the other forty-six million at the far end of South America. But they share something that matters more to an early-stage investor than geography: an unusual concentration of engineers and founders who build for global markets from day one.",
      "What separates them is capital. In 2025 Israeli startups raised $15.6 billion. Argentine startups raised about $450 million. That gap is the opportunity this fund was built for.",
    ],
    israel: { value: "$15.6B", label: "raised by Israeli startups in 2025" },
    argentina: { value: "~$450M", label: "raised by Argentine startups in 2025" },
  },
  scoreboard: {
    headline: "Two ecosystems at a glance",
    head: ["Measure", "Israel", "Argentina", "Source and period"],
    rows: [
      ["Population", "About 10 million", "About 46 million", "National statistics, rounded"],
      ["Private tech funding, 2025", "$15.6 billion", "About $450 million", "Startup Nation Central; Malbec estimate"],
      ["Funding per person, 2025", "About $1,540", "About $10", "Malbec calculation from the two rows above"],
      ["Funding in 2026 so far", "$12.8 billion, January to November", "More than $400 million in the first five months", "IVC-LeumiTech via Globes, 1 Dec 2026; ARCAP via La Nación, June 2026"],
      ["Exits, 2025", "About $74 billion in M&A", "99 M&A deals worth about $8 billion (2025)", "Startup Nation Central; Valio Ventures Tech M&A report"],
      ["Unicorns", "More than 100 Israeli-founded, cumulatively", "11 to 12 Argentine-founded", "Malbec ecosystem report (Feb 2026); press lists"],
      ["Active venture funds", "About 800", "About 30", "Malbec master figures"],
      ["Global ecosystem rank", "Tel Aviv: #4 in the world, valued at $250 billion", "Not in the global top 40", "Startup Genome, Global Startup Ecosystem Report 2026"],
      ["New startups per year", "About 775 (2025)", "About 160", "Israel Innovation Authority; Malbec Embassy deck citing Dealroom"],
      ["Landmark company", "Wiz, acquired by Google for $32 billion", "MercadoLibre, Latin America's most valuable company", "Public reports"],
    ] as [string, string, string, string][],
    note: "Note on Israel's 2025 funding: sources differ by method. Startup Nation Central reports $15.6 billion, the Israel Innovation Authority about $14.6 billion, and IVC-LeumiTech $10.7 billion. The 2026 year-to-date figure is from IVC-LeumiTech and is not directly comparable with the $15.6 billion.",
  },
  gap: {
    headline: "More than a hundred to one",
    body: [
      "Per person, Israel invested about $1,540 in its startups in 2025. Argentina invested about $10. No difference in talent explains a gap that size. It is a difference in the supply of venture capital.",
      "It shows in the shape of the market too. In Argentina, 88% of all funding rounds in 2025 were under $5 million, and more than half were pre-seed. The country has about 30 active venture funds; Israel has about 800. In Tel Aviv a good seed company chooses among many investors. In Buenos Aires it may meet only a few.",
      "And the gap is starting to close. Argentine startups raised more than $400 million in the first five months of 2026 alone.",
    ],
    chartTitle: "Venture funding per person, 2025",
    bars: [
      { label: "Israel", value: 1540, text: "~$1,540", detail: "$15.6B ÷ about 10.1M people" },
      { label: "Argentina", value: 10, text: "~$10", detail: "about $450M ÷ about 46M people" },
    ],
    ratio: "more than 100×",
    source: "Startup Nation Central; Malbec estimate for Argentina; national population statistics. Malbec calculation.",
  },
  economy: {
    headline: "What technology already means to each country",
    head: ["Measure", "Israel", "Argentina", "Source"],
    rows: [
      ["Tech as a share of exports", "58%, about $85 billion (2025)", "Knowledge services: $9.6 billion in 2025, and $10.1 billion in the 12 months to March 2026. The country's third-largest export complex", "Israel Innovation Authority 2026; Argencon"],
      ["Tech as a share of GDP", "18.3% (2025)", "Not published on a comparable basis", "Israel Innovation Authority 2026"],
      ["Tech employment", "About 400,000 people, 11.4% of all jobs", "285,000 knowledge-economy jobs; 162,598 software professionals, a record", "Israel Innovation Authority 2026; Argencon; CESSI, Q1 2026"],
      ["R&D spending", "6.8% of GDP, the highest in the OECD (2024)", "Not compared", "OECD, March 2026"],
      ["Multinational R&D centres", "511", "Global delivery hubs for Globant, Accenture, Google, SAP and others", "Israel Innovation Authority 2026; Malbec report"],
      ["Foreign share of venture funding", "About 70%", "High; most large rounds are led from abroad", "Israel Innovation Authority 2026; ARCAP"],
    ] as [string, string, string, string][],
    closing: "Technology is already Israel's main export. In Argentina it is the third-largest, behind agriculture and energy, and it is growing at more than 10% a year.",
  },
  talent: {
    headline: "Two different schools. Great founders in both.",
    rows: [
      ["Where talent is formed", "Elite military technology units (8200, 81, Talpiot) and research universities: Technion, Hebrew University, Tel Aviv University, Weizmann Institute", "A free public university system with more than two million students. University of Buenos Aires, ITBA, UTN, Córdoba. CONICET research network"],
      ["Known for", "Cybersecurity, AI, semiconductors, defence technology, digital health", "Fintech, e-commerce, software services, biotech, agtech"],
      ["English", "Business-level English is standard in tech", "#1 in Latin America and #26 worldwide for English proficiency (EF EPI 2026)"],
      ["Time zone", "Seven hours ahead of New York", "One to two hours ahead of New York: a full working day of overlap with the US"],
      ["Proof abroad", "Wiz, CyberArk, Mobileye, Check Point, monday.com", "MercadoLibre, Globant, Auth0 (acquired by Okta for $6.5 billion), Vercel, Ualá"],
      ["Founder profile", "Technical, fast, global from day one because the home market is small", "Resourceful, capital-efficient, used to building through volatility"],
    ] as [string, string, string][],
    closing: "Israeli founders learn to build under pressure in the army. Argentine founders learn it in the economy. Both produce people who do a lot with a little, which is exactly what an early-stage investor is looking for.",
  },
  cost: {
    headline: "The same dollar goes further",
    body: [
      "An early-stage company in Argentina can operate for roughly a third of the cost of the same company in Israel. A $1 million seed round that buys an Israeli startup about a year of runway can buy an Argentine team two years or more.",
      "Entry prices reflect it. By our estimate a typical seed round in Israel is priced at $7 million to $8 million. In Argentina it is closer to $3 million, and in the United States well above $12 million.",
    ],
    runwayTitle: "Runway from a $1 million seed round (Malbec estimates)",
    runway: [
      { label: "Israel", lo: 10, hi: 16, mid: 13 },
      { label: "Argentina", lo: 25, hi: 47, mid: 36 },
    ],
    months: "months",
    tableLabel: "Malbec estimates",
    head: ["Malbec estimates", "Israel", "Argentina", "Ratio"],
    rows: [
      ["Senior developer, annual cost", "$100,000 to $150,000", "$48,000 to $60,000", "about 2.2 to 1"],
      ["Average developer, annual cost", "$84,000 to $90,000", "$30,000 to $34,000", "about 2.8 to 1"],
      ["Monthly burn, team of 8 to 10", "$61,000 to $96,500", "$21,300 to $40,000", "about 2.5 to 3 to 1"],
      ["Runway from a $1 million seed round", "10 to 16 months", "25 to 47 months", ""],
      ["Typical seed valuation", "$7 million to $8 million", "about $3 million", ""],
    ] as [string, string, string, string][],
    source: "Malbec Ventures, Israel and Argentina Hi-Tech Ecosystem Comparative Report (February 2026) and Malbec market estimates. US median seed pre-money valuation for comparison: $18.3 million in 2026 to date (PitchBook-NVCA Venture Monitor, Q3 2026).",
  },
  mirror: {
    headline: "Argentina today looks like Israel a generation ago",
    body: [
      "In the 1960s, three quarters of Israel's exports were agricultural, and the Jaffa orange was the country's face to the world. Today agriculture is about 2% of exports and high-tech is 58%.",
      "What changed was not the talent. It was the arrival of venture capital, starting with a $100 million government programme in 1993 that seeded the first funds.",
      "Argentina today exports mostly what it grows: around 60% of its exports are agro-industrial. But knowledge services have already reached about 10%, and they are the fastest-growing part. The talent is there. The financing layer is what is missing, and it is what Israel knows how to build.",
    ],
    bars: [
      { label: "Israel, 1960s", agriculture: 75, tech: 0 },
      { label: "Israel, 2025", agriculture: 2, tech: 58 },
      { label: "Argentina, 2025", agriculture: 60, tech: 10 },
    ],
    arrow: "One generation, one catalyst",
    regime: {
      title: "Argentina under Milei: the new economic regime",
      intro: "Since December 2023 the government of President Javier Milei has turned the economy towards stability and openness.",
      points: [
        { value: "211% → 33%", text: "annual inflation, December 2023 to October 2026; monthly inflation about 2%" },
        { value: "Surplus", text: "federal budget in surplus in 2024, the first since 2010" },
        { value: "April 2025", text: "currency controls lifted for individuals, under a new IMF programme" },
        { value: "RIGI", text: "30 years of tax, customs and currency stability for large investments in energy, mining, infrastructure and data centres" },
      ],
      caveat: "Not all of it is done: poverty fell from 41.7% (second half of 2023) to 28.2% (second half of 2025), then rose to 32.3% in the first half of 2026, and real wages are still recovering.",
      source: "INDEC (consumer prices; poverty and indigence); Ministry of Economy (2024 fiscal result); IMF (April 2025 programme); Law 27,742 (RIGI).",
    },
    source: "Malbec Ventures presentations (August 2026), citing the Israel Innovation Authority State of High-Tech 2026, Argencon 2025 and historical export data.",
  },
  fair: {
    headline: "Strengths and headwinds, both sides",
    head: ["", "Strengths", "Headwinds"],
    rows: [
      ["Israel", "Deep capital markets and repeat founders. World leadership in cybersecurity and strong position in AI. Record exits in 2025. Funding in 2026 running about 50% ahead of 2025", "High costs and rich valuations. The number of R&D employees fell in 2025 for the first time in a decade. New-startup formation is about half its 2014 peak. Small home market. Security and political risk"],
      ["Argentina", "Deep, affordable engineering talent. Proven ability to build global companies. Low entry valuations and little competition for deals. Same working day as the US. Momentum in 2026", "A thin local venture market with few later-stage investors. A history of macroeconomic and currency volatility. Funding fell in 2025 before recovering. Fewer experienced serial founders and exits so far"],
    ] as [string, string, string][],
    source: "Israel Innovation Authority, State of High-Tech 2026; IVC-LeumiTech (September 2026); ARCAP-EY Panorama 2026.",
  },
  fit: {
    headline: "What one has, the other needs",
    israelHead: "Israel brings", argentinaHead: "Argentina brings",
    rows: [
      ["A 35-year venture playbook: how to take a company from idea to acquisition or IPO", "World-class founders and engineers at a fraction of the cost"],
      ["Deep technology in cyber, AI, agriculture, energy and health", "Large traditional industries that need it: agribusiness, energy, finance, healthcare"],
      ["Investors, acquirers and a route to US capital markets", "A natural base for selling across Latin America, on a US-friendly time zone"],
      ["Companies that need to cut burn and find new markets", "Companies that need capital, governance and a path to global scale"],
    ] as [string, string][],
    body: "Malbec Ventures invests on both sides of that exchange: Israeli startups that scale with Argentine talent and Latin American customers, and Argentine startups that grow with Israeli capital and know-how.",
  },
  bridge: { headline: "Two ecosystems. One bridge.", cta: "See the vision" },
  heads: { scoreboard: "The scoreboard", gap: "The capital gap", economy: "The economy behind the numbers", talent: "Talent", cost: "Cost and entry price", mirror: "The mirror", fair: "A fair picture", fit: "Why the two fit" },
};

/* ------------------------------------------------------------------ Annex 3 */
export const annexVision = {
  hero: {
    subhead: "The leading venture capital firm bridging Israel and Latin America.",
    body: "On 29 November 2026, El Al flew nonstop from Tel Aviv to Buenos Aires for the first time. Sixteen hours, the longest route in the airline's history. The two countries have never been closer. We are building the firm that makes the same journey for capital, technology and founders.",
    mapAlt: "Map showing flight routes linking Tel Aviv, Buenos Aires and Miami.",
    cities: [
      { key: "tlv", name: "Tel Aviv", tz: "Asia/Jerusalem" },
      { key: "eze", name: "Buenos Aires", tz: "America/Argentina/Buenos_Aires" },
      { key: "mia", name: "Miami", tz: "America/New_York" },
    ],
    legs: [
      { from: "Tel Aviv", to: "Buenos Aires", km: "about 12,250 km", label: "Technology and the venture playbook" },
      { from: "Buenos Aires", to: "Miami", km: "about 7,120 km", label: "Talent and companies, heading for the US market" },
      { from: "Miami", to: "Tel Aviv", km: "about 10,610 km", label: "Capital and customers" },
    ],
    localTime: "local time",
    source: "El Al's first nonstop Tel Aviv to Buenos Aires flight departed 29 November 2026 and landed at Ezeiza on 30 November after about 16 hours (Times of Israel; VINnews, 30 November 2026). Great-circle distances calculated from airport coordinates. No affiliation with El Al.",
  },
  manifesto: {
    headline: "We export a playbook.",
    paragraphs: [
      "Israel once exported oranges. Then it learned to export knowledge, and a country with no natural resources became one of the world's great technology economies. What made the difference was venture capital.",
      "Argentina took a French grape that struggled at home and turned it into a global icon. Malbec is the proof that Argentina can take knowledge from elsewhere and make it world-class.",
      "We named the firm after that grape. Our work is to carry Israel's venture playbook to Argentina's talent, and through Buenos Aires, our entry point, to all of Latin America; then to carry the companies they build together to the world.",
    ],
    last: "The next Malbec will not grow on vines.",
  },
  cities: {
    headline: "Each city does what it does best",
    items: [
      { key: "tlv", city: "Tel Aviv", role: "The playbook", text: "Thirty-five years of turning startups into global companies. Deep technology, experienced investors and the habit of thinking globally from the first day." },
      { key: "eze", city: "Buenos Aires", role: "The talent", text: "World-class engineers and founders, a culture of resourcefulness, and the gateway to Latin America's largest industries." },
      { key: "mia", city: "Miami", role: "The gateway", text: "Where Latin America meets US capital and US customers. Our base for investor relations across the Americas." },
    ],
  },
  offices: {
    headline: "One firm, three addresses",
    body: "Wherever a founder or an investor meets us, the experience is the same: a small senior team, a direct conversation and a network that reaches across both regions.",
    illustrative: "Illustrative",
    views: { tlv: "The Mediterranean and the Tel Aviv skyline", eze: "A tree-lined street with jacarandas in bloom", mia: "Biscayne Bay and the Brickell towers" },
  },
  founders: {
    headline: "Founders from every region, doing business together",
    body: [
      "The real product of a venture firm is the room it puts people in. An Israeli agritech founder meets an Argentine cattle producer. A Buenos Aires engineering team builds for a Tel Aviv energy startup. A Miami family office backs both.",
      "Every company in our portfolio already lives on that bridge: Israeli technology solving Latin American problems, Argentine talent scaling Israeli companies, and Argentine founders building for the world.",
    ],
    seats: { il: "From Israel", ar: "From Argentina", us: "From the United States" },
    links: [
      "Israeli technology, Latin American customers",
      "Argentine engineering, Israeli companies",
      "US capital, both sides",
    ],
    portfolio: "On the bridge today",
  },
  building: {
    headline: "The firm we are building",
    intro: "We want Malbec Ventures to be the first call for three kinds of people.",
    items: [
      { who: "For founders", text: "the investor who can open Tel Aviv, Buenos Aires and the US market at the same time." },
      { who: "For investors", text: "a single, professionally managed way into two of the world's most talented and least connected technology ecosystems." },
      { who: "For both countries", text: "a working bridge that turns talent into companies, companies into exports, and exports into high-skill jobs." },
    ],
  },
  closing: { headline: "Where Israel and Latin America innovate together.", body: "Join us on the route.", cta: "Talk to us", subject: "Malbec Ventures — joining the route" },
  imagesNote: "Images on this page are illustrations.",
};

export const annexNav = { label: "Annexes", items: [
  { href: "/lp/annex/venture-capital", label: "VC as an asset class" },
  { href: "/lp/annex/israel-argentina", label: "Israel and Argentina" },
  { href: "/lp/annex/vision", label: "The vision" },
] };

/**
 * LP-ONLY CONTENT. Import only from src/app/lp.
 * TBC marks figures awaiting confirmation from Hagai (see docs/open-items.md).
 */
import { peopleIn } from "@/content/team";

export const TBC = "To be confirmed";

export const lpNav = [
  { href: "/lp", label: "Welcome" },
  { href: "/lp/overview", label: "Overview" },
  { href: "/lp/team", label: "Team" },
  { href: "/lp/opportunity", label: "Opportunity" },
  { href: "/lp/thesis", label: "Thesis" },
  { href: "/lp/strategy", label: "Strategy" },
  { href: "/lp/portfolio", label: "Portfolio & pipeline" },
  { href: "/lp/track-record", label: "Track record" },
  { href: "/lp/for-lps", label: "For LPs" },
  { href: "/lp/path", label: "The path" },
  { href: "/lp/terms", label: "Terms" },
  { href: "/lp/data-room", label: "Data room" },
  { href: "/lp/updates", label: "Updates" },
  { href: "/lp/next-steps", label: "FAQ & next steps" },
  { href: "/lp/important-information", label: "Important information" },
] as const;

export const snapshot = [
  { label: "Strategy", value: "Early-stage, cross-border", note: "Israel 75% · Latin America 25%" },
  { label: "Stage", value: "Pre-seed to Series A", note: "Data-driven B2B" },
  { label: "First ticket", value: "$50K–$150K · $100K–$350K", note: "POC · Malbec 1 (follow-on up to $1M)" },
  { label: "Portfolio", value: "10–15 · 20–25 companies", note: "POC · Malbec 1" },
];

/**
 * The path. Fund sizes set by Hagai (Dec 2026); POC and Malbec 1 construction confirmed by Hagai on
 * 6 Dec 2026 (see `termsTable`). Malbec 2 figures are still a proposal (see docs/open-items.md).
 */
export const vehicles: {
  key: string; name: string; subtitle?: string; size: string; status: string; open: boolean;
  summary: string; proves: string; structure?: string; cheque?: string; followOn?: string; companies?: string;
}[] = [
  {
    key: "poc",
    name: "Malbec POC",
    subtitle: "Proof of concept",
    size: "$2M",
    status: "Open",
    open: true,
    summary: "The proof of concept. A concentrated first portfolio that shows the cross-border thesis working with real companies and real co-investors.",
    proves: "Proprietary deal flow in both countries, the ability to lead and co-invest, and early mark-ups.",
    structure: "A trust, with IBI Capital as trustee holding the investments on behalf of the investors",
    cheque: "$50K–$150K",
    followOn: "No follow-on reserve; depends on available funds",
    companies: "10–15 companies",
  },
  {
    key: "malbec-1",
    name: "Malbec 1",
    size: "$10M",
    status: "Open",
    open: true,
    summary: "The first institutional fund: 20–25 companies from pre-seed to Series A, with about a third of the investable capital reserved to follow the winners.",
    proves: "The model at fund scale, with a full reserve strategy and institutional reporting.",
    structure: "A limited partnership, with an Israeli general partner and management company",
    cheque: "$100K–$350K",
    followOn: "Up to $1M per company, no more than 10% of the fund in any one company",
    companies: "20–25 companies",
  },
  {
    key: "malbec-2",
    name: "Malbec 2",
    size: "$25M",
    status: "Next",
    open: false,
    summary: "The successor fund: larger first tickets and deeper reserves to lead follow-on rounds in the best of the portfolio.",
    proves: "Malbec as the standing bridge between Israel and Latin America.",
    cheque: "Up to $500K",
    followOn: "Up to $2.5M per company (max 10% of the fund)",
    companies: "20–25 companies",
  },
  {
    key: "malbec-3",
    name: "Malbec 3",
    size: "$50M",
    status: "Future",
    open: false,
    summary: "The flagship fund at institutional scale, extending the corridor across Latin America.",
    proves: "A repeatable cross-border franchise, ready for institutional limited partners.",
  },
];

/**
 * Terms page: one row per criterion, Malbec POC and Malbec 1 side by side.
 * Values confirmed by Hagai, 6 Dec 2026. Keep the Spanish table (fund.es.ts) row for row.
 */
export const termsTable: { label: string; poc: string; m1: string; pocNote?: string; m1Note?: string }[] = [
  { label: "Size", poc: "$2M", m1: "$10M target" },
  { label: "Structure", poc: "Trust; IBI Capital as trustee", m1: "Limited partnership; Israeli GP and management company" },
  { label: "Status", poc: "Open now", m1: "First closing in 2027" },
  { label: "Stage", poc: "Pre-seed to Series A", m1: "Pre-seed to Series A" },
  { label: "Portfolio", poc: "10–15 companies", m1: "20–25 companies" },
  { label: "First ticket", poc: "$50K–$150K per company", m1: "$100K–$350K per company" },
  { label: "Follow-on", poc: "No follow-on reserve", pocNote: "Depends on available funds", m1: "Up to $1M per company", m1Note: "At most 10% of the fund in one company" },
  { label: "Reserves", poc: "None", m1: "About 35% of investable capital" },
  { label: "Fees", poc: "Up to a one-time 12.5% + VAT", pocNote: "Covers legal structuring, diligence, transactions, trustee and management expenses", m1: "2% a year" },
  { label: "Carried interest", poc: "20%, after an 8% a year preferred return", m1: "20%, after an 8% a year preferred return" },
  { label: "GP commitment", poc: "1% or more", m1: "1% or more" },
  { label: "Minimum commitment", poc: "$50K", m1: "$200K" },
  { label: "Payment", poc: "In full on subscription", m1: "Called as needed" },
  { label: "Term", poc: "Until the roll-over into Malbec 1", m1: "6 years, plus two one-year extensions" },
  { label: "Investment period", poc: "1 year", m1: "2 years" },
  { label: "Roll-over", poc: "Rolls into Malbec 1 at no additional cost to investors", m1: "Receives the POC portfolio" },
];

/** Terms page, under the two vehicles. */
export const termsNotes = {
  founding: "Preferred terms are available to founding investors in the first $2M. Ask us.",
  documents: "A summary only. The full terms are set out in the fund documents, which prevail.",
};

export const structure = [
  { name: "Limited partners", note: "Global and Israeli investors" },
  { name: "Malbec Ventures LP", note: "The fund (Cayman)" },
  { name: "Malbec Ventures GP", note: "General partner (Israel)" },
  { name: "Malbec Ventures Management Ltd", note: "Management company (Israel)" },
  { name: "Trustee", note: "IBI Capital, holding warehoused investments" },
];

export const whyNow = [
  { title: "Argentina is opening", body: "Monthly inflation down from 25.5% to about 2.9%. Fiscal balance from a 4.6% deficit to a 0.2% surplus, the first since 2010. Country risk compressed by 77%." },
  { title: "Israel is rebuilding", body: "Seed valuations are attractive after the war, while exits keep coming: about $74B of M&A in 2025." },
  { title: "Exits are real on both sides", body: "Argentina recorded 99 deals worth $8B in 2025, a seven-year high. Auth0 sold to Okta for $6.5B; Technisys to SoFi for about $1B; Ualá is valued at $3.2B." },
  { title: "Little competing capital", body: "About 800 funds and investment entities operate in Israel; Argentina has about 30 active venture funds. In Israel you outbid hundreds of funds for a seed allocation. In Argentina it is different." },
];

/** Paired comparisons; `scale` is each side's share of the larger value, for bar length. */
export const comparisons = [
  { metric: "Venture capital invested, 2025", israel: { text: "$15.6B", scale: 1 }, argentina: { text: "~$450M", scale: 0.029 } },
  { metric: "Invested per capita, 2025", israel: { text: "~$1,540", scale: 1 }, argentina: { text: "~$10", scale: 0.0065 } },
  { metric: "Unicorns per million residents", israel: { text: "13.76", scale: 1 }, argentina: { text: "0.28", scale: 0.02 } },
  { metric: "Average seed round", israel: { text: "~$8M", scale: 1 }, argentina: { text: "~$3M", scale: 0.375 } },
  { metric: "M&A value, 2025", israel: { text: "~$74B", scale: 1 }, argentina: { text: "~$8B", scale: 0.11 } },
  { metric: "Funds and active investment entities", israel: { text: "~800", scale: 1 }, argentina: { text: "~30", scale: 0.0375 } },
];

export const edge = [
  { title: "Proprietary deal flow in two countries", body: "Government innovation agencies, universities, local funds, angel networks and service providers in Tel Aviv and Buenos Aires, plus IDF alumni networks (Navy, Air Force, 8200, 81, Talpiot)." },
  { title: "The Israeli playbook", body: "Thirty-five years of collective experience taking startups from a garage to M&A and IPO, applied from the first cheque." },
  { title: "Capital efficiency", body: "Argentine engineering at 50–55% below US cost extends runway and reduces dilution, so each dollar buys more company." },
  { title: "Entry before the crowd", body: "We invest early, at valuations set before these companies appear on the radar of larger funds." },
];

export const process = [
  "Sourcing and screening",
  "First meeting with founders",
  "Review by the advisory board",
  "Business and technology due diligence",
  "Weighing strengths and weaknesses",
  "Investment committee decision",
];

/** Strategy page. `rows`: one line per vehicle, so the cards line up. */
export const construction: { label: string; value?: string; note?: string; rows?: (readonly [string, string])[] }[] = [
  { label: "Companies per fund", rows: [["Malbec POC", "10–15"], ["Malbec 1", "20–25"]] },
  { label: "Geographic split", value: "75% Israel · 25% Latin America", note: "Israel: higher valuations and tax incentives. Latin America: scarce local capital, so our cheque matters more" },
  { label: "First ticket", rows: [["Malbec POC", "$50K–$150K"], ["Malbec 1", "$100K–$350K"]] },
  { label: "Follow-on", rows: [["Malbec POC", "No reserve"], ["Malbec 1", "Up to $1M per company"]], note: "At most 10% of the fund in one company" },
  { label: "Reserves", rows: [["Malbec POC", "None"], ["Malbec 1", "About 35% of investable capital"]] },
  { label: "Approach", value: "Co-invest with reputable funds; lead when it matters" },
];

/** `possibleBridge`: a company outside the corridor today that Malbec is helping into Latin America (LP site only). */
export const lpPortfolio: {
  name: string; country: string; sector: string; round: string; coInvestors: string; role: string; note: string; possibleBridge?: string;
}[] = [
  { name: "REplace", country: "Israel", sector: "Energy & Climate", round: "$2.1M raised", coInvestors: "Gravity Climate, Techstars", role: "Investor", note: "AI-powered GIS for siting renewable energy and data centers. Israeli company with an Argentine engineering team." },
  { name: "Nandi", country: "Israel", sector: "Agri-Tech", round: "$1.5M raised", coInvestors: TBC, role: "Investor", note: "Herd-management SaaS. Israeli technology aimed squarely at Argentina's cattle industry." },
  { name: "Dtect Vision", country: "Israel", sector: "Cybersecurity", round: "$300K bridge · $5.4M raised in total", coInvestors: TBC, role: "Led the bridge round", note: "Patented deepfake detection for financial institutions. Selected for Google's AI First Accelerator." },
  { name: "Motivia", country: "Argentina", sector: "Digital Health", round: "$1.2M seed", coInvestors: "Alaya Capital, Sancor Seguros Ventures", role: "Investor", note: "Chronic-care management app; clinical trials showed 87% fewer hospital readmissions." },
  { name: "WATCHIT", country: "Israel", sector: "Marine-tech · Physical AI", round: "$6M raised", coInvestors: TBC, role: "Investor", note: "Collision prevention for boats, with Ferretti Group and Azimut as customers.", possibleBridge: "Sells in Europe and the United States today. Malbec is helping it expand into Latin America: introductions to boat builders, marinas, fleets and distributors across the region." },
  { name: "BloomX", country: "Israel", sector: "Agri-Tech", round: "$13M Series A · $20M raised in total", coInvestors: "Elah Fund (lead)", role: "Investor", note: "Robotic pollination; expanding in Latin America and entering the US." },
  { name: "ZULA Cybersecurity", country: "Argentina", sector: "Cybersecurity", round: "$300K raised", coInvestors: TBC, role: "Investor", note: "Human-risk reduction through attack simulation and awareness training." },
];

/** Next investments, from the Malbec Manager app (status "pipeline"), 4 Dec 2026. */
export const nextInvestments: { name: string; sector: string; stage: string; entry: string }[] = [
  { name: "Propin", sector: "Geo-tech", stage: "Pre-seed", entry: "$6M" },
  { name: "BiggerPicture.AI", sector: "SaaS", stage: "Seed", entry: "$4M" },
  { name: "Sigma", sector: "Fintech", stage: "Pre-seed", entry: "$10M" },
  { name: "AgriPass", sector: "", stage: "", entry: "$18M" },
];

export const pipeline = [
  "Satellites on Fire", "Biomakers", "Propello",
  "Teamcubation", "Cydome Security", "ProScout",
];

/**
 * Fund records, from the Malbec Manager app (Base44), as of 4 December 2026.
 * cheque = Malbec's investment; entry = company valuation at investment; current = latest valuation (mark).
 * Marks are unaudited and gross of fees. Update here when the records change.
 */
export const recordsAsOf = "4 December 2026";
export const holdings = [
  { name: "REplace", invested: "2025-03-31", date: "Mar 2025", sector: "Energy-tech", stage: "Seed", cheque: 23_560, entry: 5_900_000, current: 15_000_000 },
  { name: "Dtect Vision", invested: "2026-01-31", date: "Jan 2026", sector: "Cyber", stage: "Seed bridge", cheque: 145_000, entry: 12_000_000, current: 15_000_000 },
  { name: "Nandi", invested: "2026-03-31", date: "Mar 2026", sector: "Agri-tech", stage: "Seed", cheque: 50_000, entry: 6_300_000, current: 10_000_000 },
  { name: "Motivia", invested: "2026-04-30", date: "Apr 2026", sector: "Digital health", stage: "Pre-seed", cheque: 50_000, entry: 6_000_000, current: 15_000_000 },
  { name: "WATCHIT", invested: "2026-05-15", date: "May 2026", sector: "Marine-tech", stage: "Seed", cheque: 100_000, entry: 10_000_000, current: 18_000_000 },
  { name: "ZULA Cybersecurity", invested: "2026-10-08", date: "Oct 2026", sector: "Cyber", stage: "Pre-seed", cheque: 50_000, entry: 4_000_000, current: 4_000_000 },
  { name: "BloomX", invested: "2026-10-08", date: "Oct 2026", sector: "Agri-tech", stage: "Series A", cheque: 40_000, entry: 17_500_000, current: 17_500_000 },
];

const invested = holdings.reduce((a, h) => a + h.cheque, 0);
const fairValue = holdings.reduce((a, h) => a + (h.cheque * h.current) / h.entry, 0);
/** Capital paid in by the POC's investors, from the fund records (Malbec Manager), 4 Dec 2026. */
export const paidIn = 471_600;
const RECORDS_DATE = "2026-12-04";

/** Gross IRR: each cheque out on its date, today's fair value back on the records date (annualised). */
function grossIrr() {
  const t0 = new Date(holdings[0].invested).getTime();
  const years = (iso: string) => (new Date(iso).getTime() - t0) / (365 * 86_400_000);
  const flows = [...holdings.map((h) => ({ y: years(h.invested), v: -h.cheque })), { y: years(RECORDS_DATE), v: fairValue }];
  const npv = (r: number) => flows.reduce((a, f) => a + f.v / (1 + r) ** f.y, 0);
  let lo = -0.99, hi = 50;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (npv(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
/** Capital-weighted average holding period, in months, for the IRR caveat. */
const avgMonths = holdings.reduce((a, h) => a + h.cheque * (new Date(RECORDS_DATE).getTime() - new Date(h.invested).getTime()), 0) / invested / (30.44 * 86_400_000);
export const money = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M` : `$${Math.round(n / 1000)}K`;
export const portfolioTotals = {
  invested, fairValue, moic: fairValue / invested, tvpi: fairValue / paidIn, irr: grossIrr(), avgMonths: Math.round(avgMonths),
  upRounds: holdings.filter((h) => h.current > h.entry).length,
  atEntry: holdings.filter((h) => h.current === h.entry).length,
};

export const trackRecord = [
  { value: "7", label: "portfolio companies" },
  { value: "250+", label: "startups evaluated" },
  { value: "11", label: "co-investing funds" },
  { value: money(invested), label: "capital deployed to date" },
];

/** Derived from the roster in content/team.ts (the `record` line on each partner). */
export const partnerRecords = peopleIn("partners")
  .filter((p) => p.record)
  .map((p) => ({ name: p.name, record: p.record as string }));

export const lpValue = [
  "Access to cross-border deal flow in two underserved, high-potential markets",
  "Diversified exposure across geographies, sectors and currencies",
  "Co-investment opportunities alongside seasoned operators and angels",
  "Active portfolio management with hands-on support",
  "Transparent reporting and direct access to the partners",
  "Potential for high returns, from entering great companies before their valuations rise",
  "Impact: being part of building a bridge between two ecosystems",
];

export const investorBase = {
  intro: "Malbec is backed by industry veterans, private investors and family offices who share the conviction that exceptional talent on both sides of the ocean belongs together.",
  stats: [
    { value: "23", label: "investors" },
    { value: "6", label: "countries" },
    { value: "~$1.1M", label: "committed, including soft commitments" },
  ],
  countries: ["Israel", "United States", "Argentina", "Panama", "United Kingdom", "Portugal"],
  /** Flag for each country above, same order (components/lp/flag.tsx). */
  flags: ["il", "us", "ar", "pa", "gb", "pt"],
  note: "From fund records, 4 December 2026.",
};

export const faq = [
  { q: "What exactly can I commit to today?", a: "Two vehicles are open: the $2M Malbec POC and the $10M Malbec 1 fund. Malbec 2 ($25M) and Malbec 3 ($50M) follow. You can indicate interest in either or both open vehicles below; an indication is not binding." },
  { q: "How is the POC held, and what happens to it?", a: "The POC is a trust. IBI Capital, as trustee, holds the investments on behalf of the investors. The one-time fee of up to 12.5% + VAT covers legal structuring, diligence, transactions, trustee and management expenses. The POC rolls into Malbec 1 at no additional cost to its investors." },
  { q: "Why invest with a first-time, emerging manager?", a: "An emerging manager is small enough to write early tickets that matter, to own a meaningful stake at entry, and to give every limited partner direct access to the partners. The usual concern is the lack of a fund-level track record. Ours is addressed head-on: the POC already holds seven companies, five of them marked up and none written off; the partners bring thirty-five years of collective experience in venture deals; investments sit with an independent trustee, IBI Capital; we invest alongside established funds such as Techstars, Gravity Climate, Alaya Capital and Elah Fund; and you see everything we see on this site. Like any early-stage fund, it remains a high-risk investment." },
  { q: "How do you split capital between the two regions?", a: "Around 75% in Israeli companies, where valuations are higher and tax incentives apply, and 25% in Latin American startups. There, capital from a foreign, Israeli venture fund moves the needle, because local venture capital is scarce. Many companies sit on both sides: Israeli companies with Latin American teams or markets, and the reverse." },
  { q: "Isn't Argentina too risky a country to invest in?", a: "The country risk is real: a history of defaults, inflation and currency controls. We manage it in four ways. About 75% of the capital goes to Israeli companies and 25% to Latin America; portfolio companies are registered in Delaware or Israel, not in Argentina; we invest in US dollars; and we back companies that sell to global customers, often in dollars. Our cheques are early and small, so no single company or country decides the fund's result." },
  { q: "What about the peso and currency controls?", a: "We invest in dollars into Delaware or Israeli companies, so the fund does not hold pesos. Argentina lifted currency controls for individuals in April 2025, but rules can change, which is one more reason we favour companies with export revenue. Argentina's software industry already sells about half of its exports to the United States." },
  { q: "What if the reforms are reversed?", a: "Political risk cannot be ruled out; the next presidential election is in 2027. Our case does not rest on one government. The talent and the cost advantage have lasted through many cycles, and MercadoLibre, Globant and Auth0 were all built by Argentine founders through crises. The reforms (inflation down from 211% to about 33%, a budget surplus, open markets) make the timing better; they are not the thesis." },
  { q: "How is the investment protected?", a: "Each investment is made under Delaware or Israeli law, with standard venture investor rights, usually alongside reputable co-investors. For the POC, IBI Capital holds the investments as trustee on behalf of the investors. Venture capital remains high risk, and an investor can lose all of the money invested (see Important information)." },
  { q: "Do you lead rounds?", a: "We co-invest with reputable funds and lead when our involvement makes the difference, as we did with Dtect Vision's bridge round." },
  { q: "What reporting will I receive?", a: "Regular written updates on this site, and direct access to the partners. The reporting calendar will be set out in the fund documents." },
  { q: "Can I co-invest directly in portfolio companies?", a: "Yes. Co-investment alongside the fund is offered to limited partners when allocation allows." },
];

export const interestRanges = ["Up to $100K", "$100K – $250K", "$250K – $500K", "$500K – $1M", "Above $1M", "Not sure yet"];

export const termsVersion = "2026-12-draft";
export const confidentialityTerms = [
  "The materials on this site are confidential and are shared with you personally. Please do not forward, copy or publish them, or share your access with anyone else.",
  "Nothing here is an offer to sell or a solicitation to buy any security. Any offer will be made only through the fund's formal offering documents, which prevail over anything on this site.",
  "The materials include forward-looking statements and targets. They are not guarantees. Investing in early-stage companies involves a high degree of risk, including the loss of your entire investment.",
  "Your activity on this site is recorded, including the sections and documents you view and the time spent on them. We use it to follow up with you and to improve these materials.",
];
export const investorStatuses = [
  "Accredited investor (United States, Regulation D)",
  "Qualified investor under the Israeli Securities Law",
  "Professional or qualified investor under the laws of my jurisdiction",
  "Institutional investor or family office",
  "Skip",
];


/* ------------------------------------------------------------------------------------------
 * Narrative blocks. Figures and wording come from Malbec's own presentations
 * ("VC as an Export?", ASHRA, Aug 2026; "The Argentine Tech Opportunity", Ambassador's residence, Aug 2026).
 * ---------------------------------------------------------------------------------------- */

/** Welcome page, the four numbers under the letter. */
export const welcomeStats = [
  { value: "7", label: "investments, from 250+ startups evaluated" },
  { value: "5 of 7", label: "already marked up since entry" },
  { value: "$2M · $10M", label: "Malbec POC and Malbec 1, open now" },
  { value: "75% / 25%", label: "Israel / Latin America" },
];

export const execSummary = [
  { lead: "A >100× gap.", text: "Israel invests about $1,540 per person in venture a year. Argentina invests about $10, with great talent in both." },
  { lead: "The same trade, one generation later.", text: "Venture capital turned Israel from an orange exporter into an $85B high-tech exporter. Argentina stands where Israel once stood." },
  { lead: "The entry price.", text: "Seed rounds price at about $3M in Argentina against about $8M in Israel, with almost no competing term sheets." },
  { lead: "Institutional capital is already moving.", text: "RIGI, Stargate Argentina, a seven-year high in exits, and Israel's first export-credit line to Argentina in twenty years." },
  { lead: "Seven companies, one bridge.", text: "250+ startups evaluated, seven investments made, alongside funds such as Techstars, Gravity Climate and Alaya Capital. Five are already marked up." },
];

export const glance = [
  { value: "$2M", label: "Malbec POC", note: "Open" },
  { value: "$10M", label: "Malbec 1", note: "Target · open · then Malbec 2 ($25M) and 3 ($50M)" },
  { value: "Pre-seed → A", label: "Stage", note: "Data-driven B2B" },
  { value: "10–25", label: "Companies per fund", note: "POC 10–15 · Malbec 1 20–25" },
  { value: "$50K–$350K", label: "First tickets", note: "POC $50K–$150K · Malbec 1 $100K–$350K" },
  { value: "7", label: "Investments so far", note: "250+ startups evaluated" },
];

export const chain = [
  { step: "The orange", number: "75%", text: "of Israel's exports were once citrus. A proud export with a ceiling you could touch." },
  { step: "The flip", number: "58%", text: "of Israel's exports are high-tech today, $85B a year. Yozma (1993) seeded the venture industry that did it." },
  { step: "The grape", number: "1853", text: "the year Malbec arrived from France. Argentina made it the world's benchmark." },
  { step: "The mirror", number: "60 / 10", text: "Argentina today: 60% agriculture, 10% knowledge. Israel two generations ago." },
  { step: "The gap", number: ">100×", text: "per-capita difference in venture financing.", punch: "The missing piece is capital." },
];
export const chainSource = "Israel Innovation Authority, State of High-Tech 2026; OECD on Yozma; Argencon 2025; Malbec Ventures analysis.";

export const ecosystem = {
  stats: [
    { value: "11–12", label: "unicorns, the strongest per-capita record in Latin America" },
    { value: "$141B", label: "combined startup-ecosystem value, #19 in the world" },
    { value: "470+", label: "funded startups, 90% still pre-seed to Series A; ~160 founded each year" },
    { value: "7.1×", label: "ecosystem value growth over the last five years" },
  ],
  source: "Dealroom; Malbec Ventures analysis.",
  takeaway: "Ecosystem value grew 7.1× in five years while entry prices stayed attractive. Ninety percent of the funded market is early-stage: this is an early-stage investor's market by construction.",
};

export const signals = [
  { title: "Peter Thiel's bet on Buenos Aires", body: "He bought a $12M Buenos Aires residence and relocated his family (May 2026); his fund took a $76M stake in an Argentine energy company.", highlight: true },
  { title: "RIGI and Stargate Argentina", body: "A new legal framework protecting foreign investment in energy, mining and infrastructure, and OpenAI's $25B, 500MW AI data-center project in Patagonia with Sur Energy." },
  { title: "Exits at a seven-year high", body: "99 M&A deals worth $8B in 2025, led by tech. The marquee precedent: Auth0, Argentine-founded, acquired by Okta for $6.5B." },
  { title: "Israel is opening the lane", body: "ASHRA's new $150M state-backed credit-insurance line to Argentina, the first in twenty years, reopens trade and de-risks the corridor." },
];
export const signalsSource = "As presented in “The Argentine Tech Opportunity”, August 2026.";

export const gap = {
  israel: [
    { value: "$12B+", label: "invested in startups every year; $15.6B in 2025" },
    { value: "~800", label: "funds and active investment entities" },
    { value: "~$1,540", label: "of venture investment per capita (2025)" },
  ],
  argentina: [
    { value: "~$450M", label: "invested in startups in 2025 (Malbec estimate)" },
    { value: "~30", label: "active venture funds" },
    { value: "~$10", label: "of venture investment per capita (2025)" },
  ],
  line: "A >100× per-capita financing gap is the opportunity.",
  body: "World-class founders, $9.6B of knowledge exports already flowing, 11–12 unicorns, and almost no competing capital at the early stage.",
  source: "Israel Innovation Authority; Argencon; Malbec Ventures analysis.",
};

export const acquirers = [
  { company: "Auth0", buyer: "Okta", value: "$6.5B", note: "Argentine-founded identity platform, 2021" },
  { company: "Technisys", buyer: "SoFi", value: "~$1B", note: "Argentine-founded core banking, 2022" },
  { company: "MercadoLibre", buyer: "NASDAQ-listed", value: "~$98B", note: "Latin America's most valuable company" },
  { company: "Globant", buyer: "NYSE-listed", value: "IPO 2014", note: "Born in Buenos Aires; listed in 2014" },
  { company: "Vercel", buyer: "Series F, Sept 2025 (Accel, GIC)", value: "$9.3B", note: "Founded by Argentine Guillermo Rauch; the cloud platform this site runs on. Valuation at its last financing round" },
];

export const alphaLevers = [
  { n: "01", title: "Enter cheaper", number: "~$3M", text: "average seed entry in Argentina, against ~$8M in Israel and $12M+ in the United States." },
  { n: "02", title: "Build for less", number: "50–55%", text: "below US engineering cost, so milestones arrive on less capital and with less dilution." },
  { n: "03", title: "Two markets from day one", number: "2", text: "ecosystems behind every company: Israeli technology and playbook, Argentine talent and customers." },
  { n: "04", title: "Pick the few", number: "7 of 250+", text: "startups evaluated received our cheque." },
  { n: "05", title: "Exit where multiples are highest", number: "$8B", text: "of Argentine M&A in 2025, a seven-year high." },
];

/** Opportunity page, first block: the access argument. Drafted Dec 2026; to approve (docs/open-items.md). */
export const access = {
  line: "In early-stage venture, returns follow access: seeing the best founders first, and being the investor they choose. Ours runs both ways between Israel and Latin America.",
  advantages: [
    { title: "First call in two ecosystems", text: "Partners rooted in Tel Aviv and Buenos Aires, so founders on both sides meet us before they meet the market." },
    { title: "Inside Israel's founder networks", text: "IDF alumni networks (Navy, Air Force, 8200, 81, Talpiot), universities and tech-transfer offices, government innovation agencies and Israel's angel community." },
    { title: "Latin America's best, before the crowd", text: "ARCAP and local funds, INTA and CONICET research hubs, embassies and chambers. With about 30 active venture funds in Argentina against about 800 in Israel, the best founders are not yet fought over." },
    { title: "Founders choose us for the other side", text: "Israeli startups want Latin American customers and engineers; Latin American startups want the Israeli playbook and investors. We are the bridge they need, so we see the deal early and win the allocation." },
    { title: "In just before the valuation rises", text: "We invest at early traction, just before a company's valuation is expected to step up: usually following on, and leading when necessary.", highlight: true },
    { title: "A seat in the rounds that matter", text: "We co-invest with funds such as Techstars, Gravity Climate, Alaya Capital and Elah Fund, and lead when it makes the difference, as in Dtect Vision's bridge round." },
  ],
  proof: [
    { value: "250+", label: "startups evaluated" },
    { value: "7", label: "investments made" },
    { value: "11", label: "co-investing funds" },
    { value: "~800 · ~30", label: "competing funds, Israel · Argentina" },
  ],
};

/** Opportunity page: Israel's deep-tech engine, and physical AI as the theme across sectors. Drafted 6 Dec 2026; to approve. */
export const israelEngine = {
  title: "Israel: the deep-tech engine",
  intro: "Israel is one of the densest technology ecosystems in the world, and strongest in exactly the technologies physical AI runs on: computer vision, sensing, robotics, autonomy and cyber.",
  stats: [
    { value: "$15.6B", label: "invested in Israeli startups in 2025" },
    { value: "~800", label: "funds and active investment entities" },
    { value: "13.76", label: "unicorns per million residents" },
    { value: "$85B", label: "of high-tech exports a year, 58% of all exports" },
  ],
  points: [
    { title: "Trained in defence R&D", text: "Elite technology units such as 8200, 81 and Talpiot, and the defence industry, train engineers in sensing, vision, autonomy and secure systems, then send them into startups." },
    { title: "Proven in physical AI", text: "Mobileye, the Jerusalem-built driver-assistance company, was acquired by Intel for $15.3B in 2017. Israeli teams now build drones, robotics, precision agriculture and water technology." },
    { title: "Built to turn research into companies", text: "Universities and their tech-transfer offices, the Israel Innovation Authority and about 800 funds, with global corporations running R&D centres in the country." },
  ],
  source: "Israel Innovation Authority; Malbec Ventures analysis.",
};

export const physicalAiTheme = {
  title: "Our lead theme: physical AI",
  text: "One shift runs through most of what we back: AI leaving the screen and going to work in the physical economy. Israel builds the perception and autonomy; Latin America's farms, energy, mines, fleets and hospitals are where it proves itself and finds its customers.",
  rows: [
    { sector: "Agriculture & food", how: "Robots, sensors and vision in fields, orchards and herds", companies: "BloomX · Nandi" },
    { sector: "Energy & climate", how: "AI that sites, monitors and runs physical infrastructure", companies: "REplace" },
    { sector: "Mobility & marine", how: "Vision and radar that let vessels and machines see and avoid", companies: "WATCHIT" },
    { sector: "Security & trust", how: "The layer physical AI needs: protecting people and systems from machine-made deception and attack", companies: "Dtect Vision · ZULA" },
    { sector: "Health", how: "Connected care that follows patients beyond the hospital walls", companies: "Motivia" },
  ],
  head: ["Sector", "Where physical AI shows up", "Our companies"],
};

export const contrast = {
  others: "Two distant markets, a currency with a past, and nobody to call on the ground.",
  we: "One corridor: the same trade Israeli investors already watched work, one generation later, at the entry price.",
};

export const whyThroughMalbec = [
  { title: "Access", text: "First call for the best founders in Israel and Latin America. The bridge is our core thesis, not a side pocket." },
  { title: "Selection", text: "250+ startups evaluated, seven chosen." },
  { title: "Geography", text: "An Israeli VC with boots on the ground in both regions." },
  { title: "Management", text: "Sourced, diligenced, and managed through follow-on." },
];

export const vehiclePillars = [
  { title: "Cross-border, early-stage VC", text: "We invest in founders from Israel and Latin America, with a focus on Argentina, from pre-seed to Series A." },
  { title: "Israeli playbook, Argentine execution, global markets", text: "Thirty-five years of taking startups from garage to M&A and IPO, applied to Argentina's world-class, cost-efficient talent." },
  { title: "B2B software with unique data", text: "Products for the traditional industries both countries know deeply: agriculture, energy and climate, cyber, fintech, digital health." },
  { title: "On the ground in both ecosystems", text: "Proprietary deal flow from Tel Aviv and Buenos Aires: deals most funds never see." },
];

/** Strategy page: our value to Israeli startups, and the cross-border communities. Drafted Dec 2026; to approve. */
export const israeliValue = {
  title: "What we bring to Israeli startups",
  note: "Most investors offer Israeli founders capital. We add a second home market.",
  items: [
    { title: "A second home market", text: "Introductions to customers, design partners and distributors across Latin America, starting with Argentina's agriculture, energy, mining and financial sectors." },
    { title: "Engineering at 50–55% below US cost", text: "Argentine engineering teams that extend runway and reduce dilution, as REplace does with its engineering team in Argentina." },
    { title: "Go-to-market on the ground", text: "Partners who speak the language, know local regulation and business culture, and open doors in person." },
    { title: "Latin American capital and buyers", text: "Regional co-investors for the next round, and a path to the strategic acquirers already buying in the region." },
    { title: "A corridor with government backing", text: "Embassy and chamber networks, and ASHRA's new state-backed credit-insurance line to Argentina, the first in twenty years." },
  ],
};

export const communities = {
  title: "Cross-border communities of founders and investors",
  note: "A fund is also a network. Ours is built to connect the two sides, not to sit in one.",
  items: [
    { title: "The Malbec founders' community", text: "Portfolio founders from Tel Aviv and Buenos Aires sharing customers, hires, suppliers and lessons, across the corridor." },
    { title: "The Malbec investors' community", text: "Limited partners in six countries who co-invest alongside the fund, open doors for the portfolio and meet the founders directly." },
    { title: "Corridor events and delegations", text: "Briefings such as \u201cVC as an Export?\u201d at ASHRA and \u201cThe Argentine Tech Opportunity\u201d at the Ambassador's residence, and trade delegations to Argentina." },
  ],
};

/** Strategy page, under "Where we invest". Drafted Dec 2026; company descriptions to approve. */
export const physicalAi = {
  title: "Physical AI: where our two countries meet",
  text: "AI is moving off the screen and into the physical world: machines, vessels, robots and sensors that perceive and act. It needs what Israel has, deep-tech engineering and defence-grade vision and sensing, and what Latin America has, a real economy of farms, fleets, energy and mines that produces the data these systems learn from and the customers who need them.",
  companies: [
    { name: "WATCHIT", text: "AI vision that prevents collisions at sea, with Ferretti Group and Azimut as customers." },
    { name: "BloomX", text: "Robotic pollination for orchards and fields, expanding across Latin America and into the US." },
    { name: "REplace", text: "AI that sites renewable-energy and data-center projects in the physical world." },
    { name: "Nandi", text: "Herd management for Argentina's cattle industry, built on data from the field." },
  ],
  pipeline: "In the pipeline: Satellites on Fire, wildfire detection from space.",
};

export const sourcingNetwork = [
  "Government innovation agencies", "Universities & tech-transfer", "IDF alumni: Navy, 8200, 81, Talpiot", "ARCAP & local funds",
  "Angel networks", "Our LP network", "INTA & CONICET hubs", "Embassies & chambers", "Portfolio founders",
];

export const processTimeline = [
  { title: "Sourcing", text: "Both ecosystems, through the network above." },
  { title: "First meeting", text: "In person where we can. A fast, honest first read." },
  { title: "Advisory review", text: "Sector experts weigh in before we go deep." },
  { title: "Due diligence", text: "Business and technology, plus our founder questionnaire." },
  { title: "Weighing", text: "Strengths and weaknesses, written down." },
  { title: "Decision", text: "Investment committee. A clear answer, with reasons." },
];

export const deployment = {
  note: "Illustrative layout. The plan for Malbec 1 (initial vs follow-on by year, reserve ratio) is to be confirmed.",
  years: [
    { year: "Year 1", initial: null, followOn: null },
    { year: "Year 2", initial: null, followOn: null },
    { year: "Year 3", initial: null, followOn: null },
    { year: "Year 4", initial: null, followOn: null },
    { year: "Year 5", initial: null, followOn: null },
  ] as { year: string; initial: number | null; followOn: number | null }[],
};

export const afterTheCheque = [
  "Financing strategy and round structuring",
  "The road to product-market fit",
  "Go-to-market in the other hemisphere",
  "Customer and design-partner introductions",
  "Hiring engineers in Argentina",
  "Co-investor and follow-on introductions",
  "Legal and deal structuring, in-house",
  "A founder network across both countries",
];

export const featuredCases = [
  { name: "REplace", tag: "Israeli company, Argentine engineering", story: "AI-powered GIS for siting renewable-energy and data-center projects. Built in part by an Argentine team; backed alongside Gravity Climate and Techstars.", facts: [["Entry", "$5.9M valuation, Mar 2025"], ["Malbec's cheque", "$24K"], ["Since entry", "Marked at $15M (2.5x)"]] },
  { name: "Dtect Vision", tag: "We led", story: "Patented deepfake detection for financial institutions, selected for Google's AI First Accelerator. Malbec led the bridge round that funded its first commercial agreements.", facts: [["Entry", "$12M valuation, Jan 2026 bridge, led by Malbec"], ["Malbec's cheque", "$145K"], ["Since entry", "Marked at $15M (1.25x)"]] },
  { name: "Motivia", tag: "Argentine founders", story: "Chronic-care management with an 87% reduction in hospital readmissions in clinical trials. Seed led by Alaya Capital and Sancor Seguros Ventures.", facts: [["Entry", "$6M valuation, Apr 2026 ($1.2M seed)"], ["Malbec's cheque", "$50K"], ["Since entry", "Marked at $15M (2.5x)"]] },
] as { name: string; tag: string; story: string; facts: [string, string][] }[];

export const scoreboard = [
  { value: "7", label: "investments", note: "from 250+ startups evaluated" },
  { value: money(invested), label: "capital deployed" },
  { value: money(fairValue), label: "fair value of holdings", note: `as of ${recordsAsOf}` },
  { value: `${(fairValue / invested).toFixed(2)}x`, label: "gross MOIC", note: "fair value ÷ capital invested in companies" },
  { value: `${(fairValue / paidIn).toFixed(2)}x`, label: "TVPI", note: "fair value ÷ capital paid in by investors; preliminary" },
  { value: `${portfolioTotals.upRounds} of 7`, label: "marked up since entry", note: `the other ${portfolioTotals.atEntry} invested in Oct 2026, held at cost` },
  { value: "0", label: "write-offs" },
];

/** Shown under the track record. Drafted 6 Dec 2026; to approve. */
export const performanceNotes = {
  title: "About these figures",
  items: [
    { lead: "Marks, not sales.", text: "Latest valuations are those recorded for each company in the fund's records, generally the price of its most recent financing round. Companies without a new round since our investment are held at cost. These are not independent appraisals." },
    { lead: "Unrealised.", text: "No investment has been sold and no proceeds have been distributed (DPI 0.00x). Values may never be realised, and any company can lose all of its value." },
    { lead: "Unaudited and gross.", text: "The figures have not been audited or reviewed by an independent party, and are before management fees, carried interest, taxes and expenses, all of which reduce what investors receive." },
    { lead: "TVPI is preliminary.", text: `Fair value of holdings divided by the ${money(paidIn)} paid in by investors, excluding any cash held and fees accrued. The trust's accounts prevail.` },
    { lead: "IRR.", text: `Gross IRR since inception is ${(grossIrr() * 100).toFixed(1)}%. We do not present it as a headline: most capital has been invested for less than a year (about ${Math.round(avgMonths)} months on average), and annualised returns over so short a period are not meaningful and can change sharply with a single new round.` },
    { lead: "Small and early.", text: "Seven companies is a small, concentrated portfolio. Past performance is not a guide to future results." },
  ],
};


export const quotes = {
  lp: { text: TBC, who: "An existing limited partner", pending: true },
  founder: { text: TBC, who: "A portfolio founder", pending: true },
};

export const founderStory = [
  "In November 2025 I joined an economic delegation to Argentina and Paraguay, and came home with a question: Israel knows how to export technology. Can it export the thing that made the technology possible?",
  "For thirty-five years Israeli investors have watched, or funded, their country's transformation. I spent a good part of that time inside the deals: dozens of venture transactions, from pre-seed to M&A. Argentina has the talent Israel had. What it lacks is the financing industry Israel learned how to build.",
  "Malbec Ventures is that export. Imported knowledge, local execution, global ambition. Like the grape.",
];

export const importantInformation = [
  { heading: "Not an offer", body: ["The materials on this site are provided for information and discussion only. They do not constitute an offer to sell, or a solicitation of an offer to buy, any security or any interest in any fund or vehicle managed or advised by Malbec Ventures. Any offer will be made only by means of the definitive fund documents, and only to persons to whom it may lawfully be made."] },
  { heading: "Fund documents prevail", body: ["The terms and structure described here are a summary, are subject to change, and are qualified in their entirety by the limited partnership agreement and subscription documents of the relevant vehicle. Only those documents bind the investors and the general partner."] },
  { heading: "Israeli Securities Law", body: ["Any proposal to invest may be made in reliance on an exemption under the Israeli Securities Law, 5728-1968. The investment has not been approved by the Israel Securities Authority or any other governmental authority, and is not regulated under the Joint Investment Trust Law, 5754-1994."] },
  { heading: "Other jurisdictions", body: ["These materials are not directed at any person in any jurisdiction where, by reason of that person's nationality, residence or otherwise, their publication or availability is prohibited. Interests have not been registered under the US Securities Act of 1933 or the securities laws of any other jurisdiction."] },
  { heading: "Risk", body: ["Investing in early-stage companies is high-risk and illiquid, and may result in the loss of the entire amount invested. You should invest only if you are a sophisticated or accredited investor able to bear that loss.", "Past performance is not a guide to future performance. Valuations of unrealised investments are estimates and may not be achieved."] },
  { heading: "Forward-looking statements and third-party data", body: ["These materials contain targets, projections and other forward-looking statements based on assumptions that may prove wrong; actual results may differ materially.", "Market data come from third-party sources believed to be reliable, but no representation is made as to their accuracy or completeness."] },
  { heading: "No advice", body: ["Nothing here is legal, tax, accounting or investment advice. Please consult your own advisers before making any investment decision."] },
  { heading: "Confidentiality", body: ["These materials are strictly confidential and were made available to you personally. By using this site you agree not to copy, forward or disclose them without the prior written consent of Malbec Ventures. Your activity on this site is recorded, including the sections and documents you view and the time spent on them."] },
];

# Open items (awaiting Hagai)

- Terms per vehicle: fee, carry, minimum commitment, closing dates for Malbec POC and Malbec 1.
- Team (roster updated from the November 2026 one-pager; edit in `apps/web/src/content/team.ts`):
  - Better photos wanted: Ido Almany, Dan Block (only 200px available in the one-pager).
  - Bios rewritten as short points from the Sept/Nov 2026 one-pagers and public LinkedIn profiles (Dec 2026). To confirm: Dan Block (LinkedIn shows Mercy Corps Ventures; one-pager says Prime Coalition; site shows both), Franck Atlan ("orthopedic and hand surgeon, board-certified in Israel, France and Europe" is from a LinkedIn profile that lists Microsoft), Alejandro Stivelman ("founding investor" is from the September one-pager).
- The November 2026 one-pager differs from both sites on fund facts (first cheque up to $300K; Fund 1 warehousing $1M raised closing at $2M; Fund 2 first close $5M by 31 Dec 2027; market figures; 200+ startups reviewed; 0 write-offs, 7 of 7 at or above entry; new co-investors). Not applied: confirm which numbers are current.
- Investment committee members.
- Data-room document list.
- Legal wording: privacy, terms, disclaimer, LP confidentiality terms (drafts in `content/legal.ts`).
- Analytics wording to approve (Dec 2026): the new "Analytics" section of the privacy notice (`content/legal.ts`: cookie-free, no stored IP, daily-rotating visitor code, Vercel as processor, 13-month retention) and the extended LP activity notice in `content/lp/fund.ts` (sections, documents and time spent are recorded). LP terms version bumped to `2026-12-draft`.
- Spanish site (Dec 2026): review the Argentine Spanish translation, especially the headline ("Los grandes emprendimientos empiezan con una copa de Malbec."), titles (e.g. "Socio Director" for Managing Partner), and the courtesy translation of the legal pages (English prevails). Files: `apps/web/src/i18n/ui.tsx`, `content/es.ts`, the `es` fields in `content/team.ts` and `content/portfolio.ts`, `legalEs` in `content/legal.ts`.
- PostHog (Dec 2026, public site): send the project API key (starts `phc_`, EU project) so it can be set as `NEXT_PUBLIC_POSTHOG_KEY` in Vercel; until then the banner and PostHog stay off. In PostHog project settings, turn on "Discard client IP data". Sign PostHog's DPA. Approve the new PostHog paragraph in the privacy notice (EN/ES) and the banner text.
- PostHog data warehouse (Supabase → PostHog), requested 21 Dec 2026: for the LP session. Use a read-only database role limited to the tables needed, and decide which investor fields may leave Supabase.
- Optional: remove the custom domain malbec.ventures from the old Base44 app.
- Logo source files (vector). Current mark is extracted from a PNG.
- Fact corrected from the old site: Technisys was acquired by SoFi (not Visa). Confirm wording on the thesis page.

## Added with the LP site revision (Nov 2026)

- Featured cases (REplace, Dtect Vision, Motivia): entry valuation or round, Malbec's cheque, progress since entry. Confirm these are the three to feature.
- POC scoreboard: capital deployed, up-rounds, write-offs.
- Bridge grouping of BloomX (set as "Israeli deep tech for Latin American customers") and ZULA (set as "Argentine startup"): confirm.
- Malbec 1 deployment plan: initial vs follow-on by year, reserve ratio.
- Terms per vehicle now also need: investment period, fund term, drawdown notice, set-up costs.
- One LP quote and one founder quote, with permission to name them.
- "Why us" text on the LP Team page is a draft from the "VC as an Export?" talk: approve or rewrite.
- Co-investment figures to date.
- "Important information" page (LP site): draft disclaimer, to be finalised by counsel.
- Press sources for the "smart money" signals (Thiel, Stargate Argentina, RIGI, ASHRA line) to be listed before launch.
- Globant and Technisys rows in "Who buys": confirm wording.

Sources for content: "ARG VC Ecosystem as an Export Story" (ASHRA, 18.8.26) and "The Argentine Tech Opportunity" (Ambassador's residence, Aug 2026), both in Gmail. Structure borrowed from the E44, iAngels and Breeze decks; none of their figures or wording is used.

## Investor portal (Dec 2026)

- Approve the portal wording: footer disclaimer ("Figures are unaudited … statements and the fund documents prevail"), the TVPI/DPI explanation, and the new-document email.
- Confirm the metrics shown (commitment, called, paid in, unfunded, distributions, NAV, TVPI, DPI) and whether NAV should be shown before the first audited statement.
- Figures per investor are entered by hand in Admin; quarterly history is not kept (the portal shows the latest position). Say if you want a quarter-by-quarter history.

## LP content revision (4 Dec 2026)

- Fund sizes now POC $2M, Malbec 1 $10M, Malbec 2 $25M everywhere on the LP site. To check against the smaller sizes: Malbec 1 "20–30 companies" and "follow-on up to $3M per company", and the first-cheque sizes ($250K POC, $500K Malbec 1).
- New drafts to approve: the "Access" section (Opportunity), "What we bring to Israeli startups" and "Cross-border communities" (Strategy), and "Physical AI" (Strategy; REplace and Nandi are framed as AI for the physical economy, Satellites on Fire named from the pipeline).
- Portfolio and track record now use the Malbec Manager (Base44) records as of 4 Dec 2026: cheques, entry and latest valuations, $459K deployed, $716K fair value, 1.56x gross. Update `holdings` in `content/lp/fund.ts` when the records change.
- Portfolio (LP): WATCHIT shown as a "possible bridge" (sells in the EU and US; Malbec helping it into Latin America). Approve the wording; the public site still lists it under "Israeli deep tech, for Latin American customers" (public-site session). AgriPass added to Next investments without sector or stage: add it to Malbec Manager or send the details.
- For LPs page still says 12+ investors, > $1M committed, and countries incl. Uruguay and Mexico. Malbec Manager shows 23 investors, $541.6K committed ($471.6K paid in, $560K soft), in Israel, US, Argentina, Panama, UK and Portugal. Not changed: confirm which to show.

## LP review: credibility pass and design alignment (Dec 2026)

Done, from Hagai's questionnaire answers:
- Terms filled: carry 20% after an 8% preferred return; Malbec 1 fee 2% a year; minimums $50K (POC) and $200K (Malbec 1); Malbec 1 term 6+2 years with a 3-year investment period; POC paid upfront, Malbec 1 called as needed; first close 2027; GP commitment 2% or more; POC fee covers legal structuring, diligence, transactions, trustee and management expenses; POC rolls into Malbec 1 at no additional cost; a hint of preferred terms for founding investors (first $2M).
- One set of market figures (2025): Israel $15.6B, Argentina ~$450M (labelled "Malbec estimate"), ~800 and ~30 funds, 11–12 unicorns, ~$1,540 vs ~$10 per person, M&A ~$74B vs ~$8B.
- Framing: 75% Israeli companies (higher valuations, tax incentives), 25% Latin American startups (scarce local capital).
- Investor base from fund records: 23 investors, ~$1.1M committed including soft commitments, six countries.
- IRR moved to the notes; internal notes and placeholders removed; empty blocks hidden (deployment plan, quotes, investment committee, co-investment figures).
- Design: one data palette as tokens in `globals.css` (`--color-data-0..3`, `--color-highlight`, `--color-tint`), one card radius, label + headline blocks, "Next" link on every core page.

Still open:
- Source for Argentina's $450M (2025); the annex pack cited ARCAP-EY at $270M.
- Investment committee members and team time commitment; auditor, counsel, administrator.
- Mark basis (round, date, lead) and ownership per company; named LP and founder references; co-investment figures.
- Real photographs and company logos (portfolio, co-investors).
- Not done from the design list: reducing dark bands to one per page and merging the three stat-tile styles (would change many pages; do with the page restructure if approved).
- Page restructure (16 pages into 9) was not approved; revisit.
- With counsel: email-only guest entry and "Skip" on the attestation.

## Welcome, Opportunity and attestation (7 Dec 2026)

- Welcome page redesigned (letter with Hagai's photo and call/email buttons, key numbers, five points as cards, the four stages, the story, section cards including the annexes). Content unchanged except the four key numbers (7 investments; 5 of 7 marked up; $2M POC and $10M Malbec 1 open; 75/25 Israel/Latin America).
- Opportunity headline now aimed at Latin American investors: "Argentine founders already build global leaders. Back the next ones from the first round.", with Vercel named in the introduction ("the platform this site runs on"). Approve the wording (EN and ES).
- Attestation ("Which of these describes you?") now ends with "Skip". A skip is recorded as "Skip" and the visitor still gets in after accepting the confidentiality terms. Note: this means some visitors will see the materials without self-certifying as accredited/qualified; consider whether that fits the private-placement exemption you rely on.

## LP annexes (6 Dec 2026)

Built from "Malbec Ventures - LP Website Annex Content Pack - DEC 2026" (`content/lp/annex.ts`, Spanish in `annex.es.ts`). Three pages under "Annexes" in the sidebar: VC as an asset class, Israel and Argentina, The vision.
- Fund figures follow the site's current numbers (250+ reviewed, 7 companies, the proposed construction), not the pack's older "Fund I 30 to 40 companies / 30% reserves".
- Pack CONFIRM items left out: the second Bezos quote (2015 shareholder letter), the six-bucket power-law chart (the two verified headline figures are shown as a 100-dot grid instead), and the 2021–24 annual funding series.
- Shown as "to be confirmed" in the Annex 2 scoreboard: Argentine M&A year (99 deals, ~$8B), Argentine unicorns (11–12), Argentine active funds (~30). The site's Opportunity page still says ~20 funds and 12 unicorns: align once confirmed.
- Before launch: play the DealBook passage once to confirm the Bezos quote punctuation; check the Cambridge Associates, NVCA and Stanford figures as labelled in the pack.
- Miami is described as "the gateway... our base for investor relations across the Americas" (pack point 9): confirm.
- Visuals are drawn, not photographs: route map (animated, respects reduced motion), city skylines, illustrated offices (labelled "Illustrative"), founders-around-a-table diagram. Replace with real photography of offices and events when available; the pack's image prompts can brief a photographer or image model.
- Spanish: review "modelo" for playbook, "añadas" for vintages, and that "presentación de Malbec para la Embajada, con datos de Dealroom" describes the source correctly.

## LP content revision (6 Dec 2026)

- Path: four stages, POC $2M → Malbec 1 $10M → Malbec 2 $25M → Malbec 3 $50M (Malbec 3 added as "Future"; confirm). POC marked as a trust with IBI Capital as trustee.
- Invited LPs: 'Access expires' in Admin → Investors → invite is optional; leave it empty unless access should end. An LP whose date has passed is sent to sign-in with a note to contact Hagai (22 Dec 2026: hagaiplatin@gmail.com had been invited with 5 Dec 2026 by mistake; cleared).
- Access links (23 Dec 2026): counsel to check the shareable link against private-offering and solicitation limits before it is shared widely. Hagai moved the confidentiality terms and privacy line off the registration form to the extension request, so for the first 14 days registrants have accepted no terms and have had no notice that their visits are recorded: counsel to check this too (privacy notice duty and confidentiality). No investor-status or country is collected.
- Argentina figures on the Thesis page and in Annex 2's 'Argentina under Milei' card are as of early December 2026 (INDEC inflation to October 2026; poverty H1 2026). Refresh them when INDEC publishes; country risk is left out on purpose because it is too volatile to quote. The older `whyNow` block (fund.ts, not shown on any page) still says 'country risk compressed by 77%'.
- New LP flow, 7 Dec 2026 (Hagai): short Welcome; new Overview and Thesis pages; Opportunity and Strategy cut to five sections each; new order (see CLAUDE.md). To confirm: the Thesis claim "Argentina leads Latin America" in unicorns needs a source (Brazil has more unicorns in absolute numbers; per capita is the defensible reading). Content blocks no longer shown on any page but kept in the content files: `execSummary`, `chain`, `mirror` (LP use), `alphaLevers`, `contrast`, `physicalAi`, `physicalAiTheme`, `welcomeStats`, `snapshot`.
- LP palette chosen by Hagai, 6 Dec 2026 (sample page variation C, one calm band per page): blue = Israel, gold = Argentina, Malbec red for small highlights only; applied to charts, maps, country table heads and country labels. Tokens in the Gallery block of `globals.css`; rule in CLAUDE.md. Not yet done: Spanish-page and phone review by eye of every page; the public site is unchanged (other session).
- Terms CONFIRMED by Hagai, 6 Dec 2026 (questionnaire, 16 criteria; one table `termsTable` in `content/lp/fund.ts` and `fund.es.ts`, shown side by side on the Terms page):
  - POC: $2M; trust with IBI Capital as trustee; 10–15 companies; first ticket $50K–$150K; no follow-on reserve (depends on available funds); fee up to a one-time 12.5% + VAT; carry 20% after 8%; GP commitment 1% or more; minimum $50K; paid in full; 1-year investment period; rolls into Malbec 1 at no extra cost.
  - Malbec 1: $10M target; limited partnership with Israeli GP and management company; 20–25 companies; first ticket $100K–$350K; follow-on up to $1M per company (max 10% of the fund: kept from the earlier proposal, confirm); reserves about 35% of investable capital; fee 2% a year; carry 20% after 8%; GP commitment 1% or more; minimum $200K; called as needed; 6+2 years; 2-year investment period; first closing 2027.
  - Still open: counsel review of the Malbec 1 structure wording (the `structure` chart on the site still says the fund is a Cayman LP: confirm) and of the Spanish legal terms; the Path note assumes about 80% of Malbec 1 is investable after fees and expenses.
- Still a proposal, to confirm:
  - Malbec 2: 20–25 companies, first ticket up to $500K, follow-on up to $2.5M (max 10%).
- Track record now shows gross MOIC 1.56x, TVPI 1.52x (fair value ÷ $471.6K paid in; preliminary, excludes cash and accrued fees) and gross IRR 91.6% since inception, with a notes box. Most capital has been invested for under a year (about 8 months on average): consider whether to keep the IRR before 12 months, and add net figures once fees are known. Approve the notes wording.
- Opportunity: new "Israel: the deep-tech engine" and "One theme across every sector: physical AI" (Dtect Vision/ZULA framed as "security & trust", Motivia as "health"; confirm). "Who we invest alongside" moved here; partners' records moved to Team.
- Portfolio: WATCHIT back with Dtect Vision and BloomX (bridge note kept on its card). Next investments show entry valuations: Propin $6M, BiggerPicture.AI $4M (Malbec Manager); Sigma and AgriPass to confirm. Removed from pipeline: Drift Sense, Better.Charge, Chatty, Kabuta.
- FAQ: new "How is the POC held?" and "Why invest with a first-time, emerging manager?" (approve wording).

## LP site in Spanish (4 Dec 2026)

- Review the Argentine Spanish of the fund materials (`content/lp/fund.es.ts`, `content/lp/ui.ts`), in particular:
  - the legal names in "Información importante": Ley de Valores de Israel, 5728-1968; Autoridad de Valores de Israel; Ley de Fondos Comunes de Inversión, 5754-1994 (for the Joint Investment Trust Law);
  - terminology: "ticket" for cheque, "revalorizadas" for marked up, "Fiduciario" for trustee, "Llamados de capital" for drawdowns, "FDI" for IDF;
  - the courtesy-translation line ("prevalece la versión en inglés") on every Spanish page.
- Sign-in page added in Spanish (4 Dec 2026); the emails themselves (sign-in link, invitation) are still English.
- Still English in both languages: the investor portal, welcome/attestation, admin, data-room document titles, updates (shown as written), the tab-title suffix.

## Guests (Dec 2026)

- Admin account: hagai@platin-law.co.il is to be the admin. Waiting on: the user in Supabase (Authentication → Users → Add user, auto-confirm), then the profile SQL; and admin sign-in needs SUPABASE_SERVICE_ROLE_KEY and RESEND_API_KEY in Vercel plus the Supabase Site URL / redirect settings.
- Guest banner now also says "Your visits are recorded." / "Tus visitas quedan registradas.": approve the wording.

- Guests enter with their email only (no code), by Hagai's decision. Revisit before the guest list grows beyond close partners; adding an emailed code later is a small change.
- Approve the guest banner wording: "Shared personally with <name> by Hagai Platin. Confidential: please don't share what you see here."

## Design (decided Nov 2026)

- Public site: Estate (cream, wine, gold, Playfair Display). LP site and admin: Gallery (white, Malbec red, navy, Inter Tight). Set in `apps/web/src/app/globals.css`; the LP look is applied in `src/app/lp/layout.tsx`.
- Hero image: Buenos Aires on the left with Malbec grapes below, Tel Aviv on the right with orange trees below, the bay and sunset between them; the Tel Aviv bay runs across the middle to a small marina on the Buenos Aires waterfront. Built from the original photo (`packages/brand/assets/hero.png`) by `packages/brand/scripts/make-hero.py` (which uses `rearrange.py`). This is an edited image, not a new photograph; if a true photograph is wanted, generate one with: "Golden-hour panorama: on the left the Buenos Aires skyline with the Obelisk and colourful La Boca houses above a Malbec vineyard with dark purple grape clusters in the foreground; on the right the Tel Aviv skyline along a beach above an orange grove heavy with fruit in the foreground; between the two cities one stretch of water running from the Buenos Aires port to the Tel Aviv beach, the sun setting over it; a dirt path through the fields leading to the horizon; dramatic purple and orange sky; photorealistic, 16:9" and replace `apps/web/public/brand/hero-orange-grape-v3.jpg`.

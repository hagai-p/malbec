# Malbec Ventures — working environment

One repo for everything Malbec Ventures runs. First mission: the websites.

## Layout
- `apps/web` — Next.js 16 app (App Router, Tailwind 4, pnpm). Serves both domains:
  - `www.malbec.ventures` → public site, routes in `src/app/(public)`
  - `www.malbec.online` → invite-only LP site (`src/app/lp`) and admin (`src/app/lp/admin`)
  - Host routing lives in `src/proxy.ts`. LP/admin paths must never be served on the public host.
- `apps/web/src/content` — all site copy and data as typed files (site, portfolio, team, legal, lp/*). Edit copy here.
- `packages/brand` — brand tokens and logo assets, for reuse by decks and marketing.
- `supabase/migrations` — database schema and row-level security.
- `docs` — open items and the go-live runbook.
- `shortcuts` — Windows desktop links (`.url`) to the sites, Vercel, GitHub and GoDaddy DNS.

## Rules
- Next.js 16 differs from older versions: read `apps/web/node_modules/next/dist/docs/` before using an API (see `apps/web/AGENTS.md`).
- Public site: no fund terms, no performance, no funding amounts, no offer language. Named pipeline companies are LP-only.
- Public site has four sections only: Home, Portfolio, Team, Contact, in English (root) and Argentine Spanish (`/es`, Spanish slugs such as `/es/equipo`), with an EN / ES button in the header. No Thesis or Founders pages, no forms (an "Email us" button until the database exists), and no "LP Login" link until the LP site is live on malbec.online.
- `proxy.ts` serves `/lp/*` only on malbec.online and localhost, and `/dd/*` only on localhost; every other host gets a 404. One exception, chosen by Hagai (Dec 2026): the online LP preview (`src/lib/preview.ts`) needs two locks: one of this project's protected Vercel addresses (`malbec-…-hagai-5042.vercel.app`, Vercel login required; never the public production alias `malbec-web.vercel.app`) AND the secret key in `LP_ONLINE_PREVIEW` (24+ characters, set once via `?preview_key=`). The visitor is a sample investor: never an admin, nothing written, logged or emailed. Never extend the preview to custom domains or to unprotected addresses. Second exception, chosen by Hagai (4 Dec 2026): guests (partners, consultants) on the `guest_links` list enter on malbec.online by typing their email, with no code (`src/lib/guest.ts`); the email is re-checked on every request, revocable and expiring. A guest sees the fund materials read-only with their name on every page; never the portal, admin, data-room files or forms. Their entries, page views and sign-outs are recorded in `guest_events` (Hagai's request, 4 Dec 2026), shown in Admin → Guests, and every page tells them their visits are recorded. Invited LPs and investors always get the emailed one-time link.
- LP content files (`src/content/lp`) must only be imported from `src/app/lp` or `src/app/admin`.
- Brand: two looks, one firm. Public site = Estate (cream, wine, gold, Playfair Display). LP site and admin = Gallery (white, Malbec red, navy, Inter Tight), applied by `data-theme="gallery"` in `src/app/lp/layout.tsx`. Gallery palette (chosen by Hagai, 6 Dec 2026): white page; blue = Israel (`data-1`, `bg-il-tint`), gold = Argentina / Latin America (`data-2`, `bg-ar-tint`, `text-ar-deep`), slate for any third series (`data-3`); Malbec red for highlights only: the closing words of page titles, key numbers, section labels (eyebrows), the active menu item, main buttons, links and a closing line in red; never a solid background block (one exception, Hagai's choice: the Track record scoreboard band, `StatBand tone="red"`), and in charts only to mark the few winners (Annex 1) or the US (Annex 3). Labels inside cards and tables use `eyebrow-muted` (grey). At most one deep-blue band per page (class `band`); every other panel written with dark classes carries `quiet`, which turns it pale. `StatBand` is pale unless given `band`. Use role classes (`bg-page`, `text-heading`, `text-accent`, `bg-chart`), not raw colours, so both looks keep working. Component classes are defined with `@utility` in `globals.css`.
- LP page order (chosen by Hagai, 7 Dec 2026) lives in `lpNav` (`content/lp/fund.ts` and `fund.es.ts`): Welcome, Overview, Team, Opportunity, Thesis, Strategy, Portfolio, Track record, For LPs, The path, Terms, Data room, Updates, FAQ, Important information. Page numbers and "Next" links follow that list automatically (annexes pass `number="A1"` etc.). Welcome, Overview and Thesis are kept to about one screen: Welcome is the note, the contact card and three buttons; Overview is "Who we are" plus six fund tiles read from `termsTable`; Thesis is four linked cards and the mandate band. Say "great talent in both regions", never "the same talent".
- LP site languages (chosen by Hagai, 4 Dec 2026): the fund materials are in English and Argentine Spanish (voseo), switched with EN / ES buttons under the logo (cookie `lp_lang`, `src/lib/lp-locale.ts`). LP pages get all their text from `getLp(locale)` (`content/lp/index.ts`): fund copy in `content/lp/fund.ts` and `fund.es.ts` (same export names and shapes), page and interface text in `content/lp/ui.ts`. When adding LP copy, add the Spanish too. The sign-in page (`app/lp/login`) has the same EN / ES buttons. English legal text prevails. The investor portal, attestation and admin stay English.
- Public site languages: page addresses in `src/i18n/config.ts`, interface text in `src/i18n/ui.tsx`, firm copy in `content/es.ts`, Spanish legal text in `content/legal.ts` (`legalEs`). Each person and company carries its Spanish text in an `es` field next to the English. Pages are written once in `components/site/` and rendered by thin route files under `app/(public)` and `app/(public)/es`; pages get their text from `getContent(locale)` (`content/localized.ts`). When adding public copy, add the Spanish too.
- Team: `apps/web/src/content/team.ts` is the only place to edit. Add, remove, reorder or regroup people in `people`; add a group in `teamGroups`; photos go in `apps/web/public/team/`. The public Team page, home preview and LP Team page all loop over it, so no page code changes are needed.
- Analytics: conversions, the LP funnel and engagement weights live in `apps/web/src/content/analytics.ts`. Track a button with `data-track="<name>"`; mailto and LinkedIn links are tracked automatically. Public-site analytics must stay cookie-free and storage-free (no consent banner); the LP site is never sent to third-party analytics.
- Anything marked `TO CONFIRM` in content is a placeholder awaiting Hagai's input; see `docs/open-items.md`.

## Two working sessions (from Dec 2026)
Work is split into two Claude sessions on this same repo and Vercel project. Stay in your lane:
- **Public site session** (www.malbec.ventures): `src/app/(public)`, `components/site`, `components/header.tsx`, `footer.tsx`, `mobile-nav.tsx`, `portfolio-grid.tsx`, `src/i18n`, `content/site.ts`, `content/es.ts`, `content/legal.ts`, `public/brand`, `packages/brand`.
- **LP site session** (www.malbec.online): `src/app/lp` (site and admin), `components/lp`, `components/admin`, `content/lp`, `src/lib` (auth, actions, analytics, preview), `src/proxy.ts`, `supabase/migrations`, the LP go-live steps.
- **Shared, change with care** (pull first, keep the change small, mention it in the commit): `content/team.ts`, `content/portfolio.ts`, `content/analytics.ts`, `globals.css`, `next.config.ts`, `package.json`. Access rules (`proxy.ts`, `lib/auth.ts`, `lib/preview.ts`) belong to the LP session only.
- Always `git pull --rebase` before starting and before pushing; push small commits to `main` (every push deploys). Commit as `git -c user.name="Malbec Ventures" -c user.email="noreply@malbec.invalid"`.

## Commands (in `apps/web`)
`pnpm dev` · `pnpm build` · `pnpm lint`

## Access rules (do not weaken)
- Every LP page renders through `LpPage` (`components/lp/shell.tsx`) or calls `requireLp()` / `requireAdmin()` itself. Investor-portal pages (`/lp/portal`) render through `PortalPage` (`components/lp/portal-shell.tsx`), which calls `requireInvestor()` (active LP with `portal_access`, or an admin).
- Portal reads (`lib/portal.ts`) always filter by the viewer's own id as well as RLS, because admins can read every investor's rows. `getViewer()` reads cookies first so gated pages are never prerendered.
- `proxy.ts` also requires a session for all `/lp/*` paths except login and link confirmation.
- Reads use the visitor's session (row-level security applies). The service-role client is used only after an explicit check, for writes, for streaming data-room files, for validated analytics beacons (`/api/e`, `/lp/e`, user id taken from the session) and for campaign-link lookups (`/go/<slug>`).
- After changing LP pages, run `pnpm build` and confirm no LP-only text appears in `.next/static` or prerendered HTML.

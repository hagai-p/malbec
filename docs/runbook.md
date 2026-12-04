# Runbook — taking the sites live

## What is live (public site)

- Code: GitHub `hagai-p/malbec`, branch `main`. Every push to `main` deploys automatically.
- Hosting: Vercel project `malbec-web` in the team "hagai-5042's projects", root directory `apps/web`, no environment variables.
- Domains attached in Vercel: `www.malbec.ventures` and `malbec.ventures` (redirects to www).
- DNS is at GoDaddy. Switched from Base44 to Vercel on 30 Nov 2026; the records below are now in place. Records for the website:

  | Record | Name | Vercel value | Previous (Base44) value |
  |---|---|---|---|
  | A | `@` | `216.150.1.1` | `216.24.57.1` |
  | CNAME | `www` | `f236ed7147b57885.vercel-dns-016.com` | `base44.onrender.com` |

  To roll back to the Base44 site, restore the previous values. Never touch the MX record (`smtp.google.com`) or TXT records: they carry the `@malbec.ventures` email.
- HTTPS certificates are issued and renewed by Vercel automatically.
- The `.vercel.app` addresses ask for a Vercel login (Vercel's default protection); the custom domain is public.
- LP pages (`/lp/*`) and the founder DD questionnaire (`/dd/*`) return 404 on these addresses by design.

The sections below describe what is still needed for the LP site on `www.malbec.online`.

## 1. Database (Supabase)
1. Create a project (suggested name `malbec`, region eu-central-1).
2. Apply the migrations in `supabase/migrations/` in order (initial schema, then analytics).
3. Authentication settings: turn **off** "Allow new users to sign up". Add `https://www.malbec.online/**` to the redirect allow-list.
4. Create the first admin: add a user for Hagai's email in Authentication → Users, then run
   `insert into public.profiles (id, email, full_name, role, status) select id, email, 'Hagai Platin', 'admin', 'active' from auth.users where email = '<email>';`
5. Run the security advisor and confirm it is clean.

## 2. Email (Resend)
Verify the `malbec.ventures` sending domain and create an API key. Invitations, sign-in links, DD links and admin notifications all go through it, signed by Hagai.

## 3. Hosting (Vercel)
1. New project from the GitHub repo, root directory `apps/web`.
2. Environment variables: see `apps/web/.env.example`.
3. Domains: add `www.malbec.ventures` (+ apex redirect) and `www.malbec.online` (+ apex redirect) to the same project. `src/proxy.ts` decides which site each host gets.
4. Review on the preview URL first: there, the public site is at `/` and the LP site at `/lp`.

## 4. Before pointing the domains
- Fill the placeholders in `docs/open-items.md`.
- Final legal wording in `apps/web/src/content/legal.ts` and `content/lp/fund.ts` (confidentiality terms).
- Upload data-room documents in `/lp/admin/documents`.
- Send yourself an invitation and walk the whole LP flow.

## 5. Analytics
- **Vercel Web Analytics (on since 30 Nov 2026):** https://vercel.com/hagai-5042/malbec-web/analytics. Counts public-site traffic without cookies. Free plan: page views only.
  Its `/_vercel/insights/*` routes exist only in deployments made after it was enabled.
- **First-party events (with the database):** the analytics migration creates `site_events` and `campaigns`. Nothing else to switch on:
  the tracker on both sites starts recording as soon as the Supabase environment variables are set.
  Optionally set `ANALYTICS_SALT` (any long random string) in Vercel; otherwise the service-role key is used as the secret for visitor hashes.
- **Dashboard:** `/lp/admin/analytics` (traffic, sources, conversions, LP funnel, investor engagement, CSV export) and
  `/lp/admin/campaigns` (short links `www.malbec.ventures/go/<name>` with QR codes).
- **Retention:** anonymous public events older than 13 months are deleted nightly by `pg_cron`. If the migration reported that
  pg_cron is unavailable, enable it (Database → Extensions) and re-run the `do $outer$ … $outer$` block at the end of the migration,
  or run by hand: `delete from public.site_events where site = 'public' and created_at < now() - interval '13 months';`
- **What counts as a conversion, the LP funnel and the engagement score** are set in `apps/web/src/content/analytics.ts`.

## 6. LP site preview (online, behind Vercel login and a key)
- On: Vercel → malbec-web → Settings → Environment Variables → `LP_ONLINE_PREVIEW` = a random key of 24+ characters, then redeploy.
- Open `https://malbec-web-hagai-5042.vercel.app/lp?preview_key=<key>`, sign in to Vercel when asked. A cookie keeps you in for 12 hours.
  You see the LP site as a sample investor, with a "Preview" banner.
- Never use `malbec-web.vercel.app` (the production alias): Vercel leaves it public, so the preview refuses it.
- Off: delete the variable (or set it to `0`) and redeploy.
- The preview never writes to the database or sends email; data-room files and admin pages are not available in it.
- Incident, 30 Nov 2026: the first version allowed the production alias and was publicly reachable there for about 4 minutes (16:06–16:10 UTC); fixed by the two-lock design above.

## 7. Investor portal (active investors)
- Two audiences, one sign-in at `www.malbec.online/lp/login`. Prospects see the fund materials (`/lp`). People marked as investors also get a private portal at `/lp/portal` (their commitment, capital called, paid in, unfunded, distributions, NAV, TVPI/DPI, per vehicle, and their own documents) and land there after signing in.
- To set up an investor: invite them on Admin → Investors (as for a prospect), then Admin → Investor portal → "Make investor" → "Figures & documents": enter the figures per vehicle with an "as of" date, and upload their statements and notices. Uploading can email them a notice with no details in it.
- Their documents are stored in the private `investor-docs` bucket and streamed only after the app confirms, with the investor's own session, that the document is theirs. Investors can open and save their own documents.
- Tables: `holdings` (one row per investor per vehicle) and `investor_documents` (migrations `20261202000000_investor_portal`, `20261202000001_investor_portal_policy_tidy`, applied 1 Dec 2026). The online preview shows a sample investor with made-up figures.

## 8. Guest links (partners and consultants)
- Personal links to the fund materials without an account: `https://www.malbec.online/lp/guest/<token>`. They work only on malbec.online (so only after the IONOS DNS switch), never on `*.vercel.app`.
- A guest sees the LP fund materials read-only, with "Shared personally with <name>" on every page. They never see the investor portal, admin, data-room files or the interest form, and nothing is recorded for them except that the link was opened (count and last time).
- Manage in Admin → Guest links: create (the link is shown once; only its hash is stored), see how often each was opened, revoke (takes effect at once). Default validity 90 days.
- The first 7 links were created on 4 Dec 2026 (valid to 4 Mar 2027) for Hagai, Alejandro Stivelman, Daniel Block, Franck Atlan, Ido Almany, Javier Shocron and Matias Dajcz.
- Database: table `guest_links` and function `guest_link_check` (migration `20261204000000_guest_links`). The security advisor reports that this function can be called without signing in: intended, since it is how a guest is let in; it answers only for a valid 256-bit token. Once `SUPABASE_SERVICE_ROLE_KEY` is set this could move to server-only.

## Local development
`cd apps/web && pnpm dev`. To see the LP site without a database: `LP_PREVIEW=1 pnpm dev` (works only in dev).
Without a database, `/dd/preview-anything-20-chars-long` shows the DD questionnaire.

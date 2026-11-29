import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { BarList, Panel, Tiles, WeeklyBars, duration, heatClass, pct } from "@/components/admin/charts";
import { eventLabels, engagement } from "@/content/analytics";
import { lpNav } from "@/content/lp/fund";
import { fmt, lpSummary, publicSummary } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { funnel, goneQuiet, heat, score } from "@/lib/engagement";
import { supabaseConfigured } from "@/lib/supabase/server";

const RANGES = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
  { days: 0, label: "All time" },
];
const VERCEL_ANALYTICS = "https://vercel.com/hagai-5042/malbec-web/analytics";

const pageLabel = (path: string) => (path === "/" ? "Home" : path);
const sectionLabel = (path: string) => lpNav.find((n) => n.href === path)?.label ?? path.replace("/lp/", "");

export default function AdminAnalytics({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Counting…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requireAdmin();
  await connection(); // date ranges and scores depend on the current time
  const { days: raw } = await searchParams;
  const days = RANGES.some((r) => String(r.days) === raw) ? Number(raw) : 30;
  const [pub, lp] = await Promise.all([publicSummary(days), lpSummary(days)]);

  const t = pub?.totals;
  const people = (lp?.people ?? [])
    .map((p) => ({ ...p, score: score(p) }))
    .sort((a, b) => b.score - a.score);
  const steps = funnel(lp?.people ?? []);

  return (
    <div className="space-y-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display text-4xl text-heading">Analytics</h1>
          <p className="mt-2 max-w-2xl text-muted">
            What visitors do on both sites. Public-site visitors are anonymous and counted without cookies; LP activity is per investor.
          </p>
        </div>
        <nav aria-label="Period" className="flex flex-wrap gap-2 text-sm">
          {RANGES.map((r) => (
            <Link
              key={r.days}
              href={`/lp/admin/analytics?days=${r.days}`}
              prefetch={false}
              aria-current={r.days === days ? "page" : undefined}
              className={`rounded-full border px-3 py-1.5 ${r.days === days ? "border-accent bg-accent text-white" : "border-line text-muted hover:text-accent"}`}
            >
              {r.label}
            </Link>
          ))}
        </nav>
      </header>

      {!supabaseConfigured && (
        <p className="rounded-xl border border-dashed border-line bg-paper p-5 text-sm text-muted">
          The database is not connected yet, so there is nothing to show here. Public-site traffic is already counted in{" "}
          <a href={VERCEL_ANALYTICS} target="_blank" rel="noopener noreferrer" className="text-accent underline">Vercel Analytics</a>.
        </p>
      )}

      {/* ------------------------------------------------------------ public site */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="display text-2xl text-heading">Public site · malbec.ventures</h2>
          <p className="text-sm text-muted">
            <a href={VERCEL_ANALYTICS} target="_blank" rel="noopener noreferrer" className="text-accent underline">Traffic in Vercel ↗</a>
            {" · "}
            <a href={`/lp/admin/analytics/export?type=events&days=${days}`} download className="text-accent underline">Export events (CSV)</a>
          </p>
        </div>
        <Tiles
          items={[
            { label: "Visitors", value: t?.visitors ?? 0, note: "distinct per day" },
            { label: "Page views", value: t?.views ?? 0 },
            { label: "Conversions", value: t?.conversions ?? 0 },
            { label: "Conversion rate", value: pct(t?.converters ?? 0, t?.visitors ?? 0), note: "visitors who converted" },
            { label: "Email clicks", value: t?.email_clicks ?? 0 },
            { label: "LinkedIn clicks", value: t?.linkedin_clicks ?? 0 },
          ]}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel title="Visitors by week">
            <WeeklyBars weeks={pub?.weekly ?? []} />
          </Panel>
          <Panel title="Where visitors come from" note="First outside source of each visitor's day; conversions that day are credited to it.">
            <BarList
              rows={(pub?.sources ?? []).map((s) => ({ label: s.source, value: s.visits, sub: s.converted ? `${s.converted} conv. · ${pct(s.converted, s.visits)}` : undefined }))}
            />
          </Panel>
          <Panel title="Top pages" note="Views, and average visible time per view.">
            <BarList rows={(pub?.pages ?? []).map((p) => ({ label: pageLabel(p.path), value: p.views, sub: duration(p.avg_seconds) }))} />
          </Panel>
          <Panel title="Clicks and conversions">
            <BarList rows={(pub?.clicks ?? []).map((c) => ({ label: `${eventLabels[c.target] ?? c.target}${c.kind === "conversion" ? " ★" : ""}`, value: c.clicks }))} />
            <p className="mt-4 text-xs text-muted">
              ★ conversion · {t?.portfolio_viewers ?? 0} visitors opened a portfolio company · {t?.contact_viewers ?? 0} opened Contact
            </p>
          </Panel>
          <Panel title="Countries">
            <BarList rows={(pub?.countries ?? []).map((c) => ({ label: c.country, value: c.visitors }))} />
          </Panel>
          <Panel title="Devices">
            <BarList rows={(pub?.devices ?? []).map((d) => ({ label: d.device, value: d.visitors }))} />
          </Panel>
        </div>
      </section>

      {/* ------------------------------------------------------------ LP site */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="display text-2xl text-heading">LP site · malbec.online</h2>
          <a href={`/lp/admin/analytics/export?type=investors&days=0`} download className="text-sm text-accent underline">Export investors (CSV)</a>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
          <Panel title="Funnel" note="All time. Each investor counts at every step they reached.">
            <BarList rows={steps.map((s) => ({ label: s.label, value: s.count, sub: pct(s.count, steps[0].count) }))} empty="No investors yet." />
          </Panel>
          <Panel
            title="Investors by engagement"
            note={`Score from the last ${engagement.windowDays} days (older activity counts half). Hot ≥ ${engagement.hot}, warm ≥ ${engagement.warm}. "Quiet" = warm or hot, no visit for ${engagement.quietDays} days.`}
          >
            {people.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[40rem] text-left text-sm">
                  <thead className="text-xs uppercase tracking-[0.12em] text-muted">
                    <tr>{["Investor", "Score", "Last active", "Time", "Sections", "Docs", "Interest"].map((h) => <th key={h} scope="col" className="pb-2 pr-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {people.map((p) => {
                      const h = heat(p.score);
                      return (
                        <tr key={p.user_id} className="border-t border-line/70">
                          <td className="py-2.5 pr-3">
                            <Link href={`/lp/admin/analytics/${p.user_id}`} prefetch={false} className="font-medium text-ink hover:text-accent">{p.full_name || p.email}</Link>
                            {p.firm && <span className="block text-xs text-muted">{p.firm}</span>}
                          </td>
                          <td className="py-2.5 pr-3">
                            <span className={`rounded-full px-2 py-0.5 text-xs ${heatClass[h]}`}>{h} · {p.score}</span>
                            {goneQuiet(p, p.score) && <span className="ml-1.5 text-xs text-danger">quiet</span>}
                          </td>
                          <td className="py-2.5 pr-3 text-muted">{fmt(p.last_event)}</td>
                          <td className="py-2.5 pr-3 tabular-nums">{duration((Number(p.r_minutes) + Number(p.o_minutes)) * 60)}</td>
                          <td className="py-2.5 pr-3 tabular-nums">{p.sections_all}</td>
                          <td className="py-2.5 pr-3 tabular-nums">{p.docs_all}</td>
                          <td className="py-2.5 pr-3">{p.interest_at ? "Yes" : "—"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm italic text-muted">No investors yet.</p>
            )}
          </Panel>
          <Panel title="Most-read sections" note="Total reading time in this period, and how many investors.">
            <BarList rows={(lp?.sections ?? []).map((s) => ({ label: sectionLabel(s.path), value: s.seconds, display: duration(s.seconds), sub: `${s.readers} inv.` }))} />
          </Panel>
          <Panel title="Data-room documents" note="Readers, total time, and the furthest page anyone reached.">
            <BarList
              rows={(lp?.documents ?? []).map((d) => ({
                label: d.title,
                value: d.readers,
                display: `${d.readers} inv.`,
                sub: `${duration(d.seconds)}${d.furthest_page ? ` · p.${d.furthest_page}${d.pages ? `/${d.pages}` : ""}` : ""}`,
              }))}
            />
          </Panel>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { lpNav } from "@/content/lp/fund";
import { fmt } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { extendGuest, reactivateGuest, revokeGuestLink } from "@/lib/guest-admin-actions";
import { getGuest, guestStatus, toVisits } from "@/lib/guest-visits";

const sectionName = (slug: string) =>
  lpNav.find((n) => (slug === "welcome" ? n.href === "/lp" : n.href === `/lp/${slug}`))?.label ?? slug;
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const duration = (m: number) => (m < 1 ? "under a minute" : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`);

export default async function AdminGuest({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const data = await getGuest(id);
  if (!data) notFound();
  const { guest: g, events } = data;
  const visits = toVisits(events);
  const status = guestStatus(g);
  const views = visits.flatMap((v) => v.pages);
  const bySection = Object.entries(Object.groupBy(views, (p) => p.slug)).map(([slug, list]) => ({ slug, n: list?.length ?? 0 })).sort((a, b) => b.n - a.n);
  const minutes = visits.reduce((a, v) => a + v.minutes, 0);
  const earlier = Math.max(0, g.opens - events.filter((e) => e.kind === "enter").length);

  return (
    <div className="space-y-12">
      <section>
        <Link href="/lp/admin/guests" prefetch={false} className="text-sm text-muted hover:text-accent">← Guests</Link>
        <h1 className="display mt-4 text-4xl text-heading">{g.name}</h1>
        <p className="mt-2 text-muted">{g.email} · added {fmt(g.created_at)} · access until {fmt(g.expires_at)}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          <span className={`rounded-full px-2.5 py-1 text-xs ${status === "active" ? "bg-wine-800 text-cream" : "bg-sand text-muted"}`}>{status}</span>
          <form action={extendGuest}><input type="hidden" name="id" value={g.id} /><button className="text-accent underline">Extend 90 days</button></form>
          {status === "active" ? (
            <form action={revokeGuestLink}><input type="hidden" name="id" value={g.id} /><button className="text-accent underline">Revoke access</button></form>
          ) : (
            <form action={reactivateGuest}><input type="hidden" name="id" value={g.id} /><button className="text-accent underline">Reactivate</button></form>
          )}
        </div>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {[
            ["Visits", String(visits.length) + (earlier ? ` (+${earlier} earlier)` : "")],
            ["Pages viewed", String(views.length)],
            ["Time on site", duration(minutes)],
            ["Last activity", fmt(g.last_used_at)],
          ].map(([k, v]) => (
            <div key={k} className="bg-paper p-5"><dt className="eyebrow">{k}</dt><dd className="mt-2 font-display text-xl text-heading">{v}</dd></div>
          ))}
        </dl>
      </section>

      {bySection.length > 0 && (
        <section>
          <h2 className="display text-2xl text-heading">Sections viewed</h2>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {bySection.map((s) => (
              <li key={s.slug} className="flex items-baseline justify-between bg-paper px-5 py-3 text-sm">
                <span className="text-ink">{sectionName(s.slug)}</span><span className="tabular-nums text-muted">{s.n}×</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="display text-2xl text-heading">Visits</h2>
        <p className="mt-2 text-sm text-muted">Entered, pages in the order viewed, and how the visit ended. Time on site runs from entry to the last recorded page; time on the last page is not known.</p>
        <ol className="mt-6 space-y-4">
          {visits.map((v) => (
            <li key={v.start} className="rounded-xl border border-line bg-paper p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-medium text-ink">Entered {fmt(v.start)}</p>
                <p className="text-sm text-muted">
                  {v.signedOut ? `Signed out ${time(v.end)}` : `Last activity ${time(v.end)}`} · {duration(v.minutes)} · {v.pages.length} {v.pages.length === 1 ? "page" : "pages"}
                </p>
              </div>
              {v.pages.length > 0 && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {v.pages.map((p, i) => (
                    <span key={p.at + i}>{i > 0 && <span className="mx-1.5 text-gold-deep">→</span>}{sectionName(p.slug)} <span className="text-xs">({time(p.at)})</span></span>
                  ))}
                </p>
              )}
            </li>
          ))}
          {!visits.length && <li className="rounded-xl border border-dashed border-line p-6 text-center italic text-muted">No recorded visits yet.</li>}
        </ol>
      </section>
    </div>
  );
}

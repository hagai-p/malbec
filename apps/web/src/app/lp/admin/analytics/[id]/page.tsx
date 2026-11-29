import Link from "next/link";
import { notFound } from "next/navigation";
import { duration } from "@/components/admin/charts";
import { lpNav } from "@/content/lp/fund";
import { fmt, personTimeline } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

const sectionLabel = (path: string) => lpNav.find((n) => n.href === path)?.label ?? path.replace("/lp/", "");
const activityLabel: Record<string, string> = { login: "Signed in", attestation: "Accepted the terms", interest: "Indicated interest" };

type Line = { at: string; text: string };

export default async function InvestorTimeline({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const data = await personTimeline(id);
  if (!data) notFound();
  const { profile, activity, events, documents } = data;
  const docTitle = (path: string) => documents.find((d) => path === `/lp/data-room/${d.id}`)?.title;

  // One line per day and page: reading time summed, furthest document page, plus single events.
  const days = new Map<string, Line[]>();
  const add = (at: string, text: string) => {
    const day = at.slice(0, 10);
    if (!days.has(day)) days.set(day, []);
    days.get(day)!.push({ at, text });
  };
  for (const a of activity) {
    if (a.kind === "page_view") continue; // reading time below says more
    if (a.kind === "document_view") add(a.created_at, `Opened “${a.target}”`);
    else add(a.created_at, `${activityLabel[a.kind] ?? a.kind}${a.target ? ` — ${a.target}` : ""}`);
  }
  const reading = new Map<string, { at: string; path: string; seconds: number; page: number; pages: number }>();
  for (const e of events) {
    if (e.kind === "conversion" && e.target === "email_click") add(e.created_at, "Clicked to email Hagai");
    if (e.kind !== "time" && e.kind !== "doc") continue;
    const key = `${e.created_at.slice(0, 10)}|${e.path}`;
    const r = reading.get(key) ?? { at: e.created_at, path: e.path, seconds: 0, page: 0, pages: 0 };
    if (e.kind === "time") r.seconds += e.value ?? 0;
    if (e.kind === "doc") {
      r.page = Math.max(r.page, e.value ?? 0);
      r.pages = Math.max(r.pages, Number(e.target) || 0);
    }
    if (e.created_at > r.at) r.at = e.created_at;
    reading.set(key, r);
  }
  for (const r of reading.values()) {
    const doc = docTitle(r.path);
    const what = doc ? `Read “${doc}”` : `Read ${sectionLabel(r.path)}`;
    const page = r.page ? `, reached page ${r.page}${r.pages ? ` of ${r.pages}` : ""}` : "";
    add(r.at, `${what} — ${duration(r.seconds)}${page}`);
  }
  const ordered = [...days.entries()].sort((a, b) => b[0].localeCompare(a[0]));

  return (
    <div className="space-y-10">
      <div>
        <Link href="/lp/admin/analytics" prefetch={false} className="text-sm text-muted hover:text-accent">← Analytics</Link>
        <h1 className="display mt-3 text-4xl text-heading">{profile.full_name || profile.email}</h1>
        <p className="mt-2 text-muted">
          {[profile.firm, profile.country, profile.email].filter(Boolean).join(" · ")}
          <br />
          Status: {profile.status} · invited {fmt(profile.invited_at)} · last seen {fmt(profile.last_seen_at)}
        </p>
      </div>
      {ordered.length ? (
        <ol className="space-y-8">
          {ordered.map(([day, lines]) => (
            <li key={day}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-deep">
                {new Date(day).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
              </h2>
              <ul className="mt-3 space-y-2 border-l border-line pl-5">
                {lines.sort((a, b) => a.at.localeCompare(b.at)).map((l, i) => (
                  <li key={i} className="text-sm">
                    <span className="mr-3 tabular-nums text-muted">{new Date(l.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
                    {l.text}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      ) : (
        <p className="italic text-muted">No activity yet.</p>
      )}
    </div>
  );
}

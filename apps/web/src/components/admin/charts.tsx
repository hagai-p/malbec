/** Small server-rendered charts for the admin dashboard. Role colours only, so both looks work. */

export const duration = (seconds: number | null | undefined) => {
  const s = Math.round(Number(seconds) || 0);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m ${String(s % 60).padStart(2, "0")}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
};

export const pct = (part: number, whole: number) => (whole > 0 ? `${((part / whole) * 100).toFixed(1)}%` : "—");

export function Tiles({ items }: { items: { label: string; value: string | number; note?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
      {items.map((t) => (
        <div key={t.label} className="bg-paper p-4">
          <dt className="text-xs uppercase tracking-[0.12em] text-muted">{t.label}</dt>
          <dd className="mt-2 text-2xl font-semibold text-heading">{t.value}</dd>
          {t.note && <dd className="mt-1 text-xs text-muted">{t.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

/** Horizontal bars: label, bar, value. */
export function BarList({ rows, empty = "No data yet." }: { rows: { label: React.ReactNode; value: number; display?: string; sub?: string }[]; empty?: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.length) return <p className="text-sm italic text-muted">{empty}</p>;
  return (
    <ul className="space-y-2.5">
      {rows.map((r, i) => (
        <li key={i} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 text-sm">
          <span className="truncate text-ink">{r.label}</span>
          <span className="tabular-nums text-muted">
            {r.display ?? r.value}
            {r.sub && <span className="ml-2 text-xs">{r.sub}</span>}
          </span>
          <span className="col-span-2 block h-1.5 rounded-full bg-line">
            <span className="block h-1.5 rounded-full bg-chart" style={{ width: `${Math.max(2, (r.value / max) * 100)}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Weekly columns: visitors as the bar, conversions as a dot count underneath. */
export function WeeklyBars({ weeks }: { weeks: { week: string; visitors: number; views: number; conversions: number }[] }) {
  if (!weeks.length) return <p className="text-sm italic text-muted">No visits recorded in this period.</p>;
  const max = Math.max(1, ...weeks.map((w) => w.visitors));
  return (
    <div>
      <div className="flex h-40 items-end gap-1.5" role="img" aria-label="Visitors per week">
        {weeks.map((w) => (
          <div key={w.week} className="flex h-full min-w-0 flex-1 flex-col justify-end" title={`Week of ${w.week}: ${w.visitors} visitors, ${w.views} views, ${w.conversions} conversions`}>
            <span className="mb-1 text-center text-[10px] tabular-nums text-muted">{w.visitors}</span>
            <span className="block rounded-t bg-chart" style={{ height: `${Math.max(3, (w.visitors / max) * 100)}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 text-[10px] text-muted">
        {weeks.map((w) => (
          <span key={w.week} className="min-w-0 flex-1 truncate text-center">
            {new Date(w.week).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
            {w.conversions > 0 && <span className="block text-accent">{w.conversions} conv.</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Panel({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <section className="rounded-xl border border-line bg-paper p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-deep">{title}</h3>
      {note && <p className="mt-1 text-xs text-muted">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export const heatClass: Record<string, string> = {
  hot: "bg-accent text-white",
  warm: "bg-gold text-wine-950",
  cold: "bg-line text-muted",
};

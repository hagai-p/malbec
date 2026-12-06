import Link from "next/link";

/** Closing of every annex page: the bridge to the next annex (if any) and the pack's disclaimer. */
export function AnnexEnd({ disclaimer, title, next }: { disclaimer: string; title: string; next?: { href: string; label: string } }) {
  return (
    <>
      {next && (
        <p>
          <Link href={next.href} prefetch={false} className="btn-wine">{next.label} →</Link>
        </p>
      )}
      <aside className="rounded-xl border border-line bg-sand/50 p-5 text-xs leading-relaxed text-muted">
        <strong className="mr-1 font-medium text-ink">{title}.</strong>{disclaimer}
      </aside>
    </>
  );
}

/** Three- or four-column table with a header row, as a real HTML table. */
/** Column heads named after a country carry its colour: pale blue for Israel, pale gold for Argentina. */
const countryHead = (h: string) =>
  /^Israel/i.test(h) ? "bg-il-tint text-gold-deep shadow-[inset_0_2px_0_var(--color-data-1)]"
  : /^(Argentina|Latin America|América Latina)/i.test(h) ? "bg-ar-tint text-ar-deep shadow-[inset_0_2px_0_var(--color-data-2)]"
  : "";

export function DataTable({ head, rows, firstCol = true, minWidth = "44rem" }: { head: readonly string[]; rows: readonly (readonly string[])[]; firstCol?: boolean; minWidth?: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-paper">
      <table className="w-full text-left text-sm" style={{ minWidth }}>
        <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold-deep">
          <tr>{head.map((h, i) => <th key={i} scope="col" className={`px-5 py-3 font-medium ${countryHead(h)}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line/70 align-top last:border-0">
              {r.map((cell, i) =>
                i === 0 && firstCol ? (
                  <th key={i} scope="row" className="px-5 py-4 font-display text-base font-normal text-heading">{cell}</th>
                ) : (
                  <td key={i} className={`px-5 py-4 leading-relaxed ${/a confirmar|to be confirmed/i.test(cell) ? "text-muted" : "text-ink/85"}`}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

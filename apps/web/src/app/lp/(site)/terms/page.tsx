import { Block, LpPage, lpMetadata } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("terms");

export default function Terms() {
  return (
    <LpPage slug="terms">
      {(_viewer, c) => {
        const t = c.ui.terms;
        const poc = c.vehicles.find((v) => v.key === "poc");
        const m1 = c.vehicles.find((v) => v.key === "malbec-1");
        const value = (text: string, note?: string) => (
          <>
            <span className="block font-display text-base leading-snug text-heading md:text-lg">{text}</span>
            {note && <span className="mt-1 block text-xs leading-relaxed text-muted md:text-sm">{note}</span>}
          </>
        );
        return (
          <>
            <Block title={t.open}>
              {/* One table, one row per criterion, so the two vehicles always line up. On phones each
                  criterion sits above its two values, which stay side by side. */}
              <table className="block w-full overflow-hidden rounded-xl border border-line bg-paper text-left md:table md:table-fixed">
                <colgroup className="hidden md:table-column-group">
                  <col className="w-[24%]" />
                  <col className="w-[38%]" />
                  <col className="w-[38%]" />
                </colgroup>
                <thead className="block md:table-header-group">
                  <tr className="grid grid-cols-2 border-b border-line bg-tint md:table-row">
                    <th scope="col" className="sr-only md:not-sr-only md:table-cell md:px-6 md:py-5 md:align-top">
                      <span className="eyebrow inline-block md:pt-2">{t.criterion}</span>
                    </th>
                    {[poc, m1].map((v) => v && (
                      <th key={v.key} scope="col" className="px-4 py-4 align-top font-normal md:table-cell md:border-l md:border-line md:px-6 md:py-5">
                        <span className="block font-display text-xl text-heading md:text-2xl">{v.name}</span>
                        {v.subtitle && <span className="block text-xs text-muted md:text-sm">({v.subtitle})</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="block md:table-row-group">
                  {c.termsTable.map((r) => (
                    <tr key={r.label} className="grid grid-cols-2 border-b border-line/70 last:border-0 md:table-row">
                      <th scope="row" className="col-span-2 px-4 pt-4 text-xs font-medium uppercase tracking-[0.14em] text-muted md:table-cell md:px-6 md:py-4 md:align-top md:text-sm md:normal-case md:tracking-normal">
                        {r.label}
                      </th>
                      <td className="px-4 pb-4 pt-1.5 align-top md:table-cell md:border-l md:border-line/70 md:px-6 md:py-4">{value(r.poc, r.pocNote)}</td>
                      <td className="border-l border-line/70 px-4 pb-4 pt-1.5 align-top md:table-cell md:px-6 md:py-4">{value(r.m1, r.m1Note)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 rounded-xl border border-line bg-red-tint px-5 py-4 font-display text-lg text-heading">{c.termsNotes.founding}</p>
              <p className="mt-3 text-xs text-muted">{c.termsNotes.documents}</p>
            </Block>

            <Block title={t.common}>
              <dl className="divide-y divide-line border-y border-line">
                {t.commonRows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr]">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="font-display text-lg text-heading">{v}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title={c.ui.team.structure} note={c.ui.team.structureNote}>
              <ol className="space-y-2">
                {c.structure.map((st, i) => (
                  <li key={st.name} className="flex items-center gap-4">
                    <span className="font-display text-sm text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 rounded-lg border border-line bg-paper px-5 py-4">
                      <span className="font-display text-lg text-heading">{st.name}</span>
                      <span className="ml-3 text-sm text-muted">{st.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-muted">{c.ui.team.structureFootnote}</p>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

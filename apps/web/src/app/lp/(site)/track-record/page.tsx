import { Quote, ValuationDumbbell } from "@/components/figures";
import { Block, LpPage, lpMetadata, StatBand } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("track-record");

export default function TrackRecord() {
  return (
    <LpPage slug="track-record">
      {(_viewer, c) => {
        const t = c.ui.trackRecord;
        const es = c.locale === "es";
        const num = (n: number, d = 2) => (es ? n.toFixed(d).replace(".", ",") : n.toFixed(d));
        const x = (n: number) => `${num(n)}x`;
        const m = (n: number) => `${es ? "US$" : "$"}${num(n / 1e6, n % 1e6 ? 1 : 0)}M`;
        const { holdings, portfolioTotals: tot } = c;
        return (
          <>
            <Block title={t.scoreboard}>
              {/* Capital deployed and fair value as two bars on one scale; the other figures as tiles. */}
              <figure className="rounded-xl border border-line bg-paper p-6 sm:p-7">
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-xl text-heading">{t.deployed}</span>
                  <span className="text-sm text-muted">{t.deployedNote}</span>
                </figcaption>
                <dl className="mt-6 space-y-5">
                  {([[t.deployedLabel, tot.invested, "var(--color-data-3)"], [t.fairLabel, tot.fairValue, "var(--color-data-1)"]] as const).map(([label, v, color]) => (
                    <div key={label} className="grid grid-cols-[8.5rem_1fr] items-center gap-4 sm:grid-cols-[10rem_1fr]">
                      <dt className="text-sm text-ink">{label}</dt>
                      <dd className="flex items-center gap-3">
                        <span className="h-7 rounded-r-md" style={{ width: `${(v / tot.fairValue) * 80}%`, background: color }} />
                        <span className="whitespace-nowrap font-display text-2xl text-heading">{c.money(v)}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-xs leading-relaxed text-muted">{t.fairNote}</p>
              </figure>
              <div className="mt-4"><StatBand band cols={4} items={c.scoreboard.filter((_, i) => i > 2)} /></div>
            </Block>

            <Block title={t.chart}>
              <ValuationDumbbell
                rows={holdings.map((h) => ({ name: h.name, country: c.lpPortfolio.find((p) => p.name === h.name)?.country ?? "", entry: h.entry, latest: h.current, entryText: m(h.entry), latestText: m(h.current), multiple: x(h.current / h.entry) }))}
                max={20_000_000}
                ticks={[0, 5, 10, 15, 20].map((v) => ({ value: v * 1e6, text: `${es ? "US$" : "$"}${v}M` }))}
                labels={{ entry: t.chartEntry, latest: t.chartLatest, caption: t.chartCaption, israel: "Israel", argentina: "Argentina" }}
              />
            </Block>

            <Block title={t.byInvestment}>
              <div className="overflow-x-auto rounded-xl border border-line bg-paper">
                <table className="w-full min-w-[44rem] text-left text-sm">
                  <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
                    <tr>{t.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {holdings.map((h) => (
                      <tr key={h.name} className="border-b border-line/70">
                        <th scope="row" className="px-4 py-3 font-display text-base font-normal text-heading">{h.name}<br /><span className="font-sans text-xs text-muted">{h.sector} · {h.stage}</span></th>
                        <td className="px-4 py-3 text-muted">{h.date}</td>
                        <td className="px-4 py-3 tabular-nums">{c.money(h.cheque)}</td>
                        <td className="px-4 py-3 tabular-nums">{c.money(h.entry)}</td>
                        <td className="px-4 py-3 tabular-nums">{c.money(h.current)}</td>
                        <td className={`px-4 py-3 tabular-nums ${h.current > h.entry ? "text-accent" : "text-muted"}`}>{x(h.current / h.entry)}</td>
                      </tr>
                    ))}
                    <tr className="font-medium">
                      <th scope="row" className="px-4 py-3 text-heading">{t.total}</th>
                      <td className="px-4 py-3" />
                      <td className="px-4 py-3 tabular-nums">{c.money(tot.invested)}</td>
                      <td className="px-4 py-3 text-muted" colSpan={2}>{t.fairValue} {c.money(tot.fairValue)}</td>
                      <td className="px-4 py-3 tabular-nums text-accent">{x(tot.moic)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{t.note(c.recordsAsOf)}</p>
            </Block>

            <section aria-labelledby="perf-notes" className="rounded-xl border-2 border-gold-deep/30 bg-paper p-6 sm:p-8">
              <h2 id="perf-notes" className="display text-2xl text-heading">{c.performanceNotes.title}</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/85">
                {c.performanceNotes.items.map((n) => (
                  <li key={n.lead}><strong className="font-medium text-heading">{n.lead}</strong> {n.text}</li>
                ))}
              </ul>
            </section>

            {!c.quotes.founder.pending && (
              <Block title={t.founderWords}>
                <Quote {...c.quotes.founder} />
              </Block>
            )}
          </>
        );
      }}
    </LpPage>
  );
}

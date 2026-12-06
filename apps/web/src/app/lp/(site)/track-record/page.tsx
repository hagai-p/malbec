import { Quote, ValuationDumbbell } from "@/components/figures";
import { Block, LpPage, lpMetadata, StatBand } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("track-record");

export default function TrackRecord() {
  return (
    <LpPage slug="track-record" number="06">
      {(_viewer, c) => {
        const t = c.ui.trackRecord;
        const es = c.locale === "es";
        const num = (n: number, d = 2) => (es ? n.toFixed(d).replace(".", ",") : n.toFixed(d));
        const x = (n: number) => `${num(n)}x`;
        const m = (n: number) => `${es ? "US$" : "$"}${num(n / 1e6, n % 1e6 ? 1 : 0)}M`;
        const pct = (n: number) => `${num(n * 100, 1)}%`;
        const { holdings, portfolioTotals: tot } = c;
        return (
          <>
            <Block title={t.scoreboard}>
              <StatBand cols={4} items={c.scoreboard} />
            </Block>

            <Block title={t.chart}>
              <ValuationDumbbell
                rows={holdings.map((h) => ({ name: h.name, entry: h.entry, latest: h.current, entryText: m(h.entry), latestText: m(h.current), multiple: x(h.current / h.entry) }))}
                max={20_000_000}
                ticks={[0, 5, 10, 15, 20].map((v) => ({ value: v * 1e6, text: `${es ? "US$" : "$"}${v}M` }))}
                labels={{ entry: t.chartEntry, latest: t.chartLatest, caption: t.chartCaption }}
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
                    <tr className="border-b border-line/70 font-medium">
                      <th scope="row" className="px-4 py-3 text-heading">{t.total}</th>
                      <td className="px-4 py-3" />
                      <td className="px-4 py-3 tabular-nums">{c.money(tot.invested)}</td>
                      <td className="px-4 py-3 text-muted" colSpan={2}>{t.fairValue} {c.money(tot.fairValue)}</td>
                      <td className="px-4 py-3 tabular-nums text-accent">{x(tot.moic)}</td>
                    </tr>
                    <tr className="font-medium">
                      <th scope="row" className="px-4 py-3 text-heading" colSpan={5}>{t.irr} <span className="font-normal text-muted">*</span></th>
                      <td className="px-4 py-3 tabular-nums text-accent">{pct(tot.irr)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{t.note(c.recordsAsOf)}</p>
            </Block>

            <section aria-labelledby="perf-notes" className="rounded-xl border-2 border-gold-deep/30 bg-paper p-6 sm:p-8">
              <h2 id="perf-notes" className="display text-2xl text-heading">* {c.performanceNotes.title}</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/85">
                {c.performanceNotes.items.map((n) => (
                  <li key={n.lead}><strong className="font-medium text-heading">{n.lead}</strong> {n.text}</li>
                ))}
              </ul>
            </section>

            <Block title={t.founderWords}>
              <Quote {...c.quotes.founder} pendingText={c.ui.figures.quotePending(c.quotes.founder.who)} />
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

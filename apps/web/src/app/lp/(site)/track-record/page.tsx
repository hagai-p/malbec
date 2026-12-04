import { Quote } from "@/components/figures";
import { Block, LpPage, lpMetadata, StatBand } from "@/components/lp/shell";
import { coInvestors } from "@/content/portfolio";

export const generateMetadata = lpMetadata("track-record");

export default function TrackRecord() {
  return (
    <LpPage slug="track-record" number="06">
      {(_viewer, c) => {
        const t = c.ui.trackRecord;
        const x = (n: number) => (c.locale === "es" ? n.toFixed(2).replace(".", ",") : n.toFixed(2)) + "x";
        return (
          <>
            <Block title={t.scoreboard}>
              <StatBand items={c.scoreboard} />
            </Block>

            <Block title={t.byInvestment}>
              <div className="overflow-x-auto rounded-xl border border-line bg-paper">
                <table className="w-full min-w-[44rem] text-left text-sm">
                  <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
                    <tr>{t.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {c.holdings.map((h) => (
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
                      <td className="px-4 py-3 tabular-nums">{c.money(c.portfolioTotals.invested)}</td>
                      <td className="px-4 py-3 text-muted" colSpan={2}>{t.fairValue} {c.money(c.portfolioTotals.fairValue)}</td>
                      <td className="px-4 py-3 tabular-nums text-accent">{x(c.portfolioTotals.moic)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{t.note(c.recordsAsOf)}</p>
            </Block>

            <Block title={t.alongside}>
              <p className="font-display text-xl leading-relaxed text-heading">
                {coInvestors.map((n, i) => (
                  <span key={n}>{n}{i < coInvestors.length - 1 && <span className="mx-2 text-gold-deep">·</span>}</span>
                ))}
              </p>
            </Block>

            <Block title={t.founderWords}>
              <Quote {...c.quotes.founder} pendingText={c.ui.figures.quotePending(c.quotes.founder.who)} />
            </Block>

            <Block title={t.partners}>
              <ul className="divide-y divide-line border-y border-line">
                {c.partnerRecords.map((p) => (
                  <li key={p.name} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr]">
                    <span className="font-display text-lg text-heading">{p.name}</span>
                    <span className="leading-relaxed text-muted">{p.record}</span>
                  </li>
                ))}
              </ul>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

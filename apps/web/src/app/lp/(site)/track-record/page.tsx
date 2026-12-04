import type { Metadata } from "next";
import { Quote } from "@/components/figures";
import { Block, LpPage, StatBand } from "@/components/lp/shell";
import { holdings, money, partnerRecords, portfolioTotals, quotes, recordsAsOf, scoreboard } from "@/content/lp/fund";
import { coInvestors } from "@/content/portfolio";

export const metadata: Metadata = { title: "Track record" };

export default function TrackRecord() {
  return (
    <LpPage
      slug="track-record"
      number="06"
      eyebrow="Track record"
      title="What we have done with a small amount of capital."
      lede="Seven investments since March 2025. The POC is the evidence; here is where it stands."
    >
      <Block title="The scoreboard">
        <StatBand items={scoreboard} />
      </Block>

      <Block title="Investment by investment">
        <div className="overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{["Company", "Invested", "Malbec's cheque", "Entry valuation", "Latest valuation", "Multiple"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {holdings.map((h) => (
                <tr key={h.name} className="border-b border-line/70">
                  <th scope="row" className="px-4 py-3 font-display text-base font-normal text-heading">{h.name}<br /><span className="font-sans text-xs text-muted">{h.sector} · {h.stage}</span></th>
                  <td className="px-4 py-3 text-muted">{h.date}</td>
                  <td className="px-4 py-3 tabular-nums">{money(h.cheque)}</td>
                  <td className="px-4 py-3 tabular-nums">{money(h.entry)}</td>
                  <td className="px-4 py-3 tabular-nums">{money(h.current)}</td>
                  <td className={`px-4 py-3 tabular-nums ${h.current > h.entry ? "text-accent" : "text-muted"}`}>{(h.current / h.entry).toFixed(2)}x</td>
                </tr>
              ))}
              <tr className="font-medium">
                <th scope="row" className="px-4 py-3 text-heading">Total</th>
                <td className="px-4 py-3" />
                <td className="px-4 py-3 tabular-nums">{money(portfolioTotals.invested)}</td>
                <td className="px-4 py-3 text-muted" colSpan={2}>Fair value {money(portfolioTotals.fairValue)}</td>
                <td className="px-4 py-3 tabular-nums text-accent">{portfolioTotals.moic.toFixed(2)}x</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          From fund records as of {recordsAsOf}. Latest valuation is the company&apos;s most recent round or mark; fair value is
          Malbec&apos;s cheque × latest ÷ entry valuation. Unrealised, unaudited and gross of fees and carry. No realised proceeds yet.
        </p>
      </Block>

      <Block title="Who we invest alongside">
        <p className="font-display text-xl leading-relaxed text-heading">
          {coInvestors.map((n, i) => (
            <span key={n}>{n}{i < coInvestors.length - 1 && <span className="mx-2 text-gold-deep">·</span>}</span>
          ))}
        </p>
      </Block>

      <Block title="In a founder's words">
        <Quote {...quotes.founder} />
      </Block>

      <Block title="The partners' own records">
        <ul className="divide-y divide-line border-y border-line">
          {partnerRecords.map((p) => (
            <li key={p.name} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr]">
              <span className="font-display text-lg text-heading">{p.name}</span>
              <span className="leading-relaxed text-muted">{p.record}</span>
            </li>
          ))}
        </ul>
      </Block>
    </LpPage>
  );
}

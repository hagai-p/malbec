import type { Metadata } from "next";
import { CaseCard } from "@/components/figures";
import { Block, LpPage } from "@/components/lp/shell";
import { featuredCases, holdings, lpPortfolio, money, nextInvestments, pipeline, recordsAsOf, TBC } from "@/content/lp/fund";
import { bridgeGroups, companies } from "@/content/portfolio";

export const metadata: Metadata = { title: "Portfolio & pipeline" };

export default function LpPortfolio() {
  const groupOf = (name: string) => companies.find((c) => c.name === name)?.group;
  return (
    <LpPage
      slug="portfolio"
      number="05"
      eyebrow="Portfolio & pipeline"
      title={<>Seven companies, <em>one bridge.</em></>}
      lede="Seven investments from 250+ startups evaluated. Every one increases high-tech exports for both countries."
    >
      <Block title="The bridge in action">
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredCases.map((c) => <CaseCard key={c.name} {...c} />)}
        </div>
      </Block>

      {bridgeGroups.map((g) => {
        const items = lpPortfolio.filter((c) => groupOf(c.name) === g.key && !c.possibleBridge);
        return (
          <Block key={g.key} title={g.title}>
            <ul className="space-y-4">
              {items.map((c) => {
                const h = holdings.find((x) => x.name === c.name);
                return (
                <li key={c.name} className="rounded-xl border border-line bg-paper p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl text-heading">{c.name}</h3>
                    <span className="rounded-full bg-sand px-3 py-1 text-xs text-muted">{c.country} · {c.sector}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-ink/85">{c.note}</p>
                  <dl className="mt-5 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-3">
                    <div><dt className="eyebrow">Round</dt><dd className="mt-1.5 text-ink">{c.round}</dd></div>
                    <div><dt className="eyebrow">Malbec&apos;s role</dt><dd className="mt-1.5 text-ink">{c.role}</dd></div>
                    <div><dt className="eyebrow">Alongside</dt><dd className={`mt-1.5 ${c.coInvestors === TBC ? "italic text-muted" : "text-ink"}`}>{c.coInvestors}</dd></div>
                  </dl>
                  {h && (
                    <dl className="mt-4 grid gap-4 rounded-lg bg-sand/50 px-4 py-3 text-sm sm:grid-cols-4">
                      <div><dt className="eyebrow">Invested</dt><dd className="mt-1 text-ink">{h.date} · {h.stage}</dd></div>
                      <div><dt className="eyebrow">Malbec&apos;s cheque</dt><dd className="mt-1 text-ink">{money(h.cheque)}</dd></div>
                      <div><dt className="eyebrow">Entry valuation</dt><dd className="mt-1 text-ink">{money(h.entry)}</dd></div>
                      <div><dt className="eyebrow">Latest valuation</dt><dd className="mt-1 text-ink">{money(h.current)} <span className="text-accent">({(h.current / h.entry).toFixed(2)}x)</span></dd></div>
                    </dl>
                  )}
                </li>
                );
              })}
            </ul>
          </Block>
        );
      })}

      <Block title="Possible bridges: global companies we take into Latin America" note="Portfolio companies that already sell in Europe and the United States. The bridge here is the market: we open Latin America for them.">
        <ul className="space-y-4">
          {lpPortfolio.filter((c) => c.possibleBridge).map((c) => {
            const h = holdings.find((x) => x.name === c.name);
            return (
              <li key={c.name} className="rounded-xl border border-dashed border-accent/50 bg-paper p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl text-heading">{c.name}</h3>
                  <span className="rounded-full bg-sand px-3 py-1 text-xs text-muted">{c.country} · {c.sector}</span>
                </div>
                <p className="mt-3 leading-relaxed text-ink/85">{c.note}</p>
                <p className="mt-4 rounded-lg bg-wine-900 px-4 py-3 text-sm leading-relaxed text-cream"><span className="eyebrow mr-2 !text-gold">The bridge</span>{c.possibleBridge}</p>
                {h && (
                  <dl className="mt-4 grid gap-4 rounded-lg bg-sand/50 px-4 py-3 text-sm sm:grid-cols-4">
                    <div><dt className="eyebrow">Invested</dt><dd className="mt-1 text-ink">{h.date} · {h.stage}</dd></div>
                    <div><dt className="eyebrow">Malbec&apos;s cheque</dt><dd className="mt-1 text-ink">{money(h.cheque)}</dd></div>
                    <div><dt className="eyebrow">Entry valuation</dt><dd className="mt-1 text-ink">{money(h.entry)}</dd></div>
                    <div><dt className="eyebrow">Latest valuation</dt><dd className="mt-1 text-ink">{money(h.current)} <span className="text-accent">({(h.current / h.entry).toFixed(2)}x)</span></dd></div>
                  </dl>
                )}
              </li>
            );
          })}
        </ul>
      </Block>

      <p className="-mt-8 text-xs text-muted">Malbec&apos;s figures from fund records as of {recordsAsOf}. Latest valuations are unaudited marks.</p>

      <Block title="Next investments" note="In the fund's records as the next cheques. Named in confidence; not final until closed.">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {nextInvestments.map((n) => (
            <li key={n.name} className="bg-paper px-5 py-4">
              <p className="font-display text-lg text-heading">{n.name}</p>
              <p className="mt-1 text-sm text-muted">{n.sector ? `${n.sector} · ${n.stage}` : "Details to follow"}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Pipeline" note="Companies we are in active conversation with, across agritech, cyber, climate and digital health. Named in confidence; inclusion does not mean an investment will be made.">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          {pipeline.map((p) => (
            <li key={p} className="bg-paper px-5 py-4 font-display text-lg text-heading">{p}</li>
          ))}
        </ul>
      </Block>
    </LpPage>
  );
}

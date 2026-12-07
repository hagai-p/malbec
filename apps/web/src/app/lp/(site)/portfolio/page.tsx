import Image from "next/image";
import { CaseCard } from "@/components/figures";
import { Block, isTbc, LpPage, lpMetadata, Country } from "@/components/lp/shell";
import type { Lp } from "@/content/lp";

export const generateMetadata = lpMetadata("portfolio");

type Holding = Lp["holdings"][number];

function Figures({ h, c }: { h: Holding; c: Lp }) {
  const t = c.ui.portfolio;
  const x = (h.current / h.entry).toFixed(2);
  return (
    <dl className="mt-4 grid gap-4 rounded-lg bg-sand/50 px-4 py-3 text-sm sm:grid-cols-4">
      <div><dt className="eyebrow-muted">{t.invested}</dt><dd className="mt-1 text-ink">{h.date} · {h.stage}</dd></div>
      <div><dt className="eyebrow-muted">{t.cheque}</dt><dd className="mt-1 text-ink">{c.money(h.cheque)}</dd></div>
      <div><dt className="eyebrow-muted">{t.entry}</dt><dd className="mt-1 text-ink">{c.money(h.entry)}</dd></div>
      <div><dt className="eyebrow-muted">{t.latest}</dt><dd className="mt-1 text-ink">{c.money(h.current)} <span className="text-accent">({c.locale === "es" ? x.replace(".", ",") : x}x)</span></dd></div>
    </dl>
  );
}

export default function LpPortfolio() {
  return (
    <LpPage slug="portfolio">
      {(_viewer, c) => {
        const t = c.ui.portfolio;
        // Holdings are matched by position: fund.ts and fund.es.ts list the same companies in the same order.
        const holdingOf = (name: string) => c.holdings.find((h) => h.name === name);
        const groupOf = (name: string) => c.companies.find((co) => co.name === name)?.group;
        const logoOf = (name: string) => c.companies.find((co) => co.name === name)?.logo;
        return (
          <>
            <Block title={t.inAction}>
              <div className="grid gap-5 lg:grid-cols-3">
                {c.featuredCases.map((fc) => <CaseCard key={fc.name} {...fc} />)}
              </div>
            </Block>

            {c.bridgeGroups.map((g) => {
              const items = c.lpPortfolio.filter((co) => groupOf(co.name) === g.key);
              return (
                <Block key={g.key} title={g.title}>
                  <ul className="space-y-4">
                    {items.map((co) => {
                      const h = holdingOf(co.name);
                      return (
                        <li key={co.name} className="rounded-xl border border-line bg-paper p-6 sm:p-7">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-4">
                              {logoOf(co.name) && (
                                <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-md border border-line bg-white p-1.5">
                                  <Image src={logoOf(co.name)!} alt="" width={160} height={64} className="max-h-9 w-auto max-w-full object-contain" />
                                </span>
                              )}
                              <h3 className="font-display text-2xl text-heading">{co.name}</h3>
                            </div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs text-muted"><Country name={co.country} /> · {co.sector}</span>
                          </div>
                          <p className="mt-3 leading-relaxed text-ink/85">{co.note}</p>
                          {co.possibleBridge && (
                            <p className="quiet mt-4 rounded-lg bg-wine-900 px-4 py-3 text-sm leading-relaxed text-cream"><span className="eyebrow mr-2 !text-gold">{t.theBridge}</span>{co.possibleBridge}</p>
                          )}
                          <dl className={`mt-5 grid gap-4 border-t border-line pt-5 text-sm ${isTbc(co.coInvestors) ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                            <div><dt className="eyebrow-muted">{t.round}</dt><dd className="mt-1.5 text-ink">{co.round}</dd></div>
                            <div><dt className="eyebrow-muted">{t.role}</dt><dd className="mt-1.5 text-ink">{co.role}</dd></div>
                            {!isTbc(co.coInvestors) && <div><dt className="eyebrow-muted">{t.alongside}</dt><dd className="mt-1.5 text-ink">{co.coInvestors}</dd></div>}
                          </dl>
                          {h && <Figures h={h} c={c} />}
                        </li>
                      );
                    })}
                  </ul>
                </Block>
              );
            })}

            <p className="-mt-8 text-xs text-muted">{t.recordsNote(c.recordsAsOf)}</p>

            <Block title={t.next} note={t.nextNote}>
              <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {c.nextInvestments.map((n) => (
                  <li key={n.name} className="bg-paper px-5 py-4">
                    <p className="font-display text-lg text-heading">{n.name}</p>
                    {n.sector && <p className="mt-1 text-sm text-muted">{n.sector} · {n.stage}</p>}
                    {!isTbc(n.entry) && <p className="mt-2 text-sm"><span className="eyebrow-muted mr-2">{t.entryValuation}</span><span className="text-ink">{n.entry}</span></p>}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t.pipeline} note={t.pipelineNote}>
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
                {c.pipeline.map((p) => (
                  <li key={p} className="bg-paper px-5 py-4 font-display text-lg text-heading">{p}</li>
                ))}
              </ul>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

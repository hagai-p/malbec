import { ExportMixChart } from "@/components/figures";
import { C, GapBars, RunwayBars, Skyline } from "@/components/lp/annex/figures";
import { AnnexEnd, DataTable } from "@/components/lp/annex/parts";
import { Block, LpPage, lpMetadata, Sources } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("annex-eco");

export default function AnnexEcosystems() {
  return (
    <LpPage slug="annex-eco" number="A2">
      {(_viewer, c) => {
        const a = c.annexEco;
        const src = c.ui.shell.sources;
        return (
          <>
            <section className="grid overflow-hidden rounded-xl sm:grid-cols-2">
              <div className="quiet border-t-2 border-data-1 bg-il-tint p-8 text-cream sm:p-10">
                <Skyline city="tlv" className="h-20 w-auto text-cream/60" />
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-cream/70">Israel</p>
                <p className="font-display text-4xl sm:text-5xl lg:text-6xl">{a.opening.israel.value}</p>
                <p className="mt-2 text-sm text-cream/70">{a.opening.israel.label}</p>
              </div>
              <div className="quiet border-t-2 border-data-2 bg-ar-tint p-8 text-cream sm:p-10">
                <Skyline city="eze" className="h-20 w-auto text-cream/60" />
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-cream/70">Argentina</p>
                <p className="font-display text-4xl sm:text-5xl lg:text-6xl">{a.opening.argentina.value}</p>
                <p className="mt-2 text-sm text-cream/70">{a.opening.argentina.label}</p>
              </div>
            </section>
            <section className="max-w-2xl space-y-4 text-lg leading-relaxed text-ink/85">
              {a.opening.body.map((p) => <p key={p}>{p}</p>)}
            </section>

            <Block title={a.scoreboard.headline}>
              <DataTable head={a.scoreboard.head} rows={a.scoreboard.rows} minWidth="52rem" />
              <p className="mt-3 text-xs leading-relaxed text-muted">{a.scoreboard.note}</p>
            </Block>

            <Block title={a.heads.gap} headline={a.gap.headline}>
              <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
                <div className="space-y-4 leading-relaxed text-ink/85">{a.gap.body.map((p) => <p key={p}>{p}</p>)}</div>
                <GapBars title={a.gap.chartTitle} bars={a.gap.bars} ratio={a.gap.ratio} />
              </div>
              <Sources label={src}>{a.gap.source}</Sources>
            </Block>

            <Block title={a.heads.economy} headline={a.economy.headline}>
              <div className="mt-6"><DataTable head={a.economy.head} rows={a.economy.rows} minWidth="52rem" /></div>
              <p className="mt-5 max-w-3xl leading-relaxed text-ink/85">{a.economy.closing}</p>
            </Block>

            <Block title={a.heads.talent} headline={a.talent.headline}>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {([["Israel", "tlv", C.blue, 1], ["Argentina", "eze", C.gold, 2]] as const).map(([name, city, color, col]) => (
                  <section key={name} className="rounded-xl border border-line bg-paper">
                    <div className="flex items-end justify-between border-b border-line p-5" style={{ borderTop: `4px solid ${color}` }}>
                      <h4 className="font-display text-2xl text-heading">{name}</h4>
                      <Skyline city={city} className="h-12 w-auto text-muted/60" />
                    </div>
                    <dl className="divide-y divide-line">
                      {a.talent.rows.map((r) => (
                        <div key={r[0]} className="px-5 py-3">
                          <dt className="eyebrow">{r[0]}</dt>
                          <dd className="mt-1 text-sm leading-relaxed text-ink/85">{r[col]}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
              <p className="mt-6 max-w-3xl font-display text-xl italic leading-relaxed text-accent">{a.talent.closing}</p>
            </Block>

            <Block title={a.heads.cost} headline={a.cost.headline}>
              <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.cost.body.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8"><RunwayBars title={a.cost.runwayTitle} rows={a.cost.runway} months={a.cost.months} /></div>
              <div className="mt-6"><DataTable head={a.cost.head} rows={a.cost.rows} minWidth="44rem" /></div>
              <Sources label={src}>{a.cost.source}</Sources>
            </Block>

            <section className="band rounded-xl bg-wine-950 p-8 text-cream sm:p-10">
              <h2 className="display text-3xl">{a.mirror.headline}</h2>
              <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                <div className="space-y-4 leading-relaxed text-cream/85">{a.mirror.body.map((p) => <p key={p}>{p}</p>)}</div>
                <div>
                  <ExportMixChart bars={a.mirror.bars} tone="dark" labels={c.ui.figures} />
                  <p className="mt-3 text-center font-display text-lg italic text-gold">{a.mirror.arrow} →</p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-cream/60">{src} {a.mirror.source}</p>
            </section>

            <section className="rounded-xl border-t-2 border-data-2 bg-ar-tint p-7 sm:p-9">
              <h2 className="display text-2xl text-heading sm:text-3xl">{a.mirror.regime.title}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-ink/85">{a.mirror.regime.intro}</p>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-lg bg-data-2/25 sm:grid-cols-2">
                {a.mirror.regime.points.map((p) => (
                  <div key={p.value} className="bg-ar-tint p-5">
                    <dt className="font-display text-2xl text-ar-deep">{p.value}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/85">{p.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{a.mirror.regime.caveat}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted">{src} {a.mirror.regime.source}</p>
            </section>

            <Block title={a.heads.fair} headline={a.fair.headline}>
              <div className="mt-6"><DataTable head={a.fair.head} rows={a.fair.rows} minWidth="44rem" /></div>
              <Sources label={src}>{a.fair.source}</Sources>
            </Block>

            <Block title={a.heads.fit} headline={a.fit.headline}>
              <div className="relative mt-6 grid gap-0 overflow-hidden rounded-xl md:grid-cols-2">
                {([[a.fit.israelHead, 0, C.blue], [a.fit.argentinaHead, 1, C.gold]] as const).map(([head, i, color]) => (
                  <div key={head} className="p-7" style={{ background: `color-mix(in srgb, ${color} 8%, transparent)`, borderTop: `4px solid ${color}` }}>
                    <h4 className="font-display text-xl text-heading">{head}</h4>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85">
                      {a.fit.rows.map((r) => <li key={r[i]} className="flex gap-2"><span aria-hidden style={{ color }}>●</span>{r[i]}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-6 max-w-2xl quiet rounded-xl bg-wine-950 p-6 text-center leading-relaxed text-cream">{a.fit.body}</p>
            </Block>

            <section className="text-center">
              <h2 className="display text-4xl text-heading">{a.bridge.headline}</h2>
            </section>

            <AnnexEnd disclaimer={c.annexDisclaimer} title={c.ui.shell.disclaimerTitle} next={{ href: c.annexNav.items[2].href, label: a.bridge.cta }} />
          </>
        );
      }}
    </LpPage>
  );
}

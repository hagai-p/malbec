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
            <section className="grid overflow-hidden rounded-2xl sm:grid-cols-2">
              <div className="bg-wine-950 p-8 text-cream sm:p-10">
                <Skyline city="tlv" className="h-20 w-auto text-cream/60" />
                <p className="mt-6 text-xs uppercase tracking-[0.2em]" style={{ color: "#9db6dd" }}>Israel</p>
                <p className="font-display text-6xl">{a.opening.israel.value}</p>
                <p className="mt-2 text-sm text-cream/70">{a.opening.israel.label}</p>
              </div>
              <div className="bg-wine-900 p-8 text-cream sm:p-10">
                <Skyline city="eze" className="h-20 w-auto text-cream/60" />
                <p className="mt-6 text-xs uppercase tracking-[0.2em]" style={{ color: "#e7a3b8" }}>Argentina</p>
                <p className="font-display text-6xl">{a.opening.argentina.value}</p>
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

            <Block title={a.heads.gap}>
              <h3 className="display max-w-3xl text-3xl text-heading">{a.gap.headline}</h3>
              <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
                <div className="space-y-4 leading-relaxed text-ink/85">{a.gap.body.map((p) => <p key={p}>{p}</p>)}</div>
                <GapBars title={a.gap.chartTitle} bars={a.gap.bars} ratio={a.gap.ratio} />
              </div>
              <Sources label={src}>{a.gap.source}</Sources>
            </Block>

            <Block title={a.heads.economy}>
              <h3 className="display max-w-3xl text-3xl text-heading">{a.economy.headline}</h3>
              <div className="mt-6"><DataTable head={a.economy.head} rows={a.economy.rows} minWidth="52rem" /></div>
              <p className="mt-5 max-w-3xl leading-relaxed text-ink/85">{a.economy.closing}</p>
            </Block>

            <Block title={a.heads.talent}>
              <h3 className="display max-w-3xl text-3xl text-heading">{a.talent.headline}</h3>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {([["Israel", "tlv", C.blue, 1], ["Argentina", "eze", C.rose, 2]] as const).map(([name, city, color, col]) => (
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

            <Block title={a.heads.cost}>
              <h3 className="display max-w-3xl text-3xl text-heading">{a.cost.headline}</h3>
              <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.cost.body.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8"><RunwayBars title={a.cost.runwayTitle} rows={a.cost.runway} months={a.cost.months} /></div>
              <div className="mt-6"><DataTable head={a.cost.head} rows={a.cost.rows} minWidth="44rem" /></div>
              <Sources label={src}>{a.cost.source}</Sources>
            </Block>

            <section className="rounded-2xl bg-wine-950 p-8 text-cream sm:p-10">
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

            <Block title={a.heads.fair}>
              <h3 className="display max-w-3xl text-3xl text-heading">{a.fair.headline}</h3>
              <div className="mt-6"><DataTable head={a.fair.head} rows={a.fair.rows} minWidth="44rem" /></div>
              <Sources label={src}>{a.fair.source}</Sources>
            </Block>

            <Block title={a.heads.fit}>
              <h3 className="display max-w-3xl text-3xl text-heading">{a.fit.headline}</h3>
              <div className="relative mt-6 grid gap-0 overflow-hidden rounded-2xl md:grid-cols-2">
                {([[a.fit.israelHead, 0, C.blue], [a.fit.argentinaHead, 1, C.rose]] as const).map(([head, i, color]) => (
                  <div key={head} className="p-7" style={{ background: `${color}14`, borderTop: `4px solid ${color}` }}>
                    <h4 className="font-display text-xl text-heading">{head}</h4>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85">
                      {a.fit.rows.map((r) => <li key={r[i]} className="flex gap-2"><span aria-hidden style={{ color }}>●</span>{r[i]}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-6 max-w-2xl rounded-xl bg-wine-800 p-6 text-center leading-relaxed text-cream">{a.fit.body}</p>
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

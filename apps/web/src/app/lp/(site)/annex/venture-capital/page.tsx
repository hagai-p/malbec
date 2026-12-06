import { Timeline } from "@/components/figures";
import { DotGrid, GroupedBars, JCurve, LongTail } from "@/components/lp/annex/figures";
import { AnnexEnd, DataTable } from "@/components/lp/annex/parts";
import { Block, LpPage, lpMetadata, Sources, StatBand } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("annex-vc");

export default function AnnexVentureCapital() {
  return (
    <LpPage slug="annex-vc" number="A1">
      {(_viewer, c) => {
        const a = c.annexVc;
        const src = c.ui.shell.sources;
        const [before, after] = a.quote.short.split(a.quote.highlight);
        return (
          <>
            <figure className="band rounded-xl bg-wine-950 p-8 text-cream sm:p-12">
              <blockquote lang="en" className="font-display text-2xl leading-snug sm:text-4xl">
                “{before}<span className="text-highlight">{a.quote.highlight}</span>{after}”
              </blockquote>
              <span aria-hidden className="mt-8 block h-px w-24 bg-highlight" />
              <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-cream/70">
                {a.quote.who} · <cite className="not-italic"><a href={a.quote.href} className="underline decoration-cream/30 hover:text-cream" rel="noopener noreferrer" target="_blank">{a.quote.where}</a></cite>
              </figcaption>
              <details className="mt-6 text-sm text-cream/80">
                <summary className="cursor-pointer text-cream underline decoration-cream/40">{a.quote.longLabel}</summary>
                <p lang="en" className="mt-3 max-w-3xl leading-relaxed">“{a.quote.long}”</p>
              </details>
            </figure>

            <section className="max-w-2xl space-y-4 text-lg leading-relaxed text-ink/85">
              {a.opening.body.map((p) => <p key={p}>{p}</p>)}
            </section>

            <Block title={a.heads.what} headline={a.what.headline}>
              <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.what.body.map((p) => <p key={p}>{p}</p>)}</div>
              <h4 className="eyebrow mt-10">{a.what.stepsTitle}</h4>
              <div className="mt-4"><Timeline steps={a.what.steps} /></div>
              <h4 className="eyebrow mt-10">{a.what.stagesTitle}</h4>
              <div className="mt-4"><DataTable head={a.what.stagesHead} rows={a.what.stages} minWidth="36rem" /></div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{a.what.malbecStages}</p>
            </Block>

            <Block title={a.heads.powerLaw} headline={a.powerLaw.headline}>
              <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.powerLaw.body.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8"><DotGrid groups={a.powerLaw.groups} annotation={a.powerLaw.annotation} title={a.powerLaw.chartTitle} /></div>
              <p className="mt-3 text-xs text-muted">{a.powerLaw.caption}</p>
              <h3 className="display mt-12 text-xl text-heading">{a.powerLaw.curves.title}</h3>
              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <LongTail t={a.powerLaw.curves.tail} />
                <JCurve t={a.powerLaw.curves.j} />
              </div>
              <p className="mt-3 text-xs text-muted">{a.powerLaw.curves.illustrative}</p>
              <Sources label={src}>{a.powerLaw.source}</Sources>
            </Block>

            <Block title={a.heads.risks} headline={a.risks.headline}>
              <p className="mt-4 max-w-3xl leading-relaxed text-ink/85">{a.risks.intro}</p>
              <ul className="mt-7 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {a.risks.items.map((r) => (
                  <li key={r.title} className="bg-paper p-5">
                    <h4 className="font-display text-lg text-accent">{r.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-3xl leading-relaxed text-ink/85">{a.risks.closing}</p>
            </Block>

            <Block title={a.heads.mitigation} headline={a.mitigation.headline} headlineEm={a.mitigation.headlineEm}>
              <p className="mt-4 max-w-3xl leading-relaxed text-ink/85">{a.mitigation.intro}</p>
              <div className="mt-7 overflow-x-auto rounded-xl border border-line bg-paper">
                <table className="w-full min-w-[44rem] text-left text-sm">
                  <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold-deep">
                    <tr>{a.mitigation.head.map((h, i) => <th key={h} scope="col" className={`px-5 py-3 font-medium ${i === 2 ? "bg-sand/70" : ""}`}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {a.mitigation.rows.map(([tool, how, us]) => (
                      <tr key={tool} className="border-b border-line/70 align-top last:border-0">
                        <th scope="row" className="px-5 py-4 font-display text-base font-normal text-heading">{tool}</th>
                        <td className="px-5 py-4 leading-relaxed text-muted">{how}</td>
                        <td className="bg-sand/40 px-5 py-4 leading-relaxed text-ink">{us}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block title={a.heads.delivered} headline={a.delivered.headline}>
              <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.delivered.body.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8">
                <GroupedBars title={a.delivered.chartTitle} horizons={a.delivered.horizons} series={a.delivered.series} pick={a.delivered.chartHorizons} tableLabel={a.delivered.tableLabel} decimal={c.locale === "es" ? "," : "."} />
              </div>
              <p className="mt-3 rounded-md bg-sand/60 px-4 py-3 text-sm text-ink">{a.delivered.caveat}</p>
              <Sources label={src}>{a.delivered.source}</Sources>
              <div className="mt-8"><StatBand items={a.delivered.tiles} /></div>
            </Block>

            <Block title={a.heads.economy} headline={a.economy.headline}>
              <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.economy.body.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8"><StatBand cols={4} items={a.economy.tiles.map((t) => ({ value: t.value, label: t.label, note: t.note }))} /></div>
              <ol className="mt-8 grid gap-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                <li className="rounded-xl border border-line bg-paper p-5"><p className="font-display text-3xl text-accent">{a.economy.timeline[0].year}</p><p className="mt-1 text-sm text-muted">{a.economy.timeline[0].text}</p></li>
                <li aria-hidden className="hidden h-px bg-gold-deep/40 sm:block" />
                <li className="rounded-xl border border-line bg-paper p-5"><p className="font-display text-3xl text-accent">{a.economy.timeline[1].year}</p><p className="mt-1 text-sm text-muted">{a.economy.timeline[1].text}</p></li>
              </ol>
            </Block>

            <section className="quiet rounded-xl bg-wine-950 p-8 text-cream sm:p-10">
              <h2 className="display text-3xl">{a.bridge.headline}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-cream/85">{a.bridge.body}</p>
            </section>

            <AnnexEnd disclaimer={c.annexDisclaimer} title={c.ui.shell.disclaimerTitle} next={{ href: c.annexNav.items[1].href, label: a.bridge.cta }} />
          </>
        );
      }}
    </LpPage>
  );
}

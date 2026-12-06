import { Chain, ExportMixChart, PriceBars } from "@/components/figures";
import { Block, LpPage, lpMetadata, Sources, StatBand } from "@/components/lp/shell";
import { coInvestors } from "@/content/portfolio";

export const generateMetadata = lpMetadata("opportunity");

export default function Opportunity() {
  return (
    <LpPage slug="opportunity" number="02">
      {(_viewer, c) => {
        const { access, acquirers, chain, chainSource, ecosystem, gap, signals, signalsSource, mirror, talent, israelEngine, physicalAiTheme } = c;
        const t = c.ui.opportunity;
        const src = c.ui.shell.sources;
        return (
          <>
      <section aria-labelledby="access-title" className="band rounded-xl bg-wine-950 p-8 text-cream sm:p-12">
        <p className="eyebrow !text-gold">{t.edge}</p>
        <h2 id="access-title" className="display mt-3 text-6xl sm:text-7xl">{t.access}<span className="text-gold">.</span></h2>
        <p className="mt-6 max-w-3xl font-display text-xl leading-relaxed text-cream/90 sm:text-2xl">{access.line}</p>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-xl bg-cream/10 md:grid-cols-2 lg:grid-cols-3">
          {access.advantages.map((a, i) => (
            <li key={a.title} className="bg-wine-950 p-6 md:last:col-span-2">
              <p className="text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-xl">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">{a.text}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-8 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-4">
          {access.proof.map((p) => (
            <div key={p.label}>
              <dd className="font-display text-3xl text-gold">{p.value}</dd>
              <dt className="mt-1 text-sm text-cream/75">{p.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Block title={t.alongside} note={t.alongsideNote}>
        <p className="font-display text-xl leading-relaxed text-heading">
          {coInvestors.map((n, i) => (
            <span key={n}>{n}{i < coInvestors.length - 1 && <span className="mx-2 text-gold-deep">·</span>}</span>
          ))}
        </p>
      </Block>

      <Block title={israelEngine.title} note={israelEngine.intro}>
        <StatBand cols={4} items={israelEngine.stats} />
        <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          {israelEngine.points.map((p) => (
            <li key={p.title} className="bg-paper p-6">
              <h3 className="font-display text-lg text-heading">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
        <Sources label={src}>{israelEngine.source}</Sources>
      </Block>

      <Block title={physicalAiTheme.title} note={physicalAiTheme.text}>
        <div className="overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{physicalAiTheme.head.map((h) => <th key={h} scope="col" className="px-5 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {physicalAiTheme.rows.map((r) => (
                <tr key={r.sector} className="border-b border-line/70 last:border-0">
                  <th scope="row" className="px-5 py-4 font-display text-base font-normal text-heading">{r.sector}</th>
                  <td className="px-5 py-4 text-muted">{r.how}</td>
                  <td className="px-5 py-4 font-medium text-accent">{r.companies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block title={t.argument}>
        <Chain steps={chain} />
        <Sources label={src}>{chainSource}</Sources>
      </Block>

      <Block title={t.mirror}>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <ExportMixChart bars={mirror.bars} labels={c.ui.figures} />
          <ul className="space-y-6">
            {mirror.points.map((p) => (
              <li key={p.title}>
                <h3 className="font-display text-lg text-heading">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 font-display text-xl italic text-accent">{mirror.line}</p>
        <Sources label={src}>{mirror.source}</Sources>
      </Block>

      <Block title={t.talent} note={t.talentNote}>
        <StatBand cols={4} items={talent.stats.map((s) => ({ value: s.value, label: s.label, note: s.source }))} />
        <h3 className="mt-10 font-display text-xl text-heading">{t.engine}</h3>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {talent.engine.map((e) => (
            <li key={e.title} className="bg-paper p-6">
              <p className="font-display text-lg text-heading">{e.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{e.text}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 font-display text-xl text-heading">{t.proof}</h3>
        <ul className="mt-4 font-display text-xl leading-relaxed text-accent flex flex-wrap gap-x-3">
          {talent.proof.map((n, i) => (
            <li key={n}>{n}{i < talent.proof.length - 1 && <span aria-hidden className="ml-3 text-gold-deep">·</span>}</li>
          ))}
        </ul>
        <p className="mt-6 quiet rounded-xl bg-wine-950 p-6 font-display text-xl italic text-cream">{talent.line}</p>
      </Block>

      <Block title={t.ecosystem}>
        <StatBand cols={4} items={ecosystem.stats} />
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-paper p-7">
            <h3 className="eyebrow">{t.seedPrice}</h3>
            <div className="mt-6">
              <PriceBars
                items={[
                  { label: t.priceLabels[0], text: c.locale === "es" ? "~US$3M" : "~$3M", scale: 0.25, tone: "wine" },
                  { label: t.priceLabels[1], text: c.locale === "es" ? "~US$8M" : "~$8M", scale: 0.66, tone: "gold" },
                  { label: t.priceLabels[2], text: c.locale === "es" ? "US$12M+" : "$12M+", scale: 1, tone: "muted" },
                ]}
              />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7">
            <h3 className="eyebrow">{t.meaning}</h3>
            <p className="mt-4 leading-relaxed text-ink/85">{ecosystem.takeaway}</p>
          </div>
        </div>
        <Sources label={src}>{ecosystem.source}</Sources>
      </Block>

      <Block title={t.signal}>
        <ul className="grid gap-4 md:grid-cols-2">
          {signals.map((s) => (
            <li key={s.title} className={`rounded-xl p-7 ${s.highlight ? "quiet border-l-2 border-accent bg-wine-950 text-cream" : "quiet bg-wine-950 text-cream"}`}>
              <h3 className="font-display text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">{s.body}</p>
            </li>
          ))}
        </ul>
        <Sources label={src}>{signalsSource}</Sources>
      </Block>

      <Block title={t.gapTitle}>
        <div className="grid gap-4 md:grid-cols-2">
          {([[t.israelMarket, gap.israel, true], [t.argentinaMarket, gap.argentina, false]] as const).map(([title, rows, dark]) => (
            <section key={title} className={`rounded-xl p-7 ${dark ? "quiet border-t-2 border-data-1 bg-il-tint text-cream" : "border-t-2 border-data-2 bg-ar-tint"}`}>
              <h3 className={`eyebrow ${dark ? "!text-gold" : "!text-ar-deep"}`}>{title}</h3>
              <dl className="mt-6 space-y-5">
                {rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4">
                    <dd className={`font-display text-3xl ${dark ? "text-cream" : "text-heading"}`}>{r.value}</dd>
                    <dt className={`text-sm leading-relaxed ${dark ? "text-cream/75" : "text-muted"}`}>{r.label}</dt>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="quiet mt-4 rounded-xl bg-wine-950 p-7 text-cream">
          <p className="font-display text-2xl">{gap.line}</p>
          <p className="mt-2 leading-relaxed text-cream/85">{gap.body}</p>
        </div>
        <Sources label={src}>{gap.source}</Sources>
      </Block>

      <Block title={t.whoBuys}>
        <div className="overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{t.whoBuysHead.map((h, i) => <th key={i} scope="col" className="px-5 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {acquirers.map((a) => (
                <tr key={a.company} className="border-b border-line/70 last:border-0">
                  <th scope="row" className="px-5 py-4 font-display text-lg font-normal text-heading">{a.company}</th>
                  <td className="px-5 py-4">{a.buyer}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-display text-lg text-accent">{a.value}</td>
                  <td className="px-5 py-4 text-muted">{a.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/85">{t.whoBuysNote}</p>
      </Block>
          </>
        );
      }}
    </LpPage>
  );
}

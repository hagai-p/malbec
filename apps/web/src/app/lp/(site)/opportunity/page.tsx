import Link from "next/link";
import { PriceBars } from "@/components/figures";
import { Block, LpPage, lpMetadata, Sources, StatBand } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("opportunity");

/** The market evidence, in five sections: the gap, the talent, the entry price, capital moving, exits. */
export default function Opportunity() {
  return (
    <LpPage slug="opportunity">
      {(_viewer, c) => {
        const { acquirers, ecosystem, gap, signals, signalsSource, talent, israelEngine } = c;
        const t = c.ui.opportunity;
        const src = c.ui.shell.sources;
        return (
          <>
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

      <Block title={t.talent} note={t.talentNote}>
        <div className="grid gap-4 md:grid-cols-2">
          {([[t.talentIsrael, israelEngine.stats, true], [t.talentArgentina, talent.stats, false]] as const).map(([name, stats, il]) => (
            <section key={name} className={`rounded-xl p-7 ${il ? "border-t-2 border-data-1 bg-il-tint" : "border-t-2 border-data-2 bg-ar-tint"}`}>
              <h3 className={`eyebrow ${il ? "!text-gold-deep" : "!text-ar-deep"}`}>{name}</h3>
              <dl className="mt-6 space-y-5">
                {stats.map((r) => (
                  <div key={r.label} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4">
                    <dd className="font-display text-2xl text-heading">{r.value}</dd>
                    <dt className="text-sm leading-relaxed text-muted">{r.label}</dt>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <h3 className="mt-8 font-display text-xl text-heading">{t.proof}</h3>
        <ul className="mt-3 flex flex-wrap gap-x-3 font-display text-xl leading-relaxed text-accent">
          {talent.proof.map((n, i) => (
            <li key={n}>{n}{i < talent.proof.length - 1 && <span aria-hidden className="ml-3 text-gold-deep">·</span>}</li>
          ))}
        </ul>
        <Sources label={src}>{israelEngine.source}</Sources>
      </Block>

      <Block title={t.entryPrice}>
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

      <p className="rounded-xl bg-tint p-5 text-sm leading-relaxed text-ink/85">
        {t.deeper}{" "}
        <Link href="/lp/annex/venture-capital" prefetch={false} className="text-accent underline underline-offset-4">{t.deeperLinks[0]}</Link>
        {" · "}
        <Link href="/lp/annex/israel-argentina" prefetch={false} className="text-accent underline underline-offset-4">{t.deeperLinks[1]}</Link>
      </p>
          </>
        );
      }}
    </LpPage>
  );
}

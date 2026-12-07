import { Bubbles, Timeline } from "@/components/figures";
import { Block, LpPage, lpMetadata } from "@/components/lp/shell";
import { coInvestors } from "@/content/portfolio";

export const generateMetadata = lpMetadata("strategy");

export default function Strategy() {
  return (
    <LpPage slug="strategy">
      {(_viewer, c) => {
        const { access, afterTheCheque, communities, construction, israeliValue, processTimeline, sourcingNetwork, vehiclePillars, whyThroughMalbec, sectors } = c;
        const o = c.ui.opportunity;
        const t = c.ui.strategy;
        return (
          <>
      <Block title={t.vehicle}>
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <ul className="space-y-7">
            {vehiclePillars.map((p) => (
              <li key={p.title} className="border-l-2 border-gold-deep pl-5">
                <h3 className="font-display text-xl text-heading">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
          <aside className="band rounded-xl bg-wine-950 p-7 text-cream">
            <h3 className="eyebrow !text-gold">{t.why}</h3>
            <dl className="mt-6 space-y-5">
              {whyThroughMalbec.map((w) => (
                <div key={w.title}>
                  <dt className="font-display text-lg">{w.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-cream/75">{w.text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <h3 className="mt-10 font-display text-xl text-heading">{t.where}</h3>
        <div className="mt-4">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {sectors.core.map((s) => (
            <li key={s.name} className="bg-paper p-6">
              <h3 className="font-display text-xl text-heading">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">{t.opportunistic} {sectors.opportunistic.join(` ${t.and} `)}.</p>
        <p className="mt-2 text-sm font-medium text-ink">{t.physicalLine}</p>
        </div>
      </Block>

      <Block title={t.edgeTitle} note={access.line}>
        <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {access.advantages.map((a, i) => (
            <li key={a.title} className={`p-6 ${"highlight" in a && a.highlight ? "bg-red-tint" : "bg-paper"}`}>
              <p className="text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-lg text-heading">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-8 font-display text-xl text-heading">{o.alongside}</h3>
        <p className="mt-3 font-display text-lg leading-relaxed text-heading">
          {coInvestors.map((n, i) => (
            <span key={n}>{n}{i < coInvestors.length - 1 && <span className="mx-2 text-gold-deep">·</span>}</span>
          ))}
        </p>
      </Block>

      <Block title={t.bring} note={israeliValue.note}>
        <h3 className="font-display text-xl text-heading">{israeliValue.title}</h3>
        <div className="mt-4">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {israeliValue.items.map((v) => (
            <li key={v.title} className="bg-paper p-6 odd:last:sm:col-span-2 lg:odd:last:col-span-1 lg:[&:nth-child(3n+2)]:last:col-span-2">
              <h3 className="font-display text-lg text-heading">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
        </div>
        <h3 className="mt-10 font-display text-xl text-heading">{communities.title}</h3>
        <p className="mt-2 max-w-2xl text-muted">{communities.note}</p>
        <div className="mt-4">
        <ul className="grid gap-4 md:grid-cols-3">
          {communities.items.map((c) => (
            <li key={c.title} className="quiet rounded-xl bg-wine-900 p-6 text-cream">
              <h3 className="font-display text-xl">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">{c.text}</p>
            </li>
          ))}
        </ul>
        </div>
      </Block>

      <Block title={t.sourcingProcess} note={t.processNote}>
        <Bubbles items={sourcingNetwork} centre="Tel Aviv · Buenos Aires" />
        <h3 className="mt-10 font-display text-xl text-heading">{t.processSub}</h3>
        <div className="mt-5">
        <Timeline steps={processTimeline} />
        </div>
      </Block>

      <Block title={t.construction}>
        <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {construction.map((f) => (
            <div key={f.label} className="bg-paper p-6">
              <dt className="eyebrow">{f.label}</dt>
              {f.rows ? (
                <dd className="mt-3 space-y-2">
                  {f.rows.map(([who, v]) => (
                    <div key={who} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 border-b border-line/70 pb-2 last:border-0 last:pb-0">
                      <span className="text-xs text-muted">{who}</span>
                      <span className="font-display text-lg leading-snug text-heading">{v}</span>
                    </div>
                  ))}
                </dd>
              ) : (
                <dd className="mt-3 font-display text-xl leading-snug text-heading">{f.value}</dd>
              )}
              {f.note && <dd className="mt-2 text-sm text-muted">{f.note}</dd>}
            </div>
          ))}
        </dl>
      </Block>

      <Block title={t.cheque}>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {afterTheCheque.map((a) => (
            <li key={a} className="flex gap-3 border-t border-line py-4 text-ink/85">
              <span aria-hidden className="text-gold-deep">◆</span>{a}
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

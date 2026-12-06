import Link from "next/link";
import { Quote } from "@/components/figures";
import { Flag } from "@/components/lp/flag";
import { Block, LpPage, lpMetadata, StatBand } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("for-lps");

export default function ForLps() {
  return (
    <LpPage slug="for-lps" number="09">
      {(_viewer, c) => {
        const t = c.ui.forLps;
        const { investorBase, lpValue, quotes } = c;
        return (
          <>
            <Block title={t.get}>
              <ol className="divide-y divide-line border-y border-line">
                {lpValue.map((v, i) => (
                  <li key={v} className="flex gap-5 py-5">
                    <span className="font-display text-lg italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-lg leading-relaxed text-ink/85">{v}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block title={t.coinvest} note={t.coinvestNote}>{null}</Block>

            <Block title={t.reporting} note={t.reportingNote}>
              <ul className="grid gap-4 sm:grid-cols-3">
                {t.cards.map(([title, d, h]) => (
                  <li key={h}>
                    <Link href={h} prefetch={false} className="block h-full rounded-xl border border-line bg-paper p-6 hover:border-accent">
                      <p className="font-display text-xl text-heading">{title} →</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t.already} note={investorBase.intro}>
              <StatBand band items={investorBase.stats} />
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm uppercase tracking-[0.16em] text-muted">
                {investorBase.countries.map((name, i) => (
                  <li key={name} className="flex items-center gap-2"><Flag code={investorBase.flags[i]} />{name}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">{investorBase.note}</p>
              {!quotes.lp.pending && <div className="mt-8"><Quote {...quotes.lp} /></div>}
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

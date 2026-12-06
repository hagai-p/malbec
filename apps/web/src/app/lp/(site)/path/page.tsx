import { Block, LpPage, lpMetadata } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("path");

export default function Path() {
  return (
    <LpPage slug="path" number="04">
      {(_viewer, c) => {
        const t = c.ui.path;
        return (
          <Block title={t.stages}>
            <ol className="space-y-5">
              {c.vehicles.map((v, i) => (
                <li key={v.key} className={`grid gap-6 rounded-xl border p-7 md:grid-cols-[12rem_1fr] ${v.open ? "border-line bg-paper" : "border-dashed border-line"}`}>
                  <div>
                    <p className="font-display text-sm italic text-gold-deep">{t.stage} {i + 1}</p>
                    <p className="mt-1 font-display text-2xl text-heading">{v.name}</p>
                    {v.subtitle && <p className="text-sm text-muted">({v.subtitle})</p>}
                    <p className="font-display text-5xl text-accent">{v.size}</p>
                    <p className={`mt-3 inline-block rounded-full px-3 py-1 text-xs uppercase tracking-[0.15em] ${v.open ? "bg-wine-900 text-white" : "bg-sand text-muted"}`}>{v.status}</p>
                  </div>
                  <div className="space-y-4 leading-relaxed">
                    <p className="text-lg text-ink/85">{v.summary}</p>
                    <p className="text-muted"><span className="eyebrow-muted mr-3">{t.proves}</span>{v.proves}</p>
                    {v.structure && <p className="text-muted"><span className="eyebrow-muted mr-3">{t.structure}</span>{v.structure}</p>}
                    {(v.cheque || v.companies) && (
                      <dl className="grid gap-4 border-t border-line pt-4 text-sm sm:grid-cols-3">
                        {v.companies && <div><dt className="eyebrow-muted">{t.portfolio}</dt><dd className="mt-1 text-ink">{v.companies}</dd></div>}
                        {v.cheque && <div><dt className="eyebrow-muted">{t.firstCheque}</dt><dd className="mt-1 text-ink">{v.cheque}</dd></div>}
                        {v.followOn && <div><dt className="eyebrow-muted">{t.followOn}</dt><dd className="mt-1 text-ink">{v.followOn}</dd></div>}
                      </dl>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-3xl rounded-xl bg-tint p-5 text-sm leading-relaxed text-ink/85">{t.math}</p>
          </Block>
        );
      }}
    </LpPage>
  );
}

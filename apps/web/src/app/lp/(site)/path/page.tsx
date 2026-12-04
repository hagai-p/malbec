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
                <li key={v.key} className={`grid gap-6 rounded-xl border p-7 md:grid-cols-[12rem_1fr] ${v.open ? "border-accent/30 bg-paper" : "border-dashed border-line"}`}>
                  <div>
                    <p className="font-display text-sm italic text-gold-deep">{t.stage} {i + 1}</p>
                    <p className="mt-1 font-display text-2xl text-heading">{v.name}</p>
                    <p className="font-display text-5xl text-accent">{v.size}</p>
                    <p className={`mt-3 inline-block rounded-full px-3 py-1 text-xs uppercase tracking-[0.15em] ${v.open ? "bg-wine-800 text-cream" : "bg-sand text-muted"}`}>{v.status}</p>
                  </div>
                  <div className="space-y-4 leading-relaxed">
                    <p className="text-lg text-ink/85">{v.summary}</p>
                    <p className="text-muted"><span className="eyebrow mr-3">{t.proves}</span>{v.proves}</p>
                    {v.open && <p className="text-muted"><span className="eyebrow mr-3">{t.firstCheque}</span>{v.key === "poc" ? t.pocCheque : t.fundCheque}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </Block>
        );
      }}
    </LpPage>
  );
}

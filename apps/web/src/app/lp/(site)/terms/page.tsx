import { Block, isTbc, LpPage, lpMetadata } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("terms");

export default function Terms() {
  return (
    <LpPage slug="terms" number="08">
      {(_viewer, c) => {
        const t = c.ui.terms;
        const open = c.vehicles.filter((v) => v.open);
        return (
          <>
            <Block title={t.open}>
              <div className="grid gap-6 md:grid-cols-2">
                {open.map((v) => (
                  <section key={v.key} className="rounded-xl border border-line bg-paper">
                    <header className="border-b border-line p-6">
                      <h3 className="font-display text-2xl text-heading">{v.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{v.summary}</p>
                    </header>
                    <dl>
                      {v.terms.map((r) => (
                        <div key={r.label} className="flex items-baseline justify-between gap-6 border-b border-line/70 px-6 py-4 last:border-0">
                          <dt className="text-sm text-muted">{r.label}</dt>
                          <dd className={`text-right font-display text-lg ${isTbc(r.value) ? "italic text-muted" : "text-heading"}`}>{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
              <p className="mt-5 rounded-xl border border-accent/25 bg-paper px-5 py-4 font-display text-lg text-heading">{c.termsNotes.founding}</p>
              <p className="mt-3 text-xs text-muted">{c.termsNotes.documents}</p>
            </Block>

            <Block title={t.common}>
              <dl className="divide-y divide-line border-y border-line">
                {t.commonRows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr]">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="font-display text-lg text-heading">{v}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

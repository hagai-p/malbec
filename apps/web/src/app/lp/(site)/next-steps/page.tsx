import { InterestForm } from "@/components/lp/forms";
import { Block, LpPage, lpMetadata } from "@/components/lp/shell";
import { site } from "@/content/site";

export const generateMetadata = lpMetadata("next-steps");

export default function NextSteps() {
  return (
    <LpPage slug="next-steps" number="12">
      {(viewer, c) => {
        const t = c.ui.nextSteps;
        // Submitted values stay English (checked on the server); the labels follow the language.
        const english = "interestRangeValues" in c ? (c.interestRangeValues as readonly string[]) : c.interestRanges;
        const ranges = english.map((value, i) => ({ value, label: c.interestRanges[i] ?? value }));
        return (
          <>
            <Block title={t.faq}>
              <div className="divide-y divide-line border-y border-line">
                {c.faq.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-display text-xl text-heading">
                      {f.q}
                      <span aria-hidden className="text-gold-deep transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </Block>

            <Block title={t.talk}>
              <div className="flex flex-wrap gap-4">
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.emailSubject)}`} className="btn-wine">{t.email}</a>
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="btn-ghost">{site.phone}</a>
              </div>
            </Block>

            {!viewer.guest && (
              <Block title={t.indicate} note={t.indicateNote}>
                <InterestForm ranges={ranges} text={t.form} />
              </Block>
            )}
          </>
        );
      }}
    </LpPage>
  );
}

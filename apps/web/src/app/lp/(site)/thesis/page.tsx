import Link from "next/link";
import { Chain } from "@/components/figures";
import { LpPage, lpMetadata, Sources } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("thesis");

/** One screen: four linked steps and the mandate. */
export default function Thesis() {
  return (
    <LpPage slug="thesis">
      {(_viewer, c) => {
        const t = c.ui.thesis;
        return (
          <>
            <Chain steps={t.cards} cols={4} />
            <section className="band grid gap-6 rounded-xl bg-wine-950 p-7 text-white sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <h2 className="display text-2xl sm:text-3xl">{t.mandateTitle}</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-white/80">{t.mandate}</p>
              </div>
              <ul className="flex flex-wrap gap-2 lg:justify-end">
                {t.themes.map((th) => (
                  <li key={th} className="rounded-md border border-white/25 px-3 py-2 text-sm">{th}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-xl border border-accent/15 bg-red-tint p-7 sm:p-8">
              <p className="eyebrow">{t.guidelineTitle}</p>
              <p className="mt-3 max-w-3xl font-display text-xl leading-snug text-heading">{t.guideline}</p>
              <p className="mt-3 text-sm text-ink/85">
                {t.guidelineExamples} <Link href="/lp/portfolio" prefetch={false} className="text-accent underline underline-offset-4">{c.lpNav.find((n) => n.href === "/lp/portfolio")?.label} →</Link>
              </p>
            </section>
            <Sources label={c.ui.shell.sources}>{t.source}</Sources>
          </>
        );
      }}
    </LpPage>
  );
}

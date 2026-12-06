import Link from "next/link";
import { TwoBrands } from "@/components/figures";
import { Block, LpPage, lpMetadata, StatBand } from "@/components/lp/shell";
import { site } from "@/content/site";

export const generateMetadata = lpMetadata("welcome");

export default function LpHome() {
  return (
    <LpPage slug="welcome" number="01">
      {(viewer, c) => {
        const t = c.ui.welcome;
        return (
          <>
            <section className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink/85">
              <p>{viewer.fullName ? `${viewer.fullName.split(" ")[0]},` : t.hello}</p>
              <p>{t.letter}</p>
              <p>
                {t.callPrefix}{" "}
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="text-accent underline">{site.phone}</a>.
              </p>
              <p className="font-display text-xl italic text-accent">{t.signature}</p>
            </section>

            <Block title={t.brandsTitle}>
              <TwoBrands brands={c.story.brands} line={c.story.brandsLine} />
              <div className="mt-8 grid gap-6 rounded-xl bg-wine-800 p-7 text-cream sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-9">
                <div className="text-center">
                  <p className="font-display text-5xl text-gold">{c.story.nameYear}</p>
                  <p className="mt-1 text-xs text-cream/70">{c.story.nameYearLabel}</p>
                </div>
                <div>
                  <p className="eyebrow !text-gold">{t.whyName}</p>
                  <p className="mt-3 text-lg leading-relaxed text-cream/90">{c.story.name}</p>
                  <p className="mt-3 font-display text-xl italic">{c.story.nameLine}</p>
                </div>
              </div>
            </Block>

            <Block title={t.fivePoints}>
              <ol className="divide-y divide-line border-y border-line">
                {c.execSummary.map((p, i) => (
                  <li key={p.lead} className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr]">
                    <span className="font-display text-xl italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-lg leading-relaxed text-ink/85">
                      <strong className="font-display font-medium text-heading">{p.lead}</strong> {p.text}
                    </p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block title={t.glance}>
              <StatBand items={c.glance} />
            </Block>

            <Block title={t.open}>
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {c.vehicles.map((v) => (
                  <li key={v.key} className={`rounded-xl border p-6 ${v.open ? "border-accent/30 bg-paper" : "border-dashed border-line"}`}>
                    <p className={`eyebrow ${v.open ? "" : "!text-muted"}`}>{v.status}</p>
                    <p className="mt-3 font-display text-2xl text-heading">{v.name}</p>
                    <p className="font-display text-4xl text-accent">{v.size}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{v.summary}</p>
                  </li>
                ))}
              </ul>
              {!viewer.guest && (
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/lp/next-steps" prefetch={false} className="btn-wine">{t.indicate}</Link>
                  <a href={`mailto:${site.email}`} className="btn-ghost">{t.talk}</a>
                </div>
              )}
            </Block>

            <Block title={t.inRoom}>
              <ol className="grid gap-x-10 sm:grid-cols-2">
                {c.lpNav.slice(1).map((n, i) => (
                  <li key={n.href} className="border-t border-line">
                    <Link href={n.href} prefetch={false} className="flex items-baseline gap-4 py-4 hover:text-accent">
                      <span className="font-display text-sm italic text-gold-deep">{String(i + 2).padStart(2, "0")}</span>
                      <span className="font-display text-lg">{n.label}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

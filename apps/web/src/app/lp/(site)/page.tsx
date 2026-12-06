import Link from "next/link";
import { TwoBrands } from "@/components/figures";
import { Block, LpPage, lpMetadata } from "@/components/lp/shell";
import { site } from "@/content/site";

export const generateMetadata = lpMetadata("welcome");

export default function LpHome() {
  return (
    <LpPage slug="welcome" number="01">
      {(viewer, c) => {
        const t = c.ui.welcome;
        const sections = c.lpNav.slice(1).map((n, i) => ({ ...n, tag: String(i + 2).padStart(2, "0") }));
        const annexes = c.annexNav.items.map((n, i) => ({ ...n, tag: `A${i + 1}` }));
        return (
          <>
            {/* The letter */}
            <section className="grid overflow-hidden rounded-xl border border-accent/15 bg-tint lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-5 p-8 text-lg leading-relaxed sm:p-10">
                <p className="font-display text-2xl text-heading">{viewer.fullName ? `${viewer.fullName.split(" ")[0]},` : t.hello}</p>
                <p className="text-ink/85">{t.letter}</p>
                <p className="text-ink/85">{t.callPrefix} <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="whitespace-nowrap text-accent underline">{site.phone}</a>.</p>
                <p className="font-display text-xl italic text-accent">{t.signature}</p>
              </div>
              <aside className="flex flex-col justify-between gap-6 border-t border-accent/15 bg-white/70 p-8 sm:p-10 lg:border-l lg:border-t-0">
                <div>
                  <p className="eyebrow">{t.contactLabel}</p>
                  <div className="mt-3 border-l-2 border-accent pl-4">
                    <p className="font-display text-2xl text-heading">{t.contactName}</p>
                    <p className="mt-1 text-sm text-muted">{t.contactRole}</p>
                    <p className="mt-3 text-sm"><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="text-ink hover:text-accent">{site.phone}</a></p>
                    <p className="text-sm"><a href={`mailto:${site.email}`} className="text-ink hover:text-accent">{site.email}</a></p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="btn-wine">{t.call}</a>
                  <a href={`mailto:${site.email}`} className="btn-ghost">{t.email}</a>
                </div>
              </aside>
            </section>

            {/* Where we stand */}
            <section aria-label={t.byNumbers}>
              <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {c.welcomeStats.map((s) => (
                  <div key={s.label} className="bg-paper p-6">
                    <dd className="whitespace-nowrap font-display text-3xl text-accent xl:text-4xl">{s.value}</dd>
                    <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </section>

            {/* Five points */}
            <Block title={t.fivePoints}>
              <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {c.execSummary.map((p, i) => (
                  <li key={p.lead} className={`rounded-xl border border-line bg-paper p-6 ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}>
                    <p className="font-display text-sm italic text-accent">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-2 font-display text-xl leading-snug text-heading">{p.lead}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                  </li>
                ))}
                <li className="flex flex-col justify-between gap-4 band rounded-xl bg-wine-950 p-6 text-cream">
                  <div>
                    <p className="font-display text-xl leading-snug">{t.open}</p>
                    <p className="mt-2 text-sm text-cream/80">{c.vehicles.filter((v) => v.open).map((v) => `${v.name} · ${v.size}`).join("  ·  ")}</p>
                  </div>
                  {!viewer.guest ? (
                    <div className="flex flex-wrap gap-3">
                      <Link href="/lp/next-steps" prefetch={false} className="rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-wine-950">{t.indicate}</Link>
                      <Link href="/lp/terms" prefetch={false} className="rounded-full border border-cream/40 px-5 py-2.5 text-sm font-medium">{c.lpNav.find((n) => n.href === "/lp/terms")?.label} →</Link>
                    </div>
                  ) : (
                    <Link href="/lp/terms" prefetch={false} className="text-sm underline decoration-cream/40">{c.lpNav.find((n) => n.href === "/lp/terms")?.label} →</Link>
                  )}
                </li>
              </ol>
            </Block>

            {/* The path */}
            <Block title={t.path}>
              <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <span aria-hidden className="absolute left-6 right-6 top-[2.15rem] hidden h-px bg-line lg:block" />
                {c.vehicles.map((v, i) => (
                  <li key={v.key} className="relative">
                    <span className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full font-display text-sm ${v.open ? "bg-wine-800 text-cream" : "border border-line bg-paper text-muted"}`}>{i + 1}</span>
                    <div className={`mt-4 rounded-xl p-5 ${v.open ? "border border-accent/30 bg-paper" : "border border-dashed border-line"}`}>
                      <p className={`eyebrow ${v.open ? "" : "!text-muted"}`}>{v.status}</p>
                      <p className="mt-2 font-display text-xl text-heading">{v.name}</p>
                      <p className="font-display text-3xl text-accent">{v.size}</p>
                      {v.cheque && <p className="mt-2 text-xs text-muted">{c.ui.path.firstCheque}: {v.cheque}</p>}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm"><Link href="/lp/path" prefetch={false} className="text-accent underline">{c.lpNav.find((n) => n.href === "/lp/path")?.label} →</Link></p>
            </Block>

            {/* Our story */}
            <Block title={t.brandsTitle}>
              <TwoBrands brands={c.story.brands} line={c.story.brandsLine} />
              <div className="mt-6 grid gap-6 quiet rounded-xl bg-wine-950 p-7 text-cream sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-9">
                <div className="text-center">
                  <p className="font-display text-6xl text-gold">{c.story.nameYear}</p>
                  <p className="mt-1 text-xs text-cream/70">{c.story.nameYearLabel}</p>
                </div>
                <div>
                  <p className="eyebrow !text-gold">{t.whyName}</p>
                  <p className="mt-3 text-lg leading-relaxed text-cream/90">{c.story.name}</p>
                  <p className="mt-3 font-display text-xl italic">{c.story.nameLine}</p>
                </div>
              </div>
            </Block>

            {/* In this room */}
            <Block title={t.inRoom}>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[...sections, ...annexes].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} prefetch={false} className="group flex h-full items-baseline gap-3 rounded-xl border border-line bg-paper px-5 py-4 transition-colors hover:border-accent">
                      <span className="w-6 font-display text-sm italic text-accent">{n.tag}</span>
                      <span className="flex-1 font-display text-lg text-heading">{n.label}</span>
                      <span aria-hidden className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">→</span>
                    </Link>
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

import Link from "next/link";
import { LpPage, lpMetadata } from "@/components/lp/shell";
import { site } from "@/content/site";

export const generateMetadata = lpMetadata("welcome");

export default function LpHome() {
  return (
    <LpPage slug="welcome">
      {(viewer, c) => {
        const t = c.ui.welcome;
        const label = (href: string) => c.lpNav.find((n) => n.href === href)?.label;
        return (
          <>
            {/* The letter */}
            <section className="grid overflow-hidden rounded-xl border border-line bg-tint lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-5 p-8 text-lg leading-relaxed sm:p-10">
                <p className="font-display text-2xl text-heading">{viewer.fullName ? `${viewer.fullName.split(" ")[0]},` : t.hello}</p>
                <p className="text-ink/85">{t.letter}</p>
                <p className="text-ink/85">{t.callPrefix} <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="whitespace-nowrap text-accent underline">{site.phone}</a>.</p>
                <p className="font-display text-xl italic text-accent">{t.signature}</p>
              </div>
              <aside className="flex flex-col justify-between gap-6 border-t border-line bg-white/70 p-8 sm:p-10 lg:border-l lg:border-t-0">
                <div>
                  <p className="eyebrow">{t.contactLabel}</p>
                  <div className="mt-3 border-l-2 border-gold-deep pl-4">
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

            {/* Where to go next */}
            <nav aria-label={t.inRoom} className="flex flex-wrap gap-3">
              <Link href="/lp/overview" prefetch={false} className="btn-wine">{label("/lp/overview")} →</Link>
              <Link href="/lp/terms" prefetch={false} className="btn-ghost">{label("/lp/terms")} →</Link>
              {!viewer.guest && <Link href="/lp/next-steps" prefetch={false} className="btn-ghost">{t.indicate} →</Link>}
            </nav>
          </>
        );
      }}
    </LpPage>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { JoinForm } from "@/components/lp/join-form";
import { LangSwitch } from "@/components/lp/lang-switch";
import { getLp } from "@/content/lp";
import { lpUi } from "@/content/lp/ui";
import { openLink } from "@/lib/access-link";
import { getLpLocale } from "@/lib/lp-locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: lpUi[await getLpLocale()].join.meta };
}

type Props = { params: Promise<{ code: string }> };

/** Registration through a shareable link (Admin → Access links). Nothing confidential is shown here. */
async function JoinBody({ params }: Props) {
  const locale = await getLpLocale();
  const { code } = await params;
  const link = await openLink(code);
  const ui = lpUi[locale];
  const t = ui.join;
  return (
    <main id="main" lang={locale} className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-wine-950 p-8 text-cream sm:p-14">
        <div>
          <Logo href="/lp/login" />
          <div className="mt-5"><LangSwitch current={locale} label={ui.shell.languages} tone="dark" /></div>
        </div>
        <div className="py-16">
          <p className="eyebrow !text-gold">{t.eyebrow}</p>
          <h1 className="display mt-5 text-4xl sm:text-5xl">{t.title} <em className="!text-gold">{t.em}</em></h1>
        </div>
        <p className="text-xs uppercase tracking-[0.22em] text-cream/50">Tel Aviv — Buenos Aires</p>
      </div>
      <div className="flex items-center p-8 sm:p-14">
        <div className="w-full max-w-md">
          {link ? (
            <>
              <h2 className="display text-3xl text-heading">{t.heading}</h2>
              <p className="mt-3 leading-relaxed text-muted">{t.intro.replace("14", String(link.accessDays))}</p>
              <div className="mt-8"><JoinForm code={code} t={t} terms={getLp(locale).confidentialityTerms} /></div>
            </>
          ) : (
            <p role="alert" className="rounded-xl border border-line bg-paper p-6 leading-relaxed text-ink">{t.closed}</p>
          )}
        </div>
      </div>
    </main>
  );
}

export default function Join(props: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-wine-950" />}>
      <JoinBody {...props} />
    </Suspense>
  );
}

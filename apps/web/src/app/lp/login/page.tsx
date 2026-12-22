import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { LoginForm } from "@/components/lp/forms";
import { LangSwitch } from "@/components/lp/lang-switch";
import { lpUi } from "@/content/lp/ui";
import { site } from "@/content/site";
import { getLpLocale } from "@/lib/lp-locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: lpUi[await getLpLocale()].login.meta };
}

type Props = { searchParams: Promise<{ error?: string }> };

/** Sign-in, in the language chosen with EN / ES (cookie). Nothing confidential here. */
async function LoginBody({ searchParams }: Props) {
  const locale = await getLpLocale();
  const ui = lpUi[locale];
  const t = ui.login;
  const { error } = await searchParams;
  return (
    <main id="main" lang={locale} className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-wine-950 p-8 text-cream sm:p-14">
        <div>
          <Logo href="/lp/login" />
          <div className="mt-5"><LangSwitch current={locale} label={ui.shell.languages} tone="dark" /></div>
        </div>
        <div className="py-16">
          <p className="eyebrow !text-gold">{t.eyebrow}</p>
          <h1 className="display mt-5 text-4xl sm:text-5xl">
            {t.title} <em className="!text-gold">{t.em}</em>
          </h1>
        </div>
        <p className="text-xs uppercase tracking-[0.22em] text-cream/50">Tel Aviv — Buenos Aires</p>
      </div>
      <div className="flex items-center p-8 sm:p-14">
        <div className="w-full max-w-md">
          <h2 className="display text-3xl text-heading">{t.heading}</h2>
          <p className="mt-3 leading-relaxed text-muted">{t.intro}</p>
          <p className="mt-3 leading-relaxed text-muted">{t.investors}</p>
          <p className="mt-3 leading-relaxed text-muted">{t.guests}</p>
          <div className="mt-8">
            {(error === "link" || error === "expired") && (
              <p role="alert" className="mb-6 rounded-md border border-danger/40 bg-paper px-4 py-3 text-sm text-accent">{error === "expired" ? t.expiredError : t.linkError}</p>
            )}
            <LoginForm text={t.form} />
          </div>
          <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
            {t.notInvited}{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline">{site.email}</a>{t.orVisit}{" "}
            <a href={site.publicUrl} className="text-accent underline">malbec.ventures</a>.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function Login(props: Props) {
  return (
    <Suspense fallback={<main id="main" className="min-h-dvh bg-wine-950 lg:w-1/2" />}>
      <LoginBody {...props} />
    </Suspense>
  );
}

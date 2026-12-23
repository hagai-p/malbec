import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { LangSwitch } from "@/components/lp/lang-switch";
import { getLp } from "@/content/lp";
import { lpUi } from "@/content/lp/ui";
import { requestExtension } from "@/lib/extension-actions";
import { signOut } from "@/lib/lp-actions";
import { getLpLocale } from "@/lib/lp-locale";
import { localPreview } from "@/lib/preview";
import { createSessionClient, supabaseConfigured } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: lpUi[await getLpLocale()].expired.meta };
}

/** Local design preview only: a made-up end date. */
const SAMPLE_END = "2026-12-01T00:00:00Z";

/** For a signed-in LP whose access has ended. Shows no fund material: the date, the terms and the request button. */
async function ExpiredBody() {
  const locale = await getLpLocale();
  const ui = lpUi[locale];
  const t = ui.expired;
  let endedAt = SAMPLE_END;
  let open = false;
  let declined = false;

  if (!localPreview) {
    if (!supabaseConfigured) redirect("/lp/login");
    const supabase = await createSessionClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/lp/login");
    const { data: p } = await supabase.from("profiles").select("status,access_expires_at").eq("id", user.id).maybeSingle();
    if (!p || p.status === "suspended") redirect("/lp/login");
    if (!p.access_expires_at || new Date(p.access_expires_at) > new Date()) redirect("/lp");
    endedAt = p.access_expires_at;
    const { data: requests } = await supabase.from("extension_requests")
      .select("decision,decided_at,requested_at").eq("user_id", user.id).order("requested_at", { ascending: false }).limit(1);
    const last = requests?.[0];
    open = Boolean(last && !last.decided_at);
    // A decline after the access ended stands; an older one does not block asking again.
    declined = Boolean(last?.decision === "declined" && last.decided_at && new Date(last.decided_at) > new Date(endedAt));
  }

  return (
    <main id="main" lang={locale} className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center px-6 py-16 text-center">
      <div className="flex justify-center"><Logo href="/lp/login" className="text-heading" /></div>
      <div className="mt-4 flex justify-center"><LangSwitch current={locale} label={ui.shell.languages} /></div>
      <h1 className="display mt-10 text-4xl text-heading">{t.title}</h1>
      <p className="mt-4 text-muted">{t.ended} {new Date(endedAt).toLocaleDateString(t.dateLocale, { day: "numeric", month: "long", year: "numeric" })}.</p>
      <p className="mt-4 leading-relaxed text-ink/85">{open ? t.waiting : declined ? t.declined : t.text}</p>
      <div className="mt-8 flex flex-col items-center gap-4">
        {!open && !declined && (
          <form action={requestExtension} className="flex w-full flex-col items-center gap-4">
            <div className="w-full rounded-xl border border-line bg-paper p-5 text-left">
              <p className="eyebrow">{t.termsTitle}</p>
              <ol className="mt-3 max-h-40 list-decimal space-y-2 overflow-y-auto pl-5 text-sm leading-relaxed text-ink/85">
                {getLp(locale).confidentialityTerms.map((x) => <li key={x}>{x}</li>)}
              </ol>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" name="accept_terms" required className="mt-1 accent-accent" />
                <span>{t.accept}</span>
              </label>
            </div>
            <button type="submit" className="btn-wine">{t.ask}</button>
            <p className="text-xs leading-relaxed text-muted">{t.privacy}</p>
          </form>
        )}
        <form action={signOut}><button type="submit" className="text-sm text-muted underline">{t.signOut}</button></form>
      </div>
    </main>
  );
}

export default function Expired() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ExpiredBody />
    </Suspense>
  );
}

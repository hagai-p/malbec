import type { Metadata } from "next";
import { Suspense } from "react";
import { isPreviewViewer, logActivity, requireLp, type Viewer } from "@/lib/auth";
import { signOut } from "@/lib/lp-actions";
import { getLpLocale } from "@/lib/lp-locale";
import { getLp, type Lp } from "@/content/lp";
import { trackGuest } from "@/lib/guest";
import { Logo } from "@/components/logo";
import { LangSwitch } from "./lang-switch";
import { LpNavLinks } from "./nav-links";
import { Tracker } from "@/components/analytics/tracker";

/** Frame shared by all LP pages. Holds nothing confidential: section names only. */
export function LpFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="border-b border-line bg-page text-ink lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <Suspense fallback={<div className="px-6 py-6"><Logo href="/lp" className="text-heading" /></div>}>
          <FrameNav />
        </Suspense>
      </aside>
      <div className="min-w-0">{children}</div>
      <Tracker site="lp" />
    </div>
  );
}

/** Logo, EN / ES, the section names in the chosen language, sign out. Reads the language cookie. */
async function FrameNav() {
  const { ui, lpNav, annexNav, locale } = getLp(await getLpLocale());
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-6 lg:block">
        <Logo href="/lp" className="text-heading" />
        <div className="lg:mt-5"><LangSwitch current={locale} label={ui.shell.languages} /></div>
        <p className="eyebrow hidden lg:mt-6 lg:block">{ui.shell.siteLabel}</p>
      </div>
      <LpNavLinks items={lpNav} annex={annexNav} />
      <form action={signOut} className="hidden px-6 py-6 lg:block">
        <button type="submit" className="text-xs uppercase tracking-[0.2em] text-muted hover:text-accent">
          {ui.shell.signOut}
        </button>
      </form>
    </>
  );
}

export type LpSlug = keyof Lp["ui"]["pages"];

/** Tab title in the visitor's language: `export const generateMetadata = lpMetadata("terms")`. */
export const lpMetadata = (slug: LpSlug) => async (): Promise<Metadata> => ({
  title: getLp(await getLpLocale()).ui.pages[slug].meta,
});

type PageProps = {
  slug: LpSlug;
  /** Only for pages outside the main menu order (the annexes: A1, A2, A3). */
  number?: string;
  children: (viewer: Viewer, c: Lp) => React.ReactNode | Promise<React.ReactNode>;
};

/** Every LP page renders through this: nothing inside is produced until the viewer is verified.
 *  The heading comes from ui.pages[slug]; the body gets the content in the visitor's language. */
export function LpPage(props: PageProps) {
  return (
    <Suspense fallback={<div className="px-6 py-24 text-sm text-muted sm:px-12">…</div>}>
      <Verified {...props} />
    </Suspense>
  );
}

async function Verified({ slug, number: fixed, children }: PageProps) {
  const viewer = await requireLp();
  if (viewer.guest) await trackGuest(viewer.email, "page_view", slug);
  else await logActivity(viewer.id, "page_view", slug);
  const c = getLp(await getLpLocale());
  const t = c.ui.shell;
  const head = c.ui.pages[slug] as { eyebrow: string; title: string; em?: string; lede?: string };
  const guest = t.guestBanner(viewer.fullName);
  // Next section, in menu order; the annexes carry their own closing link.
  const order = [...c.lpNav, ...c.annexNav.items];
  const here = slug === "welcome" ? "/lp" : `/lp/${slug}`;
  const at = order.findIndex((n) => n.href === here);
  const nextPage = !slug.startsWith("annex-") && at >= 0 ? order[at + 1] : undefined;
  // The page number follows the menu order, so moving a page in `lpNav` renumbers everything.
  const number = at < 0 ? fixed : at < c.lpNav.length ? String(at + 1).padStart(2, "0") : `A${at - c.lpNav.length + 1}`;
  return (
    <div lang={c.locale}>
      {viewer.guest ? (
        <p role="note" className="border-b border-line bg-paper px-6 py-2.5 text-center text-xs text-muted sm:px-12">
          {guest[0]}<strong className="font-medium text-ink">{guest[1]}</strong>{guest[2]}
        </p>
      ) : isPreviewViewer(viewer) ? (
        <p role="note" className="border-b border-line bg-paper px-6 py-2.5 text-center text-xs text-muted sm:px-12">{t.previewBanner}</p>
      ) : null}
      {viewer.portalAccess && (
        <p className="border-b border-line bg-paper px-6 py-2.5 text-sm sm:px-12">
          {t.investorBanner} <a href="/lp/portal" className="text-accent underline">{t.investorLink}</a>
        </p>
      )}
      <main id="main" className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:px-12 sm:pt-16">
        <p className="eyebrow">
          {number && <span className="mr-2 text-accent">{number} ·</span>}
          {head.eyebrow}
        </p>
        <h1 className="display mt-4 max-w-3xl text-4xl text-heading sm:text-5xl">
          {head.title}{head.em && <> <em>{head.em}</em></>}
        </h1>
        {head.lede && <p className="lede mt-6 max-w-2xl">{head.lede}</p>}
        {t.translationNote && <p className="mt-4 text-xs text-muted">{t.translationNote}</p>}
        <div className="mt-12 space-y-16">{await children(viewer, c)}</div>
      </main>
      {nextPage && (
        <p className="mx-auto max-w-5xl px-6 pb-12 sm:px-12">
          <a href={nextPage.href} className="group inline-flex items-baseline gap-3 rounded-xl border border-line bg-paper px-5 py-4 hover:border-accent">
            <span className="eyebrow">{t.nextLabel}</span>
            <span className="font-display text-lg text-heading">{nextPage.label}</span>
            <span aria-hidden className="text-muted group-hover:text-accent">→</span>
          </a>
        </p>
      )}
      <footer className="border-t border-line px-6 py-6 text-xs leading-relaxed text-muted sm:px-12">
        <p>
          {t.preparedFor} <strong className="font-medium text-ink">{viewer.fullName || viewer.email}</strong>
          {viewer.firm && <> ({viewer.firm})</>}. {t.footer}{" "}
          <a href="/lp/important-information" className="text-accent underline">{t.importantInformation}</a>
        </p>
        {viewer.role === "admin" && (
          <p className="mt-2">
            <a href="/lp/admin" className="text-accent underline">{t.admin}</a>
          </p>
        )}
      </footer>
    </div>
  );
}

/** `headlineEm`: a closing sentence shown in Malbec red after the headline. */
export function Block({ title, headline, headlineEm, children, note }: { title: string; headline?: string; headlineEm?: string; children: React.ReactNode; note?: string }) {
  return (
    <section>
      {headline ? (
        <>
          <p className="eyebrow">{title}</p>
          <h2 className="display mt-3 max-w-3xl text-2xl text-heading sm:text-3xl">{headline}{headlineEm && <> <em>{headlineEm}</em></>}</h2>
        </>
      ) : (
        <h2 className="display text-2xl text-heading sm:text-3xl">{title}</h2>
      )}
      {note && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{note}</p>}
      <div className="mt-7">{children}</div>
    </section>
  );
}

export function Facts({ items, cols = 4 }: { items: readonly { label: string; value: string; note?: string }[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 2 ? "sm:grid-cols-2" : cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4";
  return (
    <dl className={`grid gap-px overflow-hidden rounded-xl border border-line bg-line ${grid}`}>
      {items.map((f) => (
        <div key={f.label} className="bg-paper p-6">
          <dt className="eyebrow">{f.label}</dt>
          <dd className={`mt-3 font-display text-2xl ${isTbc(f.value) ? "italic text-muted" : "text-heading"}`}>{f.value}</dd>
          {f.note && <dd className="mt-1 text-sm text-muted">{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

/** Country label with its colour: blue dot for Israel, gold for Argentina, slate for anywhere else. */
export function Country({ name }: { name: string }) {
  const tone = /^Isr/i.test(name) ? "bg-data-1" : /^Arg/i.test(name) ? "bg-data-2" : "bg-data-3";
  return <span className="inline-flex items-center gap-1.5"><span aria-hidden className={`h-2 w-2 rounded-full ${tone}`} />{name}</span>;
}

/** Placeholder values (English or Spanish) are shown muted. */
export const isTbc = (v: string) => v === "To be confirmed" || v === "A confirmar";

/** Headline numbers: quiet pale tiles by default; `band` makes it the page's one deep-blue band. */
export function StatBand({ items, cols = 3, band = false, tone }: { items: readonly { value: string; label: string; note?: string }[]; cols?: 2 | 3 | 4; band?: boolean; tone?: "red" }) {
  const grid = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    // Dividers are outlines on each tile, and the list itself has the tile colour, so a row that is
    // not full (7 tiles in 4 columns) ends in plain band colour, never a grey hole.
    <dl className={`${band ? (tone === "red" ? "band band-red" : "band") : "quiet border border-wine-800"} grid overflow-hidden rounded-xl bg-wine-900 ${grid}`}>
      {items.map((s) => (
        <div key={s.label + s.value} className="bg-wine-900 p-6 text-cream outline outline-1 outline-wine-800/60">
          <dd className={`font-display ${isTbc(s.value) ? "text-xl italic text-cream/50" : "text-4xl text-gold"}`}>{s.value}</dd>
          <dt className="mt-3 text-sm leading-relaxed text-cream/85">{s.label}</dt>
          {s.note && <dd className="mt-1 text-xs text-cream/55">{s.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Sources({ children, label = "Sources:" }: { children: React.ReactNode; label?: string }) {
  return <p className="mt-3 text-xs leading-relaxed text-muted">{label} {children}</p>;
}

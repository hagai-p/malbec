import { Suspense } from "react";
import { isPreviewViewer, logActivity, requireLp, type Viewer } from "@/lib/auth";
import { signOut } from "@/lib/lp-actions";
import { lpNav } from "@/content/lp/fund";
import { Logo } from "@/components/logo";
import { LpNavLinks } from "./nav-links";
import { Tracker } from "@/components/analytics/tracker";

/** Frame shared by all LP pages. Holds nothing confidential: section names only. */
export function LpFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="border-b border-line bg-page text-ink lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-6 py-6 lg:block">
          <Logo href="/lp" className="text-heading" />
          <p className="eyebrow lg:mt-6">Investor site</p>
        </div>
        <Suspense>
          <LpNavLinks items={lpNav} />
        </Suspense>
        <form action={signOut} className="hidden px-6 py-6 lg:block">
          <button type="submit" className="text-xs uppercase tracking-[0.2em] text-muted hover:text-accent">
            Sign out
          </button>
        </form>
      </aside>
      <div className="min-w-0">{children}</div>
      <Tracker site="lp" />
    </div>
  );
}

type PageProps = {
  slug: string;
  number?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode | ((viewer: Viewer) => React.ReactNode);
};

/** Every LP page renders through this: nothing inside is produced until the viewer is verified. */
export function LpPage(props: PageProps) {
  return (
    <Suspense fallback={<div className="px-6 py-24 text-sm text-muted sm:px-12">Opening…</div>}>
      <Verified {...props} />
    </Suspense>
  );
}

async function Verified({ slug, number, eyebrow, title, lede, children }: PageProps) {
  const viewer = await requireLp();
  await logActivity(viewer.id, "page_view", slug);
  return (
    <>
      {viewer.guest ? (
        <p role="note" className="border-b border-line bg-paper px-6 py-2.5 text-center text-xs text-muted sm:px-12">
          Shared personally with <strong className="font-medium text-ink">{viewer.fullName}</strong> by Hagai Platin. Confidential: please don&apos;t share what you see here.
        </p>
      ) : isPreviewViewer(viewer) && (
        <p role="note" className="border-b border-line bg-paper px-6 py-2.5 text-center text-xs text-muted sm:px-12">
          Preview: this is the site as a sample investor sees it. Nothing here is saved or sent.
        </p>
      )}
      {viewer.portalAccess && (
        <p className="border-b border-line bg-paper px-6 py-2.5 text-sm sm:px-12">
          You are a Malbec investor. <a href="/lp/portal" className="text-accent underline">Go to your investor portal</a>
        </p>
      )}
      <main id="main" className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:px-12 sm:pt-16">
        <p className="eyebrow">
          {number && <span className="mr-2 text-accent">{number} ·</span>}
          {eyebrow}
        </p>
        <h1 className="display mt-4 max-w-3xl text-4xl text-heading sm:text-5xl">{title}</h1>
        {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
        <div className="mt-12 space-y-16">{typeof children === "function" ? children(viewer) : children}</div>
      </main>
      <footer className="border-t border-line px-6 py-6 text-xs leading-relaxed text-muted sm:px-12">
        <p>
          Confidential. Prepared for <strong className="font-medium text-ink">{viewer.fullName || viewer.email}</strong>
          {viewer.firm && <> ({viewer.firm})</>}. Not for distribution. This is not an offer to sell or a solicitation to
          buy any security; any offer is made only through the fund&apos;s offering documents.{" "}
          <a href="/lp/important-information" className="text-accent underline">Important information</a>
        </p>
        {viewer.role === "admin" && (
          <p className="mt-2">
            <a href="/lp/admin" className="text-accent underline">Admin</a>
          </p>
        )}
      </footer>
    </>
  );
}

export function Block({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <section>
      <h2 className="display text-2xl text-heading sm:text-3xl">{title}</h2>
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
          <dd className={`mt-3 font-display text-2xl ${f.value === "To be confirmed" ? "italic text-muted" : "text-heading"}`}>{f.value}</dd>
          {f.note && <dd className="mt-1 text-sm text-muted">{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

/** Dark band of headline numbers. */
export function StatBand({ items, cols = 3 }: { items: readonly { value: string; label: string; note?: string }[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <dl className={`grid gap-px overflow-hidden rounded-xl bg-wine-800/60 ${grid}`}>
      {items.map((s) => (
        <div key={s.label + s.value} className="bg-wine-900 p-6 text-cream">
          <dd className={`font-display ${s.value === "To be confirmed" ? "text-xl italic text-cream/50" : "text-4xl text-gold"}`}>{s.value}</dd>
          <dt className="mt-3 text-sm leading-relaxed text-cream/85">{s.label}</dt>
          {s.note && <dd className="mt-1 text-xs text-cream/55">{s.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Sources({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-xs leading-relaxed text-muted">Sources: {children}</p>;
}

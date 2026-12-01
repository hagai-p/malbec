import Link from "next/link";
import { Suspense } from "react";
import { isPreviewViewer, logActivity, requireInvestor, type Viewer } from "@/lib/auth";
import { signOut } from "@/lib/lp-actions";
import { Logo } from "@/components/logo";
import { PortalNavLinks } from "./portal-nav";
import { Tracker } from "@/components/analytics/tracker";

const portalNav = [
  { href: "/lp/portal", label: "My investment" },
  { href: "/lp/portal/documents", label: "My documents" },
] as const;

/** Frame of the investor portal. Holds nothing confidential: section names only. */
export function PortalFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 sm:px-12">
          <div className="flex items-baseline gap-4">
            <Logo href="/lp/portal" className="text-heading" />
            <span className="eyebrow">Investor portal</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Suspense>
              <PortalNavLinks items={portalNav} />
            </Suspense>
            <a href="/lp" className="text-muted hover:text-accent">Fund materials</a>
            <form action={signOut}>
              <button type="submit" className="text-muted hover:text-accent">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      {children}
      <Tracker site="lp" />
    </div>
  );
}

type PageProps = {
  slug: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: (viewer: Viewer) => React.ReactNode | Promise<React.ReactNode>;
};

/** Every portal page renders through this: nothing inside is produced until the investor is verified. */
export function PortalPage(props: PageProps) {
  return (
    <Suspense fallback={<div className="px-6 py-24 text-sm text-muted sm:px-12">Opening…</div>}>
      <Verified {...props} />
    </Suspense>
  );
}

async function Verified({ slug, title, lede, children }: PageProps) {
  const viewer = await requireInvestor();
  await logActivity(viewer.id, "page_view", `portal/${slug}`);
  return (
    <>
      {isPreviewViewer(viewer) && (
        <p role="note" className="border-b border-line bg-paper px-6 py-2.5 text-center text-xs text-muted sm:px-12">
          Preview: a sample investor with made-up figures. Nothing here is real, saved or sent.
        </p>
      )}
      <main id="main" className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:px-12 sm:pt-16">
        <p className="eyebrow">{viewer.fullName || viewer.email}{viewer.firm && ` · ${viewer.firm}`}</p>
        <h1 className="display mt-4 max-w-3xl text-4xl text-heading sm:text-5xl">{title}</h1>
        {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
        <div className="mt-12 space-y-16">{await children(viewer)}</div>
      </main>
      <footer className="border-t border-line px-6 py-6 text-xs leading-relaxed text-muted sm:px-12">
        <p className="mx-auto max-w-5xl">
          Confidential, for <strong className="font-medium text-ink">{viewer.fullName || viewer.email}</strong> only.
          Figures are unaudited and for information; your capital account statements and the fund documents prevail.
          Questions about your investment: write to Hagai.{" "}
          <a href="/lp/important-information" className="text-accent underline">Important information</a>
          {viewer.role === "admin" && <> · <Link href="/lp/admin/portal" prefetch={false} className="text-accent underline">Admin</Link></>}
        </p>
      </footer>
    </>
  );
}

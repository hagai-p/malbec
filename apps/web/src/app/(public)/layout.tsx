import { PostHogConsent } from "@/components/analytics/posthog";
import { Tracker } from "@/components/analytics/tracker";
import { VercelAnalytics } from "@/components/analytics/vercel";

/** Shared by the English and Spanish public pages; each page renders its own SiteFrame. */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-page text-ink">
      {children}
      <Tracker site="public" />
      <VercelAnalytics />
      <PostHogConsent />
    </div>
  );
}

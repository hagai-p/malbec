"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/** Vercel Web Analytics for the public site: cookie-free traffic counts. */
function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  const url = new URL(event.url);
  if (url.pathname.startsWith("/dd/") || url.pathname.startsWith("/lp")) return null;
  // keep only campaign tags from the query string
  for (const key of [...url.searchParams.keys()]) if (!key.startsWith("utm_")) url.searchParams.delete(key);
  return { ...event, url: url.toString() };
}

export function VercelAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}

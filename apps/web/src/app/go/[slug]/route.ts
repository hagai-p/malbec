import { NextResponse } from "next/server";
import { recordServerEvent } from "@/lib/analytics";
import { createAdminClient, supabaseConfigured } from "@/lib/supabase/server";

const SLUG = /^[a-z0-9][a-z0-9-]{0,47}$/;
const SAFE_PATH = /^\/($|[^/\\])/;

/**
 * Campaign short links: www.malbec.ventures/go/<slug> → the campaign's page with UTM tags.
 * Archived campaigns keep redirecting (the link may already be printed). Unknown links go home.
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const go = (url: URL) => {
    const res = NextResponse.redirect(url, 302);
    res.headers.set("Cache-Control", "no-store");
    res.headers.set("X-Robots-Tag", "noindex");
    return res;
  };
  const home = new URL("/", request.url);
  if (!SLUG.test(slug) || !supabaseConfigured) return go(home);

  // Read with the service role after validating the slug: visitors are anonymous.
  const { data } = await createAdminClient()
    .from("campaigns")
    .select("slug,channel,destination,utm_source,utm_medium")
    .eq("slug", slug)
    .maybeSingle();
  if (!data || !SAFE_PATH.test(data.destination)) return go(home);

  const dest = new URL(data.destination, request.url);
  dest.searchParams.set("utm_source", data.utm_source || data.channel);
  dest.searchParams.set("utm_medium", data.utm_medium || "short-link");
  dest.searchParams.set("utm_campaign", data.slug);
  await recordServerEvent(request, { kind: "campaign_open", path: `/go/${slug}`, target: slug });
  return go(dest);
}

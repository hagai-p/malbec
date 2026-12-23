import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { logActivity } from "@/lib/auth";
import { notifyAdmin } from "@/lib/email";
import { isPreviewHost } from "@/lib/preview";
import { createAdminClient, serviceConfigured, supabaseConfigured } from "@/lib/supabase/server";

/**
 * Step 2 of sign-in, posted by the Continue button on /lp/auth/confirm (never run on page load, so
 * email scanners that pre-open links cannot use up the token). Verifies the one-time token, sets the
 * session cookies on the response, and answers with a plain 303 redirect: the next page then loads as
 * an ordinary request.
 *
 * If the token was already used but this browser is in fact signed in (a double press of Continue,
 * or a resend while the first request was still running), the visitor goes in instead of seeing an error.
 */
export async function POST(request: NextRequest) {
  const to = (path: string) => NextResponse.redirect(new URL(path, request.url), 303);
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (isPreviewHost(host)) return to("/lp");

  const form = await request.formData();
  const token_hash = String(form.get("token_hash") ?? "");
  const type = String(form.get("type") ?? "");
  if (!supabaseConfigured || !token_hash || !["magiclink", "invite"].includes(type)) return to("/lp/login?error=link");

  const pending: { name: string; value: string; options: Parameters<NextResponse["cookies"]["set"]>[2] }[] = [];
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => list.forEach((c) => pending.push(c)),
    },
  });
  const finish = (res: NextResponse) => {
    pending.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  };

  const { data, error } = await supabase.auth.verifyOtp({ token_hash, type: type as "magiclink" | "invite" });
  let userId = data?.user?.id;
  if (error || !userId) {
    const { data: current } = await supabase.auth.getUser(); // already signed in by the first press?
    if (!current.user) return finish(to("/lp/login?error=link"));
    userId = current.user.id;
  } else {
    await logActivity(userId, "login");
  }

  let dest = "/lp";
  if (serviceConfigured) {
    const { data: p } = await createAdminClient()
      .from("profiles").update({ last_seen_at: new Date().toISOString() }).eq("id", userId)
      .select("status,portal_access,access_link_id,full_name,email").maybeSingle();
    // A person who registered through an access link becomes active now that the email is proven; the
    // database then starts their 14 days (migration 20261222000000_access_links).
    if (p?.status === "invited" && p.access_link_id) {
      const { error: aErr } = await createAdminClient().from("profiles").update({ status: "active" }).eq("id", userId).eq("status", "invited");
      if (aErr) console.error("[verify] could not activate:", aErr.message);
      else await notifyAdmin("New registration on the LP site", `${p.full_name} (${p.email}) confirmed their email and entered through an access link.`);
    }
    // Active investors land in their portal; prospects (and anyone still to attest) on the LP site.
    if (p?.status === "active" && p.portal_access) dest = "/lp/portal";
  }
  return finish(to(dest));
}

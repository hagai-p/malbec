import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { checkGuest, GUEST_COOKIE } from "@/lib/guest";
import { isOnlinePreview, isPreviewHost, localPreview, PREVIEW_COOKIE, previewKeyMatches } from "@/lib/preview";

const LP_HOSTS = new Set(["malbec.online", "www.malbec.online"]);
const PUBLIC_ORIGIN = "https://www.malbec.ventures";

/** LP paths reachable without a session. */
const OPEN_LP_PATHS = ["/lp/login", "/lp/auth", "/lp/join"];

export async function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const { pathname } = request.nextUrl;
  const isLpPath = pathname === "/lp" || pathname.startsWith("/lp/");

  const isLocal = host === "localhost" || host === "127.0.0.1";
  // Rewrite to an address no route matches, so Next renders its not-found page with a real 404.
  // (Rewriting to /_not-found serves the cached static page with status 200 on Vercel.)
  const notFound = () => NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });

  // LP and admin pages exist only on the LP domain (and on a developer's machine). Every other
  // address, including the public domain and Vercel's own *.vercel.app addresses, gets a 404.
  // Exception: the online preview (src/lib/preview.ts): protected Vercel address AND the preview key.
  if (isLpPath && isPreviewHost(host) && previewKeyMatches(request.nextUrl.searchParams.get("preview_key") ?? undefined)) {
    const clean = request.nextUrl.clone();
    clean.searchParams.delete("preview_key");
    const res = NextResponse.redirect(clean);
    res.cookies.set(PREVIEW_COOKIE, request.nextUrl.searchParams.get("preview_key")!, { httpOnly: true, secure: true, sameSite: "lax", path: "/lp", maxAge: 60 * 60 * 12 });
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }
  const onlinePreview = isOnlinePreview(host, request.cookies.get(PREVIEW_COOKIE)?.value);
  if (isLpPath && !LP_HOSTS.has(host) && !isLocal && !onlinePreview) return notFound();

  // The founder DD questionnaire needs the database, which is not connected yet.
  // Until it is, the links only work on a developer's machine.
  if (pathname.startsWith("/dd/") && !isLocal) return notFound();

  // The LP domain serves only the LP site; anything else belongs to the public site.
  if (LP_HOSTS.has(host) && !isLpPath) {
    if (pathname === "/") return NextResponse.redirect(new URL("/lp", request.url));
    return NextResponse.redirect(new URL(pathname + request.nextUrl.search, PUBLIC_ORIGIN));
  }

  if (!isLpPath) return NextResponse.next();

  // ---- LP paths: refresh the session and require one before anything is served.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const preview = localPreview || onlinePreview;
  const open = OPEN_LP_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));

  let response = NextResponse.next({ request });
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Cache-Control", "private, no-store");
  if (preview) return response;

  if (!url || !key) {
    return open ? response : NextResponse.redirect(new URL("/lp/login", request.url));
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
        response.headers.set("Cache-Control", "private, no-store");
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();

  // Guest (src/lib/guest.ts): no account, but an email on the live guest list, checked against the database.
  // Only reachable here on the LP domain or localhost: every other host was turned away above.
  if (!user && !open && (await checkGuest(request.cookies.get(GUEST_COOKIE)?.value))) return response;

  if (!user && !open) {
    const login = new URL("/lp/login", request.url);
    const redirect = NextResponse.redirect(login);
    redirect.headers.set("Cache-Control", "private, no-store");
    return redirect;
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|brand/|portfolio/|icon|opengraph-image|sitemap.xml|robots.txt).*)"],
};

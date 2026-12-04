import { NextResponse } from "next/server";
import { checkGuest, GUEST_COOKIE } from "@/lib/guest";

/** Opens a personal guest link: checks it, sets the guest cookie for /lp, then shows the fund materials.
 *  The proxy only lets this run on the LP domain (and localhost). */
export async function GET(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const guest = await checkGuest(token, true);
  const res = NextResponse.redirect(new URL(guest ? "/lp" : "/lp/login?error=guest", request.url));
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  if (guest) {
    const maxAge = Math.max(0, Math.floor((new Date(guest.expiresAt).getTime() - Date.now()) / 1000));
    res.cookies.set(GUEST_COOKIE, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/lp", maxAge });
  }
  return res;
}

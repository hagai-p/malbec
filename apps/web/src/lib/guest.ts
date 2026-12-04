/**
 * Personal guest links to the LP fund materials (partners, consultants). Not investors.
 *
 * - Link: https://www.malbec.online/lp/guest/<token>. Opening it sets an httpOnly cookie for /lp and
 *   shows the fund materials read-only, with the guest's name on every page.
 * - Works only where the LP site is served (malbec.online, localhost). Never on *.vercel.app.
 * - Only the SHA-256 of the token is stored; validity (expiry, revocation) is checked on every request
 *   through the `guest_link_check` database function, so revoking a link takes effect at once.
 * - A guest is treated like the preview's sample investor: nothing is written, logged or emailed for
 *   them, and they never see the investor portal, the admin, data-room files or any form.
 * Used by proxy.ts as well as server code, so it relies only on fetch and Web Crypto.
 */
export const GUEST_COOKIE = "lp_guest";
const TOKEN = /^[A-Za-z0-9_-]{43}$/;

export type Guest = { name: string; email: string; expiresAt: string };

export async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** 32 random bytes, base64url (43 characters). */
export function newGuestToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** The live guest link for this token, or null. `open` records that the link was opened. */
export async function checkGuest(token: string | undefined, open = false): Promise<Guest | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!token || !TOKEN.test(token) || !url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/guest_link_check`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_hash: await hashToken(token), p_open: open }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as { name: string; email: string; expires_at: string }[];
    const g = rows[0];
    return g ? { name: g.name, email: g.email, expiresAt: g.expires_at } : null;
  } catch {
    return null;
  }
}

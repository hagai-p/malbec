/**
 * Guest access to the LP fund materials (partners, consultants). Not investors.
 *
 * Chosen by Hagai (4 Dec 2026): a guest enters their email on the sign-in page and, if it is on the
 * guest list (Admin → Guest links: not revoked, not expired), goes straight in. No emailed code, so
 * anyone who knows a listed address can enter; each entry is counted and Hagai is notified.
 *
 * - The guest's email is kept in an httpOnly cookie for /lp and re-checked against the database on every
 *   request (proxy and page), so revoking or expiring a guest takes effect at once.
 * - Works only where the LP site is served (malbec.online, localhost). Never on *.vercel.app.
 * - A guest is treated like the preview's sample investor (no forms, no portal, admin or data-room files),
 *   except that their entries, page views and sign-outs are recorded in `guest_events` for the admin
 *   (Hagai's request, 4 Dec 2026). Every page tells them so.
 * Used by proxy.ts as well as server code, so it relies only on fetch.
 */
export const GUEST_COOKIE = "lp_guest";

export type Guest = { name: string; email: string; expiresAt: string };

/** The live guest with this email, or null. `open` records an entry. */
export async function checkGuest(email: string | undefined, open = false): Promise<Guest | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const e = (email ?? "").trim().toLowerCase();
  if (!e || e.length > 320 || !url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/guest_email_check`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_email: e, p_open: open }),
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

/** Records a guest's page view or sign-out (admin: Guests). Never throws. */
export async function trackGuest(email: string, kind: "page_view" | "sign_out", target = "") {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!email || !url || !key) return;
  try {
    await fetch(`${url}/rest/v1/rpc/guest_track`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_email: email, p_kind: kind, p_target: target.slice(0, 200) }),
      cache: "no-store",
    });
  } catch {
    // Recording must never break the page.
  }
}

import "server-only";
import { createSessionClient, supabaseConfigured } from "./supabase/server";

/** Admin reads of the guest list and guest activity, run as the signed-in admin (RLS confirms the role). */

export type GuestRow = {
  id: string; name: string; email: string; expires_at: string; revoked_at: string | null;
  created_at: string; last_used_at: string | null; opens: number;
};
export type GuestEvent = { id: number; guest_id: string; kind: "enter" | "page_view" | "sign_out"; target: string; created_at: string };
/** Page views after de-duplication, for counts. */
export const pageViews = (events: GuestEvent[]) => toVisits(events).reduce((n, v) => n + v.pages.length, 0);

export type Visit = {
  start: string; end: string; minutes: number; signedOut: boolean;
  pages: { slug: string; at: string }[];
};

/** A new visit starts at each entry, or after 30 minutes without activity. */
const GAP = 30 * 60_000;

export function toVisits(events: GuestEvent[]): Visit[] {
  const sorted = [...events].sort((a, b) => a.created_at.localeCompare(b.created_at));
  const visits: Visit[] = [];
  let cur: Visit | null = null;
  for (const e of sorted) {
    const t = new Date(e.created_at).getTime();
    if (!cur || e.kind === "enter" || cur.signedOut || t - new Date(cur.end).getTime() > GAP) {
      cur = { start: e.created_at, end: e.created_at, minutes: 0, signedOut: false, pages: [] };
      visits.push(cur);
    }
    cur.end = e.created_at;
    const last = cur.pages.at(-1);
    // A reload or re-render can log the same page twice within seconds: count it once.
    const repeat = last && last.slug === e.target && t - new Date(last.at).getTime() < 10_000;
    if (e.kind === "page_view" && !repeat) cur.pages.push({ slug: e.target, at: e.created_at });
    if (e.kind === "sign_out") cur.signedOut = true;
    cur.minutes = Math.round((new Date(cur.end).getTime() - new Date(cur.start).getTime()) / 60_000);
  }
  return visits.reverse(); // latest first
}

export async function listGuests(): Promise<{ guests: GuestRow[]; events: GuestEvent[] }> {
  if (!supabaseConfigured) return { guests: [], events: [] };
  const supabase = await createSessionClient();
  const [{ data: guests, error: e1 }, { data: events, error: e2 }] = await Promise.all([
    supabase.from("guest_links").select("id,name,email,expires_at,revoked_at,created_at,last_used_at,opens").order("name"),
    supabase.from("guest_events").select("id,guest_id,kind,target,created_at").order("created_at", { ascending: false }).limit(5000),
  ]);
  if (e1 || e2) console.error("[admin] guests:", (e1 ?? e2)?.message);
  return { guests: (guests ?? []) as GuestRow[], events: (events ?? []) as GuestEvent[] };
}

export async function getGuest(id: string) {
  if (!supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createSessionClient();
  const [{ data: guest }, { data: events }] = await Promise.all([
    supabase.from("guest_links").select("id,name,email,expires_at,revoked_at,created_at,last_used_at,opens").eq("id", id).maybeSingle(),
    supabase.from("guest_events").select("id,guest_id,kind,target,created_at").eq("guest_id", id).order("created_at", { ascending: false }).limit(5000),
  ]);
  return guest ? { guest: guest as GuestRow, events: (events ?? []) as GuestEvent[] } : null;
}

export const guestStatus = (g: GuestRow) => (g.revoked_at ? "revoked" : new Date(g.expires_at) <= new Date() ? "expired" : "active");

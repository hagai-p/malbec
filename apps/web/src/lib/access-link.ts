import "server-only";
import { createAdminClient, serviceConfigured } from "./supabase/server";

export type OpenLink = { id: string; label: string; accessDays: number; max: number };
const CODE = /^[A-Za-z0-9_-]{20,64}$/;

/**
 * The shareable access link behind a code (Admin → Access links), or null when it is unknown, revoked or
 * past its date. The service role is used here only to look up this one row by its secret code.
 */
export async function openLink(code: string): Promise<OpenLink | null> {
  if (!serviceConfigured || !CODE.test(code)) return null;
  const { data: l } = await createAdminClient()
    .from("access_links").select("id,label,access_days,max_registrations,expires_at,revoked_at").eq("code", code).maybeSingle();
  if (!l || l.revoked_at || (l.expires_at && new Date(l.expires_at) <= new Date())) return null;
  return { id: l.id, label: l.label, accessDays: l.access_days, max: l.max_registrations };
}

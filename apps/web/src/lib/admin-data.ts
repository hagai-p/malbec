import "server-only";
import { createSessionClient, supabaseConfigured } from "./supabase/server";

/** All reads run as the signed-in admin, so row-level security independently confirms the role. */
async function rows<T>(table: string, select: string, order: string, limit = 500): Promise<T[]> {
  if (!supabaseConfigured) return [];
  const supabase = await createSessionClient();
  const { data, error } = await supabase.from(table).select(select).order(order, { ascending: false }).limit(limit);
  if (error) console.error(`[admin] ${table}:`, error.message);
  return (data as T[]) ?? [];
}

export type Profile = { id: string; email: string; full_name: string; firm: string; country: string; investor_type: string; role: string; status: string; invited_at: string; last_seen_at: string | null; access_expires_at: string | null };
export type Activity = { id: number; kind: string; target: string; created_at: string; profiles: { full_name: string; email: string } | null };
export type DocRow = { id: string; title: string; category: string; published: boolean; created_at: string };
export type Pitch = { id: number; founder_name: string; founder_email: string; company_name: string; company_url: string; country: string; sector: string; stage: string; short_pitch: string; bridge: string; status: string; created_at: string };
export type Contact = { id: number; name: string; email: string; organisation: string; message: string; handled: boolean; created_at: string };
export type Interest = { id: number; vehicles: string[]; amount_range: string; note: string; created_at: string; profiles: { full_name: string; email: string; firm: string } | null };
export type DdRow = { id: string; founder_name: string; founder_email: string; company_name: string; created_at: string; expires_at: string; dd_submissions: { status: string; updated_at: string } | null };

export const listProfiles = () => rows<Profile>("profiles", "id,email,full_name,firm,country,investor_type,role,status,invited_at,last_seen_at,access_expires_at", "invited_at");
export const listActivity = () => rows<Activity>("activity_log", "id,kind,target,created_at,profiles(full_name,email)", "created_at", 300);
export const listAllDocuments = () => rows<DocRow>("documents", "id,title,category,published,created_at", "created_at");
export const listPitches = () => rows<Pitch>("founder_pitches", "*", "created_at");
export const listContacts = () => rows<Contact>("contact_messages", "*", "created_at");
export const listInterest = () => rows<Interest>("lp_interest", "id,vehicles,amount_range,note,created_at,profiles(full_name,email,firm)", "created_at");
export const listDd = () => rows<DdRow>("dd_invites", "id,founder_name,founder_email,company_name,created_at,expires_at,dd_submissions(status,updated_at)", "created_at");

export async function getDd(id: string) {
  if (!supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createSessionClient();
  const { data } = await supabase
    .from("dd_invites")
    .select("id,founder_name,founder_email,company_name,dd_submissions(answers,status,completed_at)")
    .eq("id", id)
    .maybeSingle();
  return data as { id: string; founder_name: string; founder_email: string; company_name: string; dd_submissions: { answers: Record<string, string>; status: string; completed_at: string | null } | null } | null;
}

export const fmt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";

// ---------------------------------------------------------------- analytics
export type PublicSummary = {
  totals: { visitors: number; views: number; conversions: number; converters: number; email_clicks: number; linkedin_clicks: number; portfolio_viewers: number; contact_viewers: number };
  weekly: { week: string; visitors: number; views: number; conversions: number }[];
  pages: { path: string; views: number; visitors: number; avg_seconds: number }[];
  sources: { source: string; visits: number; converted: number }[];
  countries: { country: string; visitors: number }[];
  devices: { device: string; visitors: number }[];
  clicks: { target: string; kind: string; clicks: number }[];
  campaigns: CampaignStats[];
};
export type CampaignStats = { slug: string; name: string; channel: string; destination: string; archived: boolean; created_at: string; opens: number; visits: number; converted: number };
export type LpSummary = {
  people: import("./engagement").LpPerson[];
  sections: { path: string; readers: number; seconds: number }[];
  documents: { title: string; readers: number; seconds: number; furthest_page: number | null; pages: number | null }[];
};
export type EventRow = { id: number; created_at: string; site: string; kind: string; path: string; target: string; value: number | null; visitor: string; user_id: string | null; referrer_host: string; utm_source: string; utm_medium: string; utm_campaign: string; country: string; device: string };

const sinceDays = (days: number) => (days > 0 ? new Date(Date.now() - days * 86_400_000).toISOString() : "2000-01-01T00:00:00Z");

async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T | null> {
  if (!supabaseConfigured) return null;
  const supabase = await createSessionClient();
  const { data, error } = await supabase.rpc(fn, args);
  if (error) console.error(`[admin] ${fn}:`, error.message);
  return (data as T) ?? null;
}

/** Public-site summary for the last `days` days (0 = all time). Runs as the admin: RLS applies. */
export const publicSummary = (days: number) => rpc<PublicSummary>("analytics_public", { since: sinceDays(days) });

export const lpSummary = async (days: number) => {
  const { engagement } = await import("@/content/analytics");
  return rpc<LpSummary>("analytics_lp", { since: sinceDays(days), window_days: engagement.windowDays });
};

/** Raw events for export, newest first. */
export async function listEvents(days: number, limit = 50_000): Promise<EventRow[]> {
  if (!supabaseConfigured) return [];
  const supabase = await createSessionClient();
  const { data, error } = await supabase
    .from("site_events")
    .select("id,created_at,site,kind,path,target,value,visitor,user_id,referrer_host,utm_source,utm_medium,utm_campaign,country,device")
    .gte("created_at", sinceDays(days))
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) console.error("[admin] site_events:", error.message);
  return (data as EventRow[]) ?? [];
}

/** One investor's profile and everything they did, oldest first. */
export async function personTimeline(id: string) {
  if (!supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createSessionClient();
  const [{ data: profile }, { data: acts }, { data: events }, { data: docs }] = await Promise.all([
    supabase.from("profiles").select("id,email,full_name,firm,country,status,invited_at,last_seen_at").eq("id", id).maybeSingle(),
    supabase.from("activity_log").select("kind,target,created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(1000),
    supabase.from("site_events").select("kind,path,target,value,created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(5000),
    supabase.from("documents").select("id,title"),
  ]);
  if (!profile) return null;
  return {
    profile: profile as Pick<Profile, "id" | "email" | "full_name" | "firm" | "country" | "status" | "invited_at" | "last_seen_at">,
    activity: (acts ?? []) as { kind: string; target: string; created_at: string }[],
    events: (events ?? []) as { kind: string; path: string; target: string; value: number | null; created_at: string }[],
    documents: (docs ?? []) as { id: string; title: string }[],
  };
}

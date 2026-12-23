import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkGuest, GUEST_COOKIE } from "./guest";
import { isOnlinePreview, localPreview, PREVIEW_COOKIE, PREVIEW_VIEWER_ID } from "./preview";
import { createAdminClient, createSessionClient, serviceConfigured, supabaseConfigured } from "./supabase/server";

export type Viewer = {
  id: string;
  email: string;
  fullName: string;
  firm: string;
  role: "admin" | "lp";
  status: "invited" | "active" | "suspended";
  personalNote: string;
  /** Active investor: may use the investor portal (/lp/portal). Set by an admin. */
  portalAccess: boolean;
  /** Guest by email (src/lib/guest.ts): fund materials only, read-only. */
  guest: boolean;
};

/** Local design preview (development only): an admin, so the admin pages can be designed too. */
const previewViewer: Viewer = {
  id: PREVIEW_VIEWER_ID,
  email: "preview@example.com",
  fullName: "Preview Investor",
  firm: "Example Family Office",
  role: "admin",
  status: "active",
  personalNote: "",
  portalAccess: true,
  guest: false,
};
/** Online preview (behind Vercel login): a sample investor. Not an admin, so no admin pages or actions. */
const onlinePreviewViewer: Viewer = { ...previewViewer, role: "lp" };

/** The request's host name, lower-case, without port. */
export async function requestHost() {
  return ((await headers()).get("host") ?? "").split(":")[0].toLowerCase();
}

/** True when this request is the online preview (protected Vercel address + preview key cookie). */
export async function onOnlinePreview() {
  return isOnlinePreview(await requestHost(), (await cookies()).get(PREVIEW_COOKIE)?.value);
}

/** True for the sample viewer of either preview: never write, log or email on their behalf. */
export const isPreviewViewer = (v: Pick<Viewer, "id">) => v.id === PREVIEW_VIEWER_ID;

/** The signed-in person and their profile, or null. Always verified with the auth server. */
export async function getViewer(): Promise<Viewer | null> {
  // Reading the request first guarantees this is never evaluated at build time,
  // so no gated page can be prerendered into static output.
  const jar = await cookies();
  if (localPreview) return previewViewer;
  if (isOnlinePreview(await requestHost(), jar.get(PREVIEW_COOKIE)?.value)) return onlinePreviewViewer;
  if (!supabaseConfigured) return null;

  const supabase = await createSessionClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    // A guest: their email is re-checked against the guest list on every request, so revoking stops it at once.
    // The guest gets the sample viewer's id, so every "never write for the preview" guard applies.
    const guest = await checkGuest(jar.get(GUEST_COOKIE)?.value);
    if (!guest) return null;
    return {
      id: PREVIEW_VIEWER_ID, email: guest.email, fullName: guest.name, firm: "",
      role: "lp", status: "active", personalNote: "", portalAccess: false, guest: true,
    };
  }

  const { data: p } = await supabase
    .from("profiles")
    .select("id,email,full_name,firm,role,status,personal_note,access_expires_at,portal_access")
    .eq("id", user.id)
    .maybeSingle();
  if (!p) return null;
  if (p.access_expires_at && new Date(p.access_expires_at) < new Date()) return null;

  return {
    id: p.id, email: p.email, fullName: p.full_name, firm: p.firm,
    role: p.role, status: p.status, personalNote: p.personal_note, portalAccess: Boolean(p.portal_access), guest: false,
  };
}

/**
 * True when someone is signed in but their profile's access end date has passed. getViewer() still
 * returns null for them (no access); this only sends them to /lp/expired, which says why.
 */
async function accessEnded(): Promise<boolean> {
  if (localPreview || !supabaseConfigured) return false;
  const supabase = await createSessionClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: p } = await supabase.from("profiles").select("access_expires_at").eq("id", user.id).maybeSingle();
  return Boolean(p?.access_expires_at && new Date(p.access_expires_at) < new Date());
}

/** No viewer: back to sign-in, or to /lp/expired when the cause is that access has ended. */
async function toLogin(): Promise<never> {
  redirect((await accessEnded()) ? "/lp/expired" : "/lp/login");
}

/** Gate for LP pages: signed in, not suspended, attested. */
export async function requireLp(): Promise<Viewer> {
  const viewer = await getViewer();
  if (!viewer) return toLogin();
  if (viewer.status === "suspended") redirect("/lp/login");
  if (viewer.status === "invited") redirect("/lp/welcome");
  return viewer;
}

/** Gate for the investor portal: an active LP whom an admin has marked as an investor (or an admin). */
export async function requireInvestor(): Promise<Viewer> {
  const viewer = await requireLp();
  if (!viewer.portalAccess && viewer.role !== "admin") redirect("/lp");
  return viewer;
}

/** Gate for the attestation step: signed in and still 'invited'. */
export async function requireInvited(): Promise<Viewer> {
  const viewer = await getViewer();
  if (!viewer) return toLogin();
  if (viewer.status === "suspended") redirect("/lp/login");
  if (viewer.status === "active") redirect("/lp");
  return viewer;
}

export async function requireAdmin(): Promise<Viewer> {
  const viewer = await getViewer();
  if (!viewer) return toLogin();
  if (viewer.status !== "active") redirect("/lp/login");
  if (viewer.role !== "admin") redirect("/lp");
  return viewer;
}

export async function logActivity(userId: string, kind: string, target = "") {
  if (userId === PREVIEW_VIEWER_ID || !serviceConfigured) return;
  const { error } = await createAdminClient().from("activity_log").insert({ user_id: userId, kind, target });
  if (error) console.error("[activity] failed to log", kind, error.message);
}

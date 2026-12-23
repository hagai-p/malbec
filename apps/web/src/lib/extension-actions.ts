"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { notifyAdmin } from "./email";
import { requestOrigin } from "./origin";
import { createAdminClient, createSessionClient, serviceConfigured, supabaseConfigured } from "./supabase/server";

/**
 * "Request an extension", from /lp/expired. Only for the signed-in person, only when their access has
 * ended. One open request at a time (database index); Hagai is emailed and decides in Admin.
 */
export async function requestExtension() {
  if (!supabaseConfigured || !serviceConfigured) return;
  const supabase = await createSessionClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/lp/login");
  const { data: p } = await supabase.from("profiles").select("email,full_name,status,access_expires_at").eq("id", user.id).maybeSingle();
  if (!p || p.status !== "active" || !p.access_expires_at || new Date(p.access_expires_at) > new Date()) redirect("/lp");
  const { data: earlier } = await supabase.from("extension_requests").select("decision,decided_at").eq("user_id", user.id);
  if (earlier?.some((r) => !r.decided_at)) return; // already waiting
  const { error } = await createAdminClient().from("extension_requests").insert({ user_id: user.id });
  if (!error) {
    await notifyAdmin("Extension requested: LP site", `${p.full_name} (${p.email}) asked to extend their access.\n\nDecide in Admin: ${await requestOrigin()}/lp/admin/links`);
  }
  revalidatePath("/lp/expired");
}

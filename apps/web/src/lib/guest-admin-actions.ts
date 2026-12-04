"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "./auth";
import { createSessionClient, supabaseConfigured } from "./supabase/server";
import type { FormState } from "./actions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (form: FormData, key: string, max = 200) => String(form.get(key) ?? "").trim().slice(0, max);

/** Adds someone to the guest list: they can then enter the fund materials with their email alone. */
export async function createGuestLink(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!supabaseConfigured) return { status: "error", message: "The database is not connected yet." };
  const name = str(form, "name");
  const email = str(form, "email", 320).toLowerCase();
  const days = Number(str(form, "days", 4) || "90");
  const errors: Record<string, string> = {};
  if (!name) errors.name = "Who is this for?";
  if (!EMAIL.test(email)) errors.email = "Enter the email address they will type in.";
  if (!Number.isInteger(days) || days < 1 || days > 365) errors.days = "Between 1 and 365 days.";
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors };

  const { error } = await (await createSessionClient()).from("guest_links").insert({
    name, email, expires_at: new Date(Date.now() + days * 86_400_000).toISOString(),
  });
  if (error) {
    return error.code === "23505"
      ? { status: "error", message: "This email is already on the guest list.", errors: { email: "Already a guest." } }
      : { status: "error", message: `Could not add the guest: ${error.message}` };
  }
  revalidatePath("/lp/admin/guests");
  return { status: "ok", message: `${name} can now enter at www.malbec.online with ${email}.` };
}

const ID = /^[0-9a-f-]{36}$/i;
const refresh = (id?: string) => {
  revalidatePath("/lp/admin/guests");
  if (id) revalidatePath(`/lp/admin/guests/${id}`);
};

/** Guest admin writes run as the signed-in admin: row-level security confirms the role again. */
export async function revokeGuestLink(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  if (!ID.test(id)) return;
  await (await createSessionClient()).from("guest_links").update({ revoked_at: new Date().toISOString() }).eq("id", id).is("revoked_at", null);
  refresh(id);
}

/** Restores a revoked guest; if their access had also expired, it runs 90 more days from today. */
export async function reactivateGuest(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  if (!ID.test(id)) return;
  const supabase = await createSessionClient();
  const { data: g } = await supabase.from("guest_links").select("expires_at").eq("id", id).maybeSingle();
  if (!g) return;
  const expired = new Date(g.expires_at) <= new Date();
  const { error } = await supabase.from("guest_links").update({
    revoked_at: null,
    ...(expired ? { expires_at: new Date(Date.now() + 90 * 86_400_000).toISOString() } : {}),
  }).eq("id", id);
  if (error) console.error("[guests] reactivate:", error.message); // e.g. the email is already live on another row
  refresh(id);
}

/** Extends access by 90 days from the later of today and the current expiry. */
export async function extendGuest(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  if (!ID.test(id)) return;
  const supabase = await createSessionClient();
  const { data: g } = await supabase.from("guest_links").select("expires_at").eq("id", id).maybeSingle();
  if (!g) return;
  const from = Math.max(Date.now(), new Date(g.expires_at).getTime());
  await supabase.from("guest_links").update({ expires_at: new Date(from + 90 * 86_400_000).toISOString() }).eq("id", id);
  refresh(id);
}

"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "./auth";
import { createAdminClient, supabaseConfigured } from "./supabase/server";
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

  const { error } = await createAdminClient().from("guest_links").insert({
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

export async function revokeGuestLink(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  await createAdminClient().from("guest_links").update({ revoked_at: new Date().toISOString() }).eq("id", id).is("revoked_at", null);
  revalidatePath("/lp/admin/guests");
}

"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "./auth";
import { hashToken, newGuestToken } from "./guest";
import { createAdminClient, supabaseConfigured } from "./supabase/server";
import type { FormState } from "./actions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LP_ORIGIN = "https://www.malbec.online";
const str = (form: FormData, key: string, max = 200) => String(form.get(key) ?? "").trim().slice(0, max);

/** Creates a personal guest link. The link is shown once; only its hash is stored. */
export async function createGuestLink(_prev: FormState, form: FormData): Promise<FormState & { link?: string }> {
  await requireAdmin();
  if (!supabaseConfigured) return { status: "error", message: "The database is not connected yet." };
  const name = str(form, "name");
  const email = str(form, "email", 320).toLowerCase();
  const days = Number(str(form, "days", 4) || "90");
  const errors: Record<string, string> = {};
  if (!name) errors.name = "Who is this link for?";
  if (email && !EMAIL.test(email)) errors.email = "Enter a valid email address, or leave it empty.";
  if (!Number.isInteger(days) || days < 1 || days > 365) errors.days = "Between 1 and 365 days.";
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors };

  const token = newGuestToken();
  const { error } = await createAdminClient().from("guest_links").insert({
    name, email, token_hash: await hashToken(token), expires_at: new Date(Date.now() + days * 86_400_000).toISOString(),
  });
  if (error) return { status: "error", message: `Could not create the link: ${error.message}` };
  revalidatePath("/lp/admin/guests");
  return { status: "ok", message: `Link for ${name}. Copy it now: it is not shown again.`, link: `${LP_ORIGIN}/lp/guest/${token}` };
}

export async function revokeGuestLink(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  await createAdminClient().from("guest_links").update({ revoked_at: new Date().toISOString() }).eq("id", id).is("revoked_at", null);
  revalidatePath("/lp/admin/guests");
}

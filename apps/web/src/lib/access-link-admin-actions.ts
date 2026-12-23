"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "./auth";
import { sendEmail } from "./email";
import { requestOrigin } from "./origin";
import { createSessionClient, supabaseConfigured } from "./supabase/server";
import type { FormState } from "./actions";

/** Admin actions for shareable access links and extension requests. Writes run as the signed-in admin (RLS). */
const ID = /^[0-9a-f-]{36}$/i;
const str = (form: FormData, key: string, max = 200) => String(form.get(key) ?? "").trim().slice(0, max);
const refresh = () => revalidatePath("/lp/admin/links");

export async function createAccessLink(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!supabaseConfigured) return { status: "error", message: "The database is not connected yet." };
  const label = str(form, "label");
  const max = Number(str(form, "max", 4) || "100");
  const until = str(form, "until", 10);
  const errors: Record<string, string> = {};
  if (!label) errors.label = "Name it, so you can tell links apart.";
  if (!Number.isInteger(max) || max < 1 || max > 1000) errors.max = "Between 1 and 1000.";
  if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) errors.until = "Choose a date.";
  if (until && new Date(`${until}T23:59:59Z`) <= new Date()) errors.until = "This date has passed.";
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors };
  const { error } = await (await createSessionClient()).from("access_links").insert({
    label, code: randomBytes(18).toString("base64url"), max_registrations: max,
    expires_at: until ? new Date(`${until}T23:59:59Z`).toISOString() : null,
  });
  if (error) return { status: "error", message: `Could not create the link: ${error.message}` };
  refresh();
  return { status: "ok", message: `“${label}” is ready. Copy it from the list below.` };
}

export async function setLinkRevoked(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  if (!ID.test(id)) return;
  await (await createSessionClient()).from("access_links")
    .update({ revoked_at: str(form, "revoked") === "true" ? new Date().toISOString() : null }).eq("id", id);
  refresh();
}

const DAYS = ["14", "30", "90", "none", "decline"];

/** Approve (14, 30, 90 days or no expiry) or decline an extension request; emails the investor on approval. */
export async function decideExtension(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id", 36);
  const choice = str(form, "choice", 10);
  if (!ID.test(id) || !DAYS.includes(choice)) return;
  const supabase = await createSessionClient();
  const { data: req } = await supabase.from("extension_requests")
    .select("id,user_id,profiles(email,full_name,access_expires_at)").eq("id", id).is("decided_at", null).maybeSingle();
  if (!req) return;
  const p = req.profiles as unknown as { email: string; full_name: string; access_expires_at: string | null };
  const decidedAt = new Date().toISOString();

  if (choice === "decline") {
    await supabase.from("extension_requests").update({ decided_at: decidedAt, decision: "declined" }).eq("id", id);
    return refresh();
  }
  const days = choice === "none" ? null : Number(choice);
  const from = Math.max(Date.now(), p.access_expires_at ? new Date(p.access_expires_at).getTime() : 0);
  const until = days === null ? null : new Date(from + days * 86_400_000).toISOString();
  const { error } = await supabase.from("profiles").update({ access_expires_at: until }).eq("id", req.user_id);
  if (error) return console.error("[extension] could not extend:", error.message);
  await supabase.from("extension_requests").update({ decided_at: decidedAt, decision: "approved", days }).eq("id", id);
  const whenText = until ? `until ${new Date(until).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}` : "with no end date";
  await sendEmail({
    to: p.email,
    subject: "Your Malbec Ventures access has been extended",
    text: `Hi ${p.full_name.split(" ")[0] || "there"},\n\nYour access to the Malbec Ventures investor site has been extended ${whenText}. Sign in here with this email address:\n\n${await requestOrigin()}/lp/login\n\nHagai`,
  });
  refresh();
}

"use server";

import { openLink } from "./access-link";
import { requestHost } from "./auth";
import { sendEmail } from "./email";
import { requestOrigin } from "./origin";
import { isPreviewHost } from "./preview";
import { createAdminClient, serviceConfigured } from "./supabase/server";
import type { FormState } from "./actions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (form: FormData, key: string, max = 100) => String(form.get(key) ?? "").trim().slice(0, max);

/**
 * Registration through a shareable access link (Hagai, 22 Dec 2026): first name, surname and email only.
 * The confidentiality terms are accepted later, when asking for an extension (Hagai, 23 Dec 2026).
 * Nothing opens until the person confirms the email with the one-time link we send.
 * The answer is the same for new and known addresses, so the form reveals nothing about who is registered.
 */
export async function registerViaLink(_prev: FormState, form: FormData): Promise<FormState> {
  const code = str(form, "code", 64);
  const first = str(form, "first_name");
  const last = str(form, "last_name");
  const email = str(form, "email", 320).toLowerCase();
  const errors: Record<string, string> = {};
  if (!first) errors.first_name = "required";
  if (!last) errors.last_name = "required";
  if (!EMAIL.test(email)) errors.email = "email";
  if (Object.keys(errors).length) return { status: "error", errors };

  const ok: FormState = { status: "ok" };
  // A hidden field only automated form-fillers complete. Logged, so a real person caught by it can be seen.
  if (str(form, "leave_blank")) {
    console.warn("[register] ignored a submission: the hidden field was filled");
    return ok;
  }
  // Never send mail from the preview.
  if (isPreviewHost(await requestHost())) return ok;
  const closed: FormState = { status: "error", message: "closed" };
  if (!serviceConfigured) return closed;
  const link = await openLink(code);
  if (!link) return closed;

  const admin = createAdminClient();
  const origin = await requestOrigin();
  const { data: profile } = await admin.from("profiles").select("id,status,invited_at,full_name,access_link_id").eq("email", email).maybeSingle();

  if (profile) {
    // Already known: send an ordinary sign-in link (never a second account), at most once every two minutes.
    const recent = profile.status === "invited" && Date.now() - new Date(profile.invited_at).getTime() < 120_000;
    if (profile.status === "suspended" || recent) return ok;
    const { data } = await admin.auth.admin.generateLink({ type: "magiclink", email });
    if (data?.properties?.hashed_token) {
      // Only a link registrant still waiting to enter gets the number of days; others keep their own terms.
      const days = profile.status === "invited" && profile.access_link_id ? link.accessDays : null;
      await sendLink(email, (profile.full_name || first).split(" ")[0], `${origin}/lp/auth/confirm?token_hash=${data.properties.hashed_token}&type=magiclink`, days);
      if (profile.status === "invited") await admin.from("profiles").update({ invited_at: new Date().toISOString() }).eq("id", profile.id);
    }
    return ok;
  }

  const { count } = await admin.from("profiles").select("id", { count: "exact", head: true }).eq("access_link_id", link.id);
  if ((count ?? 0) >= link.max) return closed;

  // A new person gets an invite link; an address that already has a login but no profile gets a magic link.
  let type: "invite" | "magiclink" = "invite";
  let { data, error } = await admin.auth.admin.generateLink({ type: "invite", email });
  if (error) {
    type = "magiclink";
    ({ data, error } = await admin.auth.admin.generateLink({ type: "magiclink", email }));
  }
  const userId = data?.user?.id;
  const token = data?.properties?.hashed_token;
  if (error || !userId || !token) {
    console.error("[register] could not create the link:", error?.message);
    return { status: "error", message: "failed" };
  }

  const undo = async () => {
    await admin.from("profiles").delete().eq("id", userId);
    if (type === "invite") await admin.auth.admin.deleteUser(userId);
  };
  const { error: pErr } = await admin.from("profiles").insert({
    id: userId, email, full_name: `${first} ${last}`, role: "lp", status: "invited",
    access_link_id: link.id, access_days: link.accessDays,
  });
  if (pErr) {
    console.error("[register] could not save:", pErr.message);
    await undo();
    return { status: "error", message: "failed" };
  }

  const sent = await sendLink(email, first, `${origin}/lp/auth/confirm?token_hash=${token}&type=${type}`, link.accessDays);
  if (!sent) {
    await undo();
    return { status: "error", message: "failed" };
  }
  return ok;
}

/** `days` is null for an address that is already registered: it is a plain sign-in link. */
async function sendLink(to: string, first: string, link: string, days: number | null) {
  const intro = days === null
    ? "This email address is already registered with the Malbec Ventures investor site. Here is your link to sign in:"
    : "Please confirm your email to open the Malbec Ventures investor site:";
  const length = days === null ? "" : ` Your access lasts ${days} days from the first time you enter.`;
  const sent = await sendEmail({
    to,
    subject: days === null ? "Your sign-in link: Malbec Ventures investor site" : "Confirm your email: Malbec Ventures investor site",
    text: `Hi ${first || "there"},\n\n${intro}\n\n${link}\n\nThe link works once.${length} What you find there is confidential, so please keep it to yourself. If you didn't ask for this, you can ignore this email.\n\nHagai`,
  });
  return sent.ok;
}

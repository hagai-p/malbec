"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "./auth";
import { sendEmail } from "./email";
import { requestOrigin } from "./origin";
import { uploadedFile } from "./uploaded";
import { docCategories, portalVehicles, vehicleIds, type VehicleId } from "./portal";
import { createAdminClient, supabaseConfigured } from "./supabase/server";
import { site } from "@/content/site";
import type { FormState } from "./actions";

/** Admin actions for the investor portal. Each one checks the admin first, then writes with the service role. */

const ID = /^[0-9a-f-]{36}$/i;
const str = (form: FormData, key: string, max = 300) => String(form.get(key) ?? "").trim().slice(0, max);
const notReady: FormState = { status: "error", message: "The database is not connected yet." };
const page = (id: string) => `/lp/admin/portal/${id}`;

async function investor(id: string) {
  if (!ID.test(id)) return null;
  const { data } = await createAdminClient().from("profiles").select("id,email,full_name,role,portal_access").eq("id", id).maybeSingle();
  return data && data.role === "lp" ? data : null;
}

export async function setPortalAccess(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id");
  if (!(await investor(id))) return;
  await createAdminClient().from("profiles").update({ portal_access: str(form, "on") === "true" }).eq("id", id);
  revalidatePath("/lp/admin/portal");
  revalidatePath(page(id));
}

const FIGURES = ["commitment", "called", "paid", "distributed", "nav"] as const;

export async function saveHolding(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!supabaseConfigured) return notReady;
  const user_id = str(form, "user_id");
  const vehicle = str(form, "vehicle") as VehicleId;
  if (!(await investor(user_id)) || !vehicleIds.includes(vehicle)) return { status: "error", message: "Unknown investor or vehicle." };

  const errors: Record<string, string> = {};
  const values: Record<string, number> = {};
  for (const f of FIGURES) {
    const raw = str(form, f, 30).replace(/[$,\s]/g, "") || "0";
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0 || n >= 1e12) errors[f] = "A positive amount in US dollars.";
    else values[f] = Math.round(n * 100) / 100;
  }
  const as_of = str(form, "as_of", 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(as_of)) errors.as_of = "Choose the date these figures are as of.";
  if (!errors.called && values.called > values.commitment) errors.called = "More than the commitment.";
  if (!errors.paid && values.paid > values.called) errors.paid = "More than the capital called.";
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors };

  const { error } = await createAdminClient().from("holdings").upsert(
    { user_id, vehicle, ...values, as_of, note: str(form, "note", 300), updated_at: new Date().toISOString() },
    { onConflict: "user_id,vehicle" },
  );
  if (error) return { status: "error", message: `Could not save: ${error.message}` };
  revalidatePath(page(user_id));
  return { status: "ok", message: `${portalVehicles[vehicle]} saved.` };
}

export async function deleteHolding(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const user_id = str(form, "user_id");
  const vehicle = str(form, "vehicle");
  if (!ID.test(user_id)) return;
  await createAdminClient().from("holdings").delete().eq("user_id", user_id).eq("vehicle", vehicle);
  revalidatePath(page(user_id));
}

export async function uploadInvestorDocument(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!supabaseConfigured) return notReady;
  const user_id = str(form, "user_id");
  const p = await investor(user_id);
  if (!p) return { status: "error", message: "Unknown investor." };

  // The file itself was sent straight to storage by the browser (lib/upload-actions.ts).
  const storage_path = str(form, "storage_path", 200);
  const title = str(form, "title", 200);
  const category = str(form, "category");
  const vehicle = str(form, "vehicle");
  const document_date = str(form, "document_date", 10);
  const errors: Record<string, string> = {};
  if (!title) errors.title = "Give the document a title.";
  if (!(docCategories as readonly string[]).includes(category)) errors.category = "Choose a type.";
  if (vehicle && !vehicleIds.includes(vehicle as VehicleId)) errors.vehicle = "Choose a vehicle.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(document_date)) errors.document_date = "Choose the document's date.";
  const arrived = await uploadedFile("investor-docs", storage_path, user_id);
  if (!arrived) errors.file = "The file did not arrive. Please choose it again.";
  const admin = createAdminClient();
  if (Object.keys(errors).length) {
    if (arrived) await admin.storage.from("investor-docs").remove([storage_path]);
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }
  const { error } = await admin.from("investor_documents").insert({ user_id, title, category, vehicle: vehicle || null, document_date, storage_path });
  if (error) {
    await admin.storage.from("investor-docs").remove([storage_path]);
    return { status: "error", message: `Could not save: ${error.message}` };
  }

  let note = "";
  if (form.get("notify") === "on") {
    // The email says only that a document is waiting: no title, figures or attachment.
    const sent = await sendEmail({
      to: p.email,
      subject: "A new document in your Malbec Ventures investor portal",
      replyTo: site.email,
      text: [
        `Dear ${p.full_name.split(" ")[0] || "investor"},`, "",
        "A new document has been added to your investor portal.", "",
        `Sign in with this email address at ${await requestOrigin()}/lp/login to see it.`, "",
        "Hagai Platin", "Malbec Ventures",
      ].join("\n"),
    });
    note = sent.ok ? " The investor was emailed." : " The email could not be sent.";
  }
  revalidatePath(page(user_id));
  return { status: "ok", message: `“${title}” added.${note}` };
}

export async function deleteInvestorDocument(form: FormData) {
  await requireAdmin();
  if (!supabaseConfigured) return;
  const id = str(form, "id");
  if (!ID.test(id)) return;
  const admin = createAdminClient();
  const { data: doc } = await admin.from("investor_documents").select("user_id,storage_path").eq("id", id).maybeSingle();
  if (!doc) return;
  await admin.storage.from("investor-docs").remove([doc.storage_path]);
  await admin.from("investor_documents").delete().eq("id", id);
  revalidatePath(page(doc.user_id));
}

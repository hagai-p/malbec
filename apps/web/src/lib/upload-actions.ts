"use server";

import { requireAdmin } from "./auth";
import { createAdminClient, supabaseConfigured } from "./supabase/server";

/**
 * Direct uploads for admin forms. The browser asks for a one-time signed upload URL (admin only),
 * sends the file straight to private storage, then the form's own action records it.
 * This keeps files out of the server-action body (1 MB default, 4.5 MB on Vercel).
 */
export type UploadBucket = "dataroom" | "investor-docs";
const ALLOWED_EXT = ["pdf", "png", "jpg", "jpeg", "webp"];
const MAX_BYTES = 40 * 1024 * 1024;
const ID = /^[0-9a-f-]{36}$/i;

export async function startUpload(bucket: UploadBucket, filename: string, size: number, userId?: string): Promise<{ url: string; path: string } | { error: string }> {
  await requireAdmin();
  if (!supabaseConfigured) return { error: "The database is not connected yet." };
  if (bucket !== "dataroom" && bucket !== "investor-docs") return { error: "Unknown destination." };
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  if (!ALLOWED_EXT.includes(ext)) return { error: "Use a PDF or an image (PNG, JPG, WebP) so it can be shown view-only." };
  if (!(size > 0) || size > MAX_BYTES) return { error: "The file is empty or larger than 40 MB." };
  if (bucket === "investor-docs" && !(userId && ID.test(userId))) return { error: "Unknown investor." };
  const path = bucket === "investor-docs" ? `${userId}/${crypto.randomUUID()}.${ext}` : `${crypto.randomUUID()}.${ext}`;
  const { data, error } = await createAdminClient().storage.from(bucket).createSignedUploadUrl(path);
  if (error || !data) return { error: `Could not start the upload: ${error?.message ?? "unknown error"}` };
  return { url: data.signedUrl, path: data.path };
}

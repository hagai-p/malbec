import "server-only";
import { createAdminClient } from "./supabase/server";

const FILE = /^[0-9a-f-]{36}\.(pdf|png|jpg|jpeg|webp)$/i;

/** A storage path sent back by the browser after a direct upload: right shape, right folder, and really there. */
export async function uploadedFile(bucket: "dataroom" | "investor-docs", path: string, folder = ""): Promise<boolean> {
  const name = folder ? path.slice(folder.length + 1) : path;
  if ((folder && !path.startsWith(`${folder}/`)) || !FILE.test(name)) return false;
  const { data } = await createAdminClient().storage.from(bucket).list(folder, { search: name, limit: 1 });
  return Boolean(data?.some((o) => o.name === name));
}

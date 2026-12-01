import { getViewer, isPreviewViewer, logActivity } from "@/lib/auth";
import { getInvestorDoc } from "@/lib/portal";
import { createAdminClient } from "@/lib/supabase/server";

const TYPES: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp" };

/** Streams one of the investor's own documents. The row is read with their session (RLS + user_id),
 *  and only then is the file fetched with the service role. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const viewer = await getViewer();
  if (!viewer || viewer.status !== "active" || isPreviewViewer(viewer) || (!viewer.portalAccess && viewer.role !== "admin"))
    return new Response("Not found", { status: 404 });

  const { id } = await params;
  const doc = await getInvestorDoc(viewer, id);
  if (!doc) return new Response("Not found", { status: 404 });

  const ext = doc.storage_path.split(".").pop()?.toLowerCase() ?? "";
  const type = TYPES[ext];
  if (!type) return new Response("Not found", { status: 404 });

  const { data, error } = await createAdminClient().storage.from("investor-docs").download(doc.storage_path);
  if (error || !data) return new Response("Not found", { status: 404 });

  await logActivity(viewer.id, "document_view", `Portal: ${doc.title}`);
  const name = `${doc.title.replace(/[^\w .-]+/g, "").trim() || "document"}.${ext}`;
  return new Response(data, {
    headers: {
      "Content-Type": type,
      "Content-Disposition": `inline; filename="${name}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

import { listEvents, lpSummary } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { goneQuiet, heat, score } from "@/lib/engagement";

const cell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  // quote, and neutralise spreadsheet formulas
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};
const csv = (rows: Record<string, unknown>[]) =>
  rows.length ? [Object.keys(rows[0]).map(cell).join(","), ...rows.map((r) => Object.values(r).map(cell).join(","))].join("\r\n") : "";

/** CSV export for the admin: ?type=events&days=30 or ?type=investors. */
export async function GET(request: Request) {
  await requireAdmin();
  const url = new URL(request.url);
  const type = url.searchParams.get("type") === "investors" ? "investors" : "events";
  const days = Math.max(0, Math.min(Number(url.searchParams.get("days")) || 30, 3650));
  let body = "";
  if (type === "events") {
    body = csv(await listEvents(days));
  } else {
    const lp = await lpSummary(0);
    body = csv(
      (lp?.people ?? []).map((p) => {
        const s = score(p);
        return {
          name: p.full_name, email: p.email, firm: p.firm, status: p.status, score: s, heat: heat(s), gone_quiet: goneQuiet(p, s),
          last_active: p.last_event, minutes: Number(p.r_minutes) + Number(p.o_minutes), sections_read: p.sections_all,
          documents_opened: p.docs_all, interest_at: p.interest_at, email_clicks: p.r_email + p.o_email,
        };
      }),
    );
  }
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="malbec-${type}-${stamp}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}

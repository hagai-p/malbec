import "server-only";
import { isPreviewViewer, type Viewer } from "./auth";
import { createSessionClient, supabaseConfigured } from "./supabase/server";

/** Investor portal: one investor's own holdings and documents. */

export const portalVehicles = { poc: "Malbec POC", "malbec-1": "Malbec 1" } as const;
export type VehicleId = keyof typeof portalVehicles;
export const vehicleIds = Object.keys(portalVehicles) as VehicleId[];

export const docCategories = ["Statement", "Capital call", "Distribution", "Subscription", "Tax", "Other"] as const;

export type Holding = {
  vehicle: VehicleId;
  commitment: number;
  called: number;
  paid: number;
  distributed: number;
  nav: number;
  as_of: string;
  note: string;
};

export type InvestorDoc = {
  id: string;
  title: string;
  category: string;
  vehicle: VehicleId | null;
  document_date: string;
  storage_path: string;
};

/** Derived figures. Ratios are null until capital has been paid in. */
export function summarise(rows: Pick<Holding, "commitment" | "called" | "paid" | "distributed" | "nav">[]) {
  const t = rows.reduce(
    (a, h) => ({
      commitment: a.commitment + h.commitment, called: a.called + h.called, paid: a.paid + h.paid,
      distributed: a.distributed + h.distributed, nav: a.nav + h.nav,
    }),
    { commitment: 0, called: 0, paid: 0, distributed: 0, nav: 0 },
  );
  return {
    ...t,
    unfunded: Math.max(t.commitment - t.called, 0),
    outstanding: Math.max(t.called - t.paid, 0),
    dpi: t.paid ? t.distributed / t.paid : null,
    tvpi: t.paid ? (t.distributed + t.nav) / t.paid : null,
  };
}

export const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
export const multiple = (n: number | null) => (n === null ? "—" : `${n.toFixed(2)}x`);
export const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Made-up figures for the preview's sample investor. Never real data. */
const sampleHoldings: Holding[] = [
  { vehicle: "poc", commitment: 250000, called: 200000, paid: 200000, distributed: 0, nav: 236000, as_of: "2026-09-30", note: "Sample figures" },
  { vehicle: "malbec-1", commitment: 500000, called: 50000, paid: 50000, distributed: 0, nav: 48500, as_of: "2026-09-30", note: "Sample figures" },
];

const num = (v: unknown) => Number(v ?? 0);

/** Always filtered to the viewer's own id: admins can read every row under RLS, investors only their own. */
export async function listHoldings(viewer: Viewer): Promise<Holding[]> {
  if (isPreviewViewer(viewer)) return sampleHoldings;
  if (!supabaseConfigured) return [];
  const supabase = await createSessionClient();
  const { data } = await supabase
    .from("holdings")
    .select("vehicle,commitment,called,paid,distributed,nav,as_of,note")
    .eq("user_id", viewer.id)
    .order("vehicle");
  return (data ?? []).map((h) => ({
    vehicle: h.vehicle, commitment: num(h.commitment), called: num(h.called), paid: num(h.paid),
    distributed: num(h.distributed), nav: num(h.nav), as_of: h.as_of, note: h.note,
  }));
}

export async function listInvestorDocs(viewer: Viewer): Promise<InvestorDoc[]> {
  if (isPreviewViewer(viewer) || !supabaseConfigured) return [];
  const supabase = await createSessionClient();
  const { data } = await supabase
    .from("investor_documents")
    .select("id,title,category,vehicle,document_date,storage_path")
    .eq("user_id", viewer.id)
    .order("document_date", { ascending: false });
  return data ?? [];
}

export async function getInvestorDoc(viewer: Viewer, id: string): Promise<InvestorDoc | null> {
  if (isPreviewViewer(viewer) || !supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createSessionClient();
  const { data } = await supabase
    .from("investor_documents")
    .select("id,title,category,vehicle,document_date,storage_path")
    .eq("id", id)
    .eq("user_id", viewer.id)
    .maybeSingle();
  return data;
}

// ------------------------------------------------------------------ admin reads
// Run as the signed-in admin: row-level security independently confirms the role.

export type PortalRow = { id: string; email: string; full_name: string; firm: string; status: string; portal_access: boolean; holdings: Holding[] };

export async function adminPortalOverview(): Promise<PortalRow[]> {
  if (!supabaseConfigured) return [];
  const supabase = await createSessionClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id,email,full_name,firm,status,portal_access,holdings(vehicle,commitment,called,paid,distributed,nav,as_of,note)")
    .eq("role", "lp")
    .order("full_name");
  if (error) console.error("[admin] portal overview:", error.message);
  return ((data ?? []) as PortalRow[]).map((p) => ({
    ...p,
    holdings: (p.holdings ?? []).map((h) => ({ ...h, commitment: num(h.commitment), called: num(h.called), paid: num(h.paid), distributed: num(h.distributed), nav: num(h.nav) })),
  }));
}

export async function adminInvestor(id: string) {
  if (!supabaseConfigured || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const rows = await adminPortalOverview();
  const person = rows.find((r) => r.id === id);
  if (!person) return null;
  const supabase = await createSessionClient();
  const { data: docs } = await supabase
    .from("investor_documents")
    .select("id,title,category,vehicle,document_date,storage_path,created_at")
    .eq("user_id", id)
    .order("document_date", { ascending: false });
  return { ...person, docs: (docs ?? []) as (InvestorDoc & { created_at: string })[] };
}

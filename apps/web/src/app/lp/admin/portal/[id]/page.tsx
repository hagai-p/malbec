import Link from "next/link";
import { notFound } from "next/navigation";
import { HoldingForm, InvestorDocForm } from "@/components/lp/portal-admin-forms";
import { requireAdmin } from "@/lib/auth";
import { adminInvestor, day, docCategories, multiple, portalVehicles, summarise, usd, vehicleIds } from "@/lib/portal";
import { deleteHolding, deleteInvestorDocument, setPortalAccess } from "@/lib/portal-admin-actions";

export default async function AdminPortalInvestor({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const p = await adminInvestor(id);
  if (!p) notFound();
  const s = summarise(p.holdings);
  return (
    <div className="space-y-14">
      <section>
        <Link href="/lp/admin/portal" prefetch={false} className="text-sm text-muted hover:text-accent">← Investor portal</Link>
        <h1 className="display mt-4 text-4xl text-heading">{p.full_name || p.email}</h1>
        <p className="mt-2 text-muted">{p.email}{p.firm && ` · ${p.firm}`} · site status {p.status}</p>
        <form action={setPortalAccess} className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          <input type="hidden" name="id" value={p.id} />
          <input type="hidden" name="on" value={String(!p.portal_access)} />
          <span className={`rounded-full px-2.5 py-1 text-xs ${p.portal_access ? "bg-wine-800 text-cream" : "bg-sand text-muted"}`}>{p.portal_access ? "Investor: portal on" : "Prospect: no portal"}</span>
          <button className="text-accent underline">{p.portal_access ? "Remove portal access" : "Make investor"}</button>
          {p.portal_access && p.status !== "active" && <span className="text-muted">They see the portal after accepting their invitation.</span>}
        </form>
        {p.holdings.length > 0 && (
          <p className="mt-6 text-sm text-muted">
            In their portal: commitment {usd(s.commitment)} · paid in {usd(s.paid)} · unfunded {usd(s.unfunded)} · distributions {usd(s.distributed)} · NAV {usd(s.nav)} · TVPI {multiple(s.tvpi)}
          </p>
        )}
      </section>

      <section>
        <h2 className="display text-2xl text-heading">Figures by vehicle</h2>
        <p className="mb-6 mt-2 max-w-3xl text-muted">The investor sees exactly these numbers. Unfunded commitment, TVPI and DPI are calculated. Leave a vehicle empty if they are not in it.</p>
        <div className="grid gap-8 lg:grid-cols-2">
          {vehicleIds.map((v) => {
            const h = p.holdings.find((x) => x.vehicle === v);
            return (
              <div key={v}>
                <HoldingForm userId={p.id} vehicle={v} label={portalVehicles[v]} values={h} />
                {h && (
                  <form action={deleteHolding} className="mt-2 text-right">
                    <input type="hidden" name="user_id" value={p.id} />
                    <input type="hidden" name="vehicle" value={v} />
                    <button className="text-xs text-muted underline hover:text-accent">Remove {portalVehicles[v]} from this investor</button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="display text-2xl text-heading">Their documents</h2>
        <p className="mt-2 text-muted">Only this investor (and admins) can open these. They can view and save them.</p>
        <ul className="mt-6 divide-y divide-line rounded-xl border border-line bg-paper">
          {p.docs.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-medium text-ink">{d.title}</p>
                <p className="text-sm text-muted">{d.category}{d.vehicle && ` · ${portalVehicles[d.vehicle]}`} · dated {day(d.document_date)}</p>
              </div>
              <form action={deleteInvestorDocument}>
                <input type="hidden" name="id" value={d.id} />
                <button className="text-sm text-accent underline">Delete</button>
              </form>
            </li>
          ))}
          {!p.docs.length && <li className="px-5 py-8 text-center italic text-muted">No documents yet.</li>}
        </ul>
        <div className="mt-8 max-w-3xl">
          <h3 className="display mb-5 text-xl text-heading">Add a document</h3>
          <InvestorDocForm userId={p.id} categories={docCategories} vehicles={portalVehicles} />
        </div>
      </section>
    </div>
  );
}

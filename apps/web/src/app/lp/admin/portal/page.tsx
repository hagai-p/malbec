import Link from "next/link";
import { setPortalAccess } from "@/lib/portal-admin-actions";
import { requireAdmin } from "@/lib/auth";
import { adminPortalOverview, multiple, summarise, usd } from "@/lib/portal";

export default async function AdminPortal() {
  await requireAdmin();
  const people = await adminPortalOverview();
  const investors = people.filter((p) => p.portal_access);
  const fund = summarise(investors.flatMap((p) => p.holdings));
  return (
    <div className="space-y-14">
      <section>
        <h1 className="display text-4xl text-heading">Investor portal</h1>
        <p className="mt-2 max-w-3xl text-muted">
          Prospects see the fund materials. People you mark as investors also get a private portal with their own
          commitment, capital calls, distributions, NAV and documents, and land there when they sign in.
          To add someone new, invite them on the Investors tab first.
        </p>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {[
            { label: "Investors with portal", value: String(investors.length) },
            { label: "Total commitments", value: usd(fund.commitment) },
            { label: "Paid in", value: usd(fund.paid) },
            { label: "TVPI (entered figures)", value: multiple(fund.tvpi) },
          ].map((f) => (
            <div key={f.label} className="bg-paper p-5"><dt className="eyebrow">{f.label}</dt><dd className="display mt-2 text-2xl text-heading">{f.value}</dd></div>
          ))}
        </dl>
      </section>
      <section>
        <div className="overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[46rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{["Person", "Site status", "Portal", "Commitment", "Paid in", ""].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {people.map((p) => {
                const s = summarise(p.holdings);
                return (
                  <tr key={p.id} className="border-b border-line/70 last:border-0">
                    <td className="px-4 py-3"><span className="font-medium text-ink">{p.full_name || "—"}</span><br /><span className="text-muted">{p.email}{p.firm && ` · ${p.firm}`}</span></td>
                    <td className="px-4 py-3 text-muted">{p.status}</td>
                    <td className="px-4 py-3">
                      <form action={setPortalAccess} className="flex items-center gap-3">
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="on" value={String(!p.portal_access)} />
                        <span className={`rounded-full px-2.5 py-1 text-xs ${p.portal_access ? "bg-wine-800 text-cream" : "bg-sand text-muted"}`}>{p.portal_access ? "Investor" : "Prospect"}</span>
                        <button className="text-accent underline">{p.portal_access ? "Remove" : "Make investor"}</button>
                      </form>
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted">{p.holdings.length ? usd(s.commitment) : "—"}</td>
                    <td className="px-4 py-3 tabular-nums text-muted">{p.holdings.length ? usd(s.paid) : "—"}</td>
                    <td className="px-4 py-3 text-right"><Link href={`/lp/admin/portal/${p.id}`} prefetch={false} className="text-accent underline">Figures & documents</Link></td>
                  </tr>
                );
              })}
              {!people.length && <tr><td colSpan={6} className="px-4 py-8 text-center italic text-muted">Nobody invited yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

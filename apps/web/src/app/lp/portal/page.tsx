import type { Metadata } from "next";
import Link from "next/link";
import { PortalPage } from "@/components/lp/portal-shell";
import { day, listHoldings, listInvestorDocs, multiple, portalVehicles, summarise, usd } from "@/lib/portal";

export const metadata: Metadata = { title: "My investment" };

const rows = [
  { key: "commitment", label: "Commitment" },
  { key: "called", label: "Capital called" },
  { key: "paid", label: "Paid in" },
  { key: "unfunded", label: "Unfunded commitment" },
  { key: "distributed", label: "Distributions" },
  { key: "nav", label: "Value of your interest (NAV)" },
] as const;

export default function Portal() {
  return (
    <PortalPage slug="overview" title="My investment">
      {async (viewer) => {
        const [holdings, docs] = await Promise.all([listHoldings(viewer), listInvestorDocs(viewer)]);
        if (!holdings.length) {
          return (
            <section className="max-w-2xl rounded-xl border border-line bg-paper p-8">
              <h2 className="display text-2xl text-heading">Your figures are on their way</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Once your subscription is in place, your commitment, capital calls, distributions and the value of
                your interest will appear here, along with your statements and notices.
              </p>
            </section>
          );
        }
        const total = summarise(holdings);
        const latest = holdings.map((h) => h.as_of).sort().at(-1)!;
        const perVehicle = holdings.map((h) => ({ h, s: summarise([h]) }));
        return (
          <>
            <section>
              <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Total commitment", value: usd(total.commitment) },
                  { label: "Paid in", value: usd(total.paid), note: total.commitment ? `${Math.round((total.paid / total.commitment) * 100)}% of commitment` : undefined },
                  { label: "Value today (NAV + distributions)", value: usd(total.nav + total.distributed) },
                  { label: "TVPI · DPI", value: `${multiple(total.tvpi)} · ${multiple(total.dpi)}` },
                ].map((f) => (
                  <div key={f.label} className="bg-paper p-6">
                    <dt className="eyebrow-muted">{f.label}</dt>
                    <dd className="display mt-3 text-2xl text-heading">{f.value}</dd>
                    {f.note && <dd className="mt-1 text-sm text-muted">{f.note}</dd>}
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-muted">As of {day(latest)}. US dollars.</p>
              {total.outstanding > 0 && (
                <p role="note" className="mt-4 rounded-md border border-line bg-paper px-4 py-3 text-sm text-ink">
                  {usd(total.outstanding)} has been called and is not yet received. See your latest capital-call notice.
                </p>
              )}
            </section>

            <section>
              <h2 className="display text-2xl text-heading sm:text-3xl">By vehicle</h2>
              <div className="mt-7 overflow-x-auto rounded-xl border border-line bg-paper">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-muted">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-medium"><span className="sr-only">Figure</span></th>
                      {perVehicle.map(({ h }) => <th key={h.vehicle} scope="col" className="px-5 py-3 text-right font-medium">{portalVehicles[h.vehicle]}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.key} className="border-b border-line/70">
                        <th scope="row" className="px-5 py-3 font-normal text-muted">{r.label}</th>
                        {perVehicle.map(({ h, s }) => <td key={h.vehicle} className="px-5 py-3 text-right tabular-nums text-ink">{usd(s[r.key])}</td>)}
                      </tr>
                    ))}
                    <tr className="border-b border-line/70">
                      <th scope="row" className="px-5 py-3 font-normal text-muted">TVPI · DPI</th>
                      {perVehicle.map(({ h, s }) => <td key={h.vehicle} className="px-5 py-3 text-right tabular-nums text-ink">{multiple(s.tvpi)} · {multiple(s.dpi)}</td>)}
                    </tr>
                    <tr>
                      <th scope="row" className="px-5 py-3 font-normal text-muted">As of</th>
                      {perVehicle.map(({ h }) => <td key={h.vehicle} className="px-5 py-3 text-right text-muted">{day(h.as_of)}</td>)}
                    </tr>
                  </tbody>
                </table>
              </div>
              {perVehicle.some(({ h }) => h.note) && (
                <ul className="mt-4 space-y-1 text-sm text-muted">
                  {perVehicle.filter(({ h }) => h.note).map(({ h }) => <li key={h.vehicle}><strong className="font-medium text-ink">{portalVehicles[h.vehicle]}:</strong> {h.note}</li>)}
                </ul>
              )}
              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted">
                TVPI = (distributions + NAV) ÷ paid in. DPI = distributions ÷ paid in. NAV is the general partner&apos;s
                estimate of the value of your interest and is unaudited.
              </p>
            </section>

            <section>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="display text-2xl text-heading sm:text-3xl">Latest documents</h2>
                <Link href="/lp/portal/documents" prefetch={false} className="text-sm text-accent underline">All documents</Link>
              </div>
              <ul className="mt-7 divide-y divide-line rounded-xl border border-line bg-paper">
                {docs.slice(0, 3).map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <span><a href={`/lp/portal/documents/${d.id}`} target="_blank" rel="noopener" className="font-medium text-ink hover:text-accent">{d.title}</a><br /><span className="text-sm text-muted">{d.category}{d.vehicle && ` · ${portalVehicles[d.vehicle]}`}</span></span>
                    <span className="text-sm text-muted">{day(d.document_date)}</span>
                  </li>
                ))}
                {!docs.length && <li className="px-5 py-6 text-center text-sm italic text-muted">No documents yet.</li>}
              </ul>
            </section>
          </>
        );
      }}
    </PortalPage>
  );
}

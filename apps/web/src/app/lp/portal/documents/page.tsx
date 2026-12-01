import type { Metadata } from "next";
import { PortalPage } from "@/components/lp/portal-shell";
import { day, docCategories, listInvestorDocs, portalVehicles } from "@/lib/portal";

export const metadata: Metadata = { title: "My documents" };

export default function PortalDocuments() {
  return (
    <PortalPage
      slug="documents"
      title="My documents"
      lede="Your statements, capital-call and distribution notices, subscription documents and tax forms. They are yours to open and keep."
    >
      {async (viewer) => {
        const docs = await listInvestorDocs(viewer);
        if (!docs.length) return <p className="italic text-muted">No documents yet. We&apos;ll email you when one is added.</p>;
        return docCategories
          .map((c) => ({ c, items: docs.filter((d) => d.category === c) }))
          .filter((g) => g.items.length)
          .map(({ c, items }) => (
            <section key={c}>
              <h2 className="display text-2xl text-heading">{c}</h2>
              <ul className="mt-5 divide-y divide-line rounded-xl border border-line bg-paper">
                {items.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <span>
                      <a href={`/lp/portal/documents/${d.id}`} target="_blank" rel="noopener" className="font-medium text-ink hover:text-accent">{d.title}</a>
                      {d.vehicle && <><br /><span className="text-sm text-muted">{portalVehicles[d.vehicle]}</span></>}
                    </span>
                    <span className="text-sm text-muted">{day(d.document_date)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ));
      }}
    </PortalPage>
  );
}

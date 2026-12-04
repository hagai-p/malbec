import Link from "next/link";
import { LpPage, lpMetadata } from "@/components/lp/shell";
import type { Lp } from "@/content/lp";
import { listDocuments } from "@/lib/lp-data";

export const generateMetadata = lpMetadata("data-room");

/** Document titles and categories are shown as entered in the admin. */
async function DocumentList({ t }: { t: Lp["ui"]["dataRoom"] }) {
  const docs = await listDocuments();
  if (!docs.length)
    return <p className="rounded-xl border border-dashed border-gold-deep/50 p-8 italic text-muted">{t.empty}</p>;
  const groups = Map.groupBy(docs, (d) => d.category);
  return (
    <div className="space-y-12">
      {[...groups].map(([category, items]) => (
        <section key={category}>
          <h2 className="eyebrow">{category}</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {items.map((d) => (
              <li key={d.id}>
                <Link href={`/lp/data-room/${d.id}`} prefetch={false} className="group flex items-baseline justify-between gap-6 py-5">
                  <span>
                    <span className="font-display text-xl text-heading group-hover:underline">{d.title}</span>
                    {d.description && <span className="mt-1 block text-sm text-muted">{d.description}</span>}
                  </span>
                  <span className="shrink-0 text-sm text-accent">{t.open}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function DataRoom() {
  return (
    <LpPage slug="data-room" number="10">
      {(_viewer, c) => <DocumentList t={c.ui.dataRoom} />}
    </LpPage>
  );
}

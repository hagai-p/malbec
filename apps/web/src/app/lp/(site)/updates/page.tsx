import { LpPage, lpMetadata } from "@/components/lp/shell";
import type { Lp } from "@/content/lp";
import { listUpdates } from "@/lib/lp-data";

export const generateMetadata = lpMetadata("updates");

/** Updates are written by the partners in one language and shown as written. */
async function UpdateList({ t }: { t: Lp["ui"]["updates"] }) {
  const updates = await listUpdates();
  const f = t.featured;
  return (
    <ol className="space-y-10">
      {/* Pinned announcement, a link out (set in content/lp/ui.ts). */}
      <li className="rounded-xl border border-line bg-tint p-7">
        <p className="eyebrow">{f.label}</p>
        <h2 className="display mt-3 max-w-3xl text-2xl text-heading">{f.title}</h2>
        <p className="mt-4"><a href={f.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">{f.link} ↗</a></p>
      </li>
      {updates.map((u) => (
        <li key={u.id} className="border-t border-line pt-6">
          <time dateTime={u.published_at} className="eyebrow">
            {new Date(u.published_at).toLocaleDateString(t.dateLocale, { day: "numeric", month: "long", year: "numeric" })}
          </time>
          <h2 className="display mt-3 text-2xl text-heading">{u.title}</h2>
          <div className="mt-4 max-w-2xl space-y-4 leading-relaxed text-ink/85">
            {u.body.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Updates() {
  return (
    <LpPage slug="updates" number="11">
      {(_viewer, c) => <UpdateList t={c.ui.updates} />}
    </LpPage>
  );
}

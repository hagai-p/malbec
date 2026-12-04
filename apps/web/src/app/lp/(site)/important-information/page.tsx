import { LpPage, lpMetadata } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("important-information");

export default function ImportantInformation() {
  return (
    <LpPage slug="important-information" number="13">
      {(_viewer, c) => (
        <>
          <p className="rounded-md border border-gold-deep/40 bg-paper px-4 py-3 text-sm text-muted">
            {c.ui.importantInformation.draft}
            {c.ui.importantInformation.prevails && <> {c.ui.importantInformation.prevails}</>}
          </p>
          <div className="max-w-3xl space-y-10">
            {c.importantInformation.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-2xl text-heading">{s.heading}</h2>
                {s.body.map((p) => <p key={p} className="mt-3 leading-relaxed text-muted">{p}</p>)}
              </section>
            ))}
          </div>
        </>
      )}
    </LpPage>
  );
}

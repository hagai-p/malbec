import { Avatar } from "@/components/avatar";
import { Block, LpPage, lpMetadata } from "@/components/lp/shell";
import type { Person } from "@/content/team";

export const generateMetadata = lpMetadata("team");

function Compact({ people }: { people: Person[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {people.map((p) => (
        <li key={p.name} className="flex gap-5 rounded-xl border border-line p-5">
          <Avatar person={p} />
          <div>
            <h3 className="font-display text-xl text-heading">{p.name}</h3>
            <p className="text-sm text-gold-deep">{p.role}</p>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2"><span aria-hidden className="text-gold-deep">·</span>{h}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function LpTeam() {
  return (
    <LpPage slug="team" number="07">
      {(_viewer, c) => {
        const t = c.ui.team;
        return (
          <>
            <Block title={t.whyUs}>
              <div className="max-w-2xl space-y-4 border-l-2 border-gold-deep pl-6 text-lg leading-relaxed text-ink/85">
                {c.founderStory.map((p) => <p key={p}>{p}</p>)}
                <p className="font-display italic text-accent">Hagai Platin</p>
              </div>
              <p className="mt-3 text-xs text-muted">{t.draft}</p>
            </Block>

            {c.team.map((g) =>
              g.size === "large" ? (
                <Block key={g.key} title={g.title}>
                  <ul className={`grid gap-5 ${g.people.length % 3 === 0 ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}>
                    {g.people.map((p) => (
                      <li key={p.name} className="rounded-xl bg-wine-950 p-6 text-cream">
                        <div className="flex items-center gap-4">
                          <Avatar person={p} />
                          <div>
                            <h3 className="font-display text-xl">{p.name}</h3>
                            <p className="text-sm text-gold">{p.role}</p>
                          </div>
                        </div>
                        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-cream/80">
                          {p.highlights.map((h) => (
                            <li key={h} className="flex gap-2"><span aria-hidden className="text-gold">·</span>{h}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </Block>
              ) : (
                <Block key={g.key} title={g.title}><Compact people={g.people} /></Block>
              ),
            )}

            <Block title={t.partners}>
              <ul className="divide-y divide-line border-y border-line">
                {c.partnerRecords.map((p) => (
                  <li key={p.name} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr]">
                    <span className="font-display text-lg text-heading">{p.name}</span>
                    <span className="leading-relaxed text-muted">{p.record}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t.committee}>
              <p className="rounded-xl border border-dashed border-gold-deep/50 p-6 italic text-muted">{t.committeeText}</p>
            </Block>

            <Block title={t.structure} note={t.structureNote}>
              <ol className="space-y-2">
                {c.structure.map((s, i) => (
                  <li key={s.name} className="flex items-center gap-4">
                    <span className="font-display text-sm italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 rounded-lg border border-line bg-paper px-5 py-4">
                      <span className="font-display text-lg text-heading">{s.name}</span>
                      <span className="ml-3 text-sm text-muted">{s.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-muted">{t.structureFootnote}</p>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

import { Flag } from "@/components/lp/flag";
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
    <LpPage slug="team">
      {(_viewer, c) => {
        const t = c.ui.team;
        return (
          <>
            <Block title={t.whyUs}>
              <div className="max-w-2xl space-y-4 border-l-2 border-gold-deep pl-6 text-lg leading-relaxed text-ink/85">
                {c.founderStory.map((p) => <p key={p}>{p}</p>)}
                <p className="font-display italic text-accent">Hagai Platin</p>
              </div>
            </Block>

            {c.team.map((g) =>
              g.size === "large" ? (
                <Block key={g.key} title={g.title}>
                  <ul className={`grid gap-5 ${g.people.length % 3 === 0 ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}>
                    {g.people.map((p) => (
                      <li key={p.name} className="quiet rounded-xl border border-line bg-paper p-6 text-cream">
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

            <Block title={t.adHoc}>
              <div className="max-w-3xl rounded-xl border border-line bg-tint p-6">
                <p className="leading-relaxed text-ink/85">{t.adHocNote}</p>
                <p className="mt-4 text-sm text-muted">{t.adHocWhere}</p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
                  {c.investorBase.countries.map((name, i) => (
                    <li key={name} className="flex items-center gap-2"><Flag code={c.investorBase.flags[i]} />{name}</li>
                  ))}
                </ul>
              </div>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

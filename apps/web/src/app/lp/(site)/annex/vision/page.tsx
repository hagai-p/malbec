import { TwoBrands } from "@/components/figures";
import { FoundersTable, RouteMap, Skyline, StoryIcon } from "@/components/lp/annex/figures";
import { AnnexEnd } from "@/components/lp/annex/parts";
import { LpPage, lpMetadata } from "@/components/lp/shell";
import { Logo } from "@/components/logo";
import { site } from "@/content/site";

export const generateMetadata = lpMetadata("annex-vision");

const tint = { tlv: "var(--color-data-1)", eze: "var(--color-data-2)", mia: "var(--color-data-3)" } as const;

export default function AnnexVision() {
  return (
    <LpPage slug="annex-vision" number="A3">
      {(_viewer, c) => {
        const a = c.annexVision;
        const w = c.ui.welcome;
        return (
          <>
            <section className="band -mx-6 bg-wine-950 px-6 py-10 text-cream sm:-mx-12 sm:rounded-xl sm:px-12 lg:mx-0">
              <RouteMap cities={a.hero.cities} legs={a.hero.legs} alt={a.hero.mapAlt} localTime={a.hero.localTime} />
              <p className="mt-8 max-w-3xl font-display text-xl leading-relaxed text-cream/90">{a.hero.body}</p>
              <p className="mt-4 text-xs leading-relaxed text-cream/50">{a.hero.source}</p>
            </section>

            <section className="mx-auto max-w-3xl space-y-6 py-4">
              <h2 className="display text-4xl text-heading sm:text-5xl">{a.manifesto.headline}</h2>
              {a.manifesto.paragraphs.map((p, i) => (
                <p key={p} className="flex gap-5 text-xl leading-relaxed text-ink/85">
                  <span className="mt-1 shrink-0"><StoryIcon kind={i as 0 | 1 | 2} /></span>
                  <span>{p}</span>
                </p>
              ))}
              <p className="display pl-11 text-3xl text-accent sm:text-4xl">{a.manifesto.last}</p>
            </section>

            {/* Two nations, two crops (moved here from the Welcome page). */}
            <section>
              <h2 className="display text-3xl text-heading">{w.brandsTitle}</h2>
              <div className="mt-7"><TwoBrands brands={c.story.brands} line={c.story.brandsLine} /></div>
              <div className="mt-6 grid gap-6 rounded-xl border border-accent/10 bg-red-tint p-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-9">
                <div className="text-center">
                  <p className="font-display text-6xl text-accent">{c.story.nameYear}</p>
                  <p className="mt-1 text-xs text-muted">{c.story.nameYearLabel}</p>
                </div>
                <div>
                  <p className="eyebrow">{w.whyName}</p>
                  <p className="mt-3 text-lg leading-relaxed text-ink/85">{c.story.name}</p>
                  <p className="mt-3 font-display text-xl text-accent">{c.story.nameLine}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="display text-3xl text-heading">{a.cities.headline}</h2>
              <ul className="mt-7 grid gap-5 md:grid-cols-3">
                {a.cities.items.map((ci) => (
                  <li key={ci.key} className="flex flex-col quiet overflow-hidden rounded-xl bg-wine-950 text-cream">
                    <div className="relative h-40 p-5" style={{ background: `linear-gradient(160deg, color-mix(in srgb, ${tint[ci.key as keyof typeof tint]} 40%, transparent), transparent 70%)` }}>
                      <Skyline city={ci.key as "tlv" | "eze" | "mia"} className="absolute inset-x-5 bottom-3 h-28 w-[calc(100%-2.5rem)] text-cream/80" />
                      <span className="relative inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cream/80"><span className="h-2 w-2 rounded-full bg-highlight" />{ci.city}</span>
                    </div>
                    <div className="flex-1 p-6">
                      <p className="font-display text-2xl text-highlight">{ci.role}</p>
                      <p className="mt-3 text-sm leading-relaxed text-cream/80">{ci.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="display text-3xl text-heading">{a.offices.headline}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{a.offices.body}</p>
              <ul className="mt-7 grid gap-5 md:grid-cols-3">
                {a.cities.items.map((ci) => {
                  const k = ci.key as "tlv" | "eze" | "mia";
                  return (
                    <li key={k} className="overflow-hidden rounded-xl border border-line bg-sand">
                      <div className="relative aspect-[4/3]">
                        {/* An illustrated meeting room: window onto the city, a long oak table, plum seats, a brass lamp. */}
                        <div className="absolute inset-x-6 top-5 h-[58%] overflow-hidden rounded-md border-4 border-wine-900/60" style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${tint[k]} 20%, white), white 80%)` }}>
                          <Skyline city={k} className="absolute inset-x-2 bottom-0 h-[85%] w-[calc(100%-1rem)] text-wine-900/70" />
                          <span className="absolute inset-y-0 left-1/3 w-1 bg-wine-900/50" /><span className="absolute inset-y-0 left-2/3 w-1 bg-wine-900/50" />
                        </div>
                        <div className="absolute inset-x-4 bottom-6 h-4 rounded-full bg-wine-900" />
                        {[18, 38, 58, 78].map((l) => <span key={l} className="absolute bottom-3 h-6 w-6 rounded-t-lg bg-wine-800" style={{ left: `${l}%` }} />)}
                        <span className="absolute right-5 top-[66%] h-8 w-1 bg-highlight" /><span className="absolute right-3 top-[62%] h-3 w-5 rounded-t-full bg-highlight" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted">{a.offices.illustrative}</span>
                      </div>
                      <div className="border-t border-line bg-paper p-4">
                        <p className="font-display text-lg text-heading">{ci.city}</p>
                        <p className="text-xs text-muted">{a.offices.views[k]}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section>
              <h2 className="display text-3xl text-heading">{a.founders.headline}</h2>
              <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-ink/85">{a.founders.body.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="mt-8 rounded-xl border border-line bg-paper p-6 sm:p-8">
                <FoundersTable seats={a.founders.seats} links={a.founders.links} />
              </div>
            </section>

            <section className="quiet rounded-xl bg-wine-950 p-8 text-cream sm:p-10">
              <h2 className="display text-3xl">{a.building.headline}</h2>
              <p className="mt-3 text-cream/85">{a.building.intro}</p>
              <ul className="mt-7 grid gap-6 md:grid-cols-3">
                {a.building.items.map((b) => (
                  <li key={b.who} className="border-t-2 border-highlight pt-4">
                    <p className="font-display text-xl">{b.who}</p>
                    <p className="mt-2 text-sm leading-relaxed text-cream/80">{b.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="quiet -mx-6 bg-wine-950 px-6 py-10 text-center text-cream sm:-mx-12 sm:rounded-xl sm:px-12 lg:mx-0">
              <RouteMap cities={a.hero.cities} legs={[]} alt={a.hero.mapAlt} localTime={a.hero.localTime} animate={false} light />
              <h2 className="display mt-8 text-3xl sm:text-4xl">{a.closing.headline}</h2>
              <p className="mt-3 text-lg text-cream/85">{a.closing.body}</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(a.closing.subject)}`} className="btn-gold mt-6 inline-flex">{a.closing.cta}</a>
              <div className="mt-8 flex justify-center"><Logo href="/lp" /></div>
            </section>

            <p className="text-xs text-muted">{a.imagesNote}</p>
            <AnnexEnd disclaimer={c.annexDisclaimer} title={c.ui.shell.disclaimerTitle} />
          </>
        );
      }}
    </LpPage>
  );
}

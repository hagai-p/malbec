import Image from "next/image";
import Link from "next/link";
import { Block, LpPage, lpMetadata } from "@/components/lp/shell";

export const generateMetadata = lpMetadata("overview");

/** One screen: who we are (three cards and the portfolio) and the fund in six tiles. */
export default function Overview() {
  return (
    <LpPage slug="overview">
      {(_viewer, c) => {
        const t = c.ui.overview;
        // Figures come from the confirmed terms table (content/lp/fund.ts), so they cannot drift from Terms.
        const row = (i: number) => c.termsTable[i];
        const per = (v: string) => v.replace(/ (per company|por compañía)$/, "");
        const pick = [0, 1, 3, 4, 5, 7]; // size, structure, stage, portfolio, first ticket, reserves
        const vehicles = [
          { name: t.pocName, sub: t.pocSub, rows: pick.map((i) => [row(i).label, per(row(i).poc)] as const) },
          { name: "Malbec 1", sub: t.m1Sub, rows: pick.map((i) => [row(i).label, per(row(i).m1)] as const) },
        ];
        return (
          <>
            <Block title={t.who}>
              <ul className="grid gap-4 md:grid-cols-3">
                {t.cards.map((card, i) => (
                  <li key={card.tag} className={`rounded-xl border p-6 ${i === 1 ? "border-line bg-tint" : "border-line bg-paper"}`}>
                    <p className="eyebrow">{card.tag}</p>
                    {"sub" in card && card.sub && <p className="mt-0.5 text-xs text-muted">{card.sub}</p>}
                    {"number" in card && card.number && <p className="mt-3 font-display text-6xl leading-none text-accent">{card.number}</p>}
                    <p className="mt-3 font-display text-xl leading-snug text-heading">{card.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl border border-line bg-paper p-6">
                <p className="eyebrow-muted">{t.portfolio}</p>
                <ul className="mt-5 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
                  {c.companies.map((co) => (
                    <li key={co.name} className="flex h-12 items-center justify-center">
                      <Image src={co.logo} alt={co.name} width={160} height={64} className="max-h-11 w-auto max-w-full object-contain" />
                    </li>
                  ))}
                </ul>
              </div>
            </Block>

            {/* The idea in two sentences, from Annex 2. */}
            <figure className="rounded-xl border-l-2 border-data-1 bg-tint px-6 py-6 sm:px-8">
              <blockquote className="max-w-3xl font-display text-xl leading-snug text-heading sm:text-2xl">
                {t.idea} <span className="text-accent">{t.ideaEm}</span>
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <Link href="/lp/annex/israel-argentina" prefetch={false} className="text-accent underline underline-offset-4">{t.ideaLink} →</Link>
              </figcaption>
            </figure>

            <Block title={t.fund} note={t.fundNote}>
              <div className="grid gap-4 md:grid-cols-2">
                {vehicles.map((v) => (
                  <section key={v.name} className="overflow-hidden rounded-xl border border-line bg-paper">
                    <header className="border-b border-line bg-tint px-6 py-4">
                      <h3 className="font-display text-2xl text-heading">{v.name}</h3>
                      <p className="text-sm text-muted">{v.sub}</p>
                    </header>
                    <dl>
                      {v.rows.map(([label, value]) => (
                        <div key={label} className="grid grid-cols-[8.5rem_1fr] items-baseline gap-4 border-b border-line/70 px-6 py-3 last:border-0">
                          <dt className="text-sm text-muted">{label}</dt>
                          <dd className={`font-display leading-snug text-heading ${label === row(0).label ? "text-2xl !text-accent" : "text-lg"}`}>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink/85">{t.both}</p>
              <p className="mt-4 text-sm"><Link href="/lp/terms" prefetch={false} className="text-accent underline underline-offset-4">{t.more} →</Link></p>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

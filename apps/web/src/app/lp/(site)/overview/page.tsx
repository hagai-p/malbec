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
        const [size, , , , companies, ticket] = c.termsTable;
        const count = (s: string) => s.split(" ")[0];
        const per = (s: string) => s.replace(/ (per company|por compañía)$/, "");
        const tiles: { label: string; lines: string[]; note: string }[] = [
          { label: t.size, lines: [size.poc, size.m1], note: t.vehicles },
          { label: t.stage, lines: [t.stageValue], note: c.termsTable[3].poc },
          { label: t.companies, lines: [count(companies.poc), count(companies.m1)], note: t.vehicles },
          { label: t.ticket, lines: [per(ticket.poc), per(ticket.m1)], note: `${t.vehicles}, ${t.ticketNote}` },
          { label: t.geography, lines: [t.geoValue], note: t.geoNote },
          { label: t.reserves, lines: [t.reservesValue], note: t.reservesNote },
        ];
        return (
          <>
            <Block title={t.who}>
              <ul className="grid gap-4 md:grid-cols-3">
                {t.cards.map((card, i) => (
                  <li key={card.tag} className={`rounded-xl p-6 ${i === 1 ? "band bg-wine-950 text-white" : "border border-line bg-paper"}`}>
                    <p className={`eyebrow ${i === 1 ? "!text-gold" : ""}`}>{card.tag}</p>
                    {"number" in card && card.number && <p className="mt-3 font-display text-6xl leading-none text-gold">{card.number}</p>}
                    <p className={`mt-3 font-display text-xl leading-snug ${i === 1 ? "" : "text-heading"}`}>{card.title}</p>
                    <p className={`mt-2 text-sm leading-relaxed ${i === 1 ? "text-white/80" : "text-muted"}`}>{card.text}</p>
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

            <Block title={t.fund} note={t.fundNote}>
              <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {tiles.map((tile) => (
                  <div key={tile.label} className="bg-paper p-6">
                    <dd className="font-display text-3xl leading-tight text-accent">
                      {tile.lines.map((l) => <span key={l} className="block whitespace-nowrap">{l}</span>)}
                    </dd>
                    <dt className="mt-3 font-display text-lg text-heading">{tile.label}</dt>
                    <dd className="mt-1 text-sm text-muted">{tile.note}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm"><Link href="/lp/terms" prefetch={false} className="text-accent underline underline-offset-4">{t.more} →</Link></p>
            </Block>
          </>
        );
      }}
    </LpPage>
  );
}

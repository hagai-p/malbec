/**
 * The public site's content in one language. Pages call getContent(locale) instead of importing
 * the content files directly, so English and Spanish always come from the same source files.
 */
import type { Locale } from "@/i18n/config";
import { backedByEs, bridgeStatsEs, collaboratorsEs, pillarsEs, siteEs, termsEs } from "./es";
import { legal, legalEs } from "./legal";
import { bridgeGroups, coInvestors, collaborators, companies, type Company } from "./portfolio";
import { backedBy, bridgeStats, pillars, site } from "./site";
import { team, type Person } from "./team";

const term = (s: string) => termsEs[s] ?? s;

const companyEs = (c: Company): Company => ({
  ...c,
  sector: term(c.sector),
  oneLiner: c.es?.oneLiner ?? c.oneLiner,
  description: c.es?.description ?? c.description,
  bridge: c.es ? c.es.bridge : c.bridge,
});

const personEs = (p: Person): Person => ({ ...p, role: p.es?.role ?? p.role, highlights: p.es?.highlights ?? p.highlights });

export function getContent(locale: Locale) {
  if (locale === "en") {
    return {
      site: { ...site },
      pillars: [...pillars],
      bridgeStats: [...bridgeStats],
      backedBy: { line: backedBy.line, countries: [...backedBy.countries] },
      companies,
      bridgeGroups: bridgeGroups.map((g) => ({ key: g.key, title: g.title })),
      coInvestors,
      collaborators,
      team,
      homeTeam: team.filter((g) => g.onHome).flatMap((g) => g.people),
      legal,
    };
  }
  const teamEs = team.map((g) => ({ ...g, title: g.titleEs ?? g.title, people: g.people.map(personEs) }));
  return {
    site: { ...site, ...siteEs },
    pillars: pillarsEs,
    bridgeStats: bridgeStatsEs,
    backedBy: backedByEs,
    companies: companies.map(companyEs),
    bridgeGroups: bridgeGroups.map((g) => ({ key: g.key, title: g.titleEs })),
    coInvestors,
    collaborators: collaborators.map((n) => collaboratorsEs[n] ?? n),
    team: teamEs,
    homeTeam: teamEs.filter((g) => g.onHome).flatMap((g) => g.people),
    legal: legalEs,
  };
}

export type SiteContent = ReturnType<typeof getContent>;

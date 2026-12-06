/**
 * LP-ONLY. The LP site's content in one language: getLp(locale) returns the English content
 * (fund.ts, plus the few blocks borrowed from the public site.ts), with the Spanish from fund.es.ts
 * laid over it when locale is "es". Anything missing in Spanish falls back to English.
 */
import { mirror, sectors, story, talent } from "@/content/site";
import { getContent } from "@/content/localized";
import type { LpLocale } from "@/lib/lp-locale";
import * as en from "./fund";
import * as es from "./fund.es";
import * as annexEn from "./annex";
import * as annexEs from "./annex.es";
import { lpUi } from "./ui";

const base = { ...en, ...annexEn, mirror, talent, sectors, story };

export function getLp(locale: LpLocale) {
  const content = (locale === "es" ? { ...base, ...es, ...annexEs } : base) as typeof base;
  const site = getContent(locale);
  return {
    ...content,
    locale,
    ui: lpUi[locale],
    // People and companies carry their Spanish next to the English (team.ts, portfolio.ts).
    team: site.team,
    companies: site.companies,
    bridgeGroups: site.bridgeGroups,
  };
}

export type Lp = ReturnType<typeof getLp>;

import "server-only";
import { cookies } from "next/headers";

/**
 * Language of the LP site (fund materials): English or Argentine Spanish, chosen with the EN / ES
 * buttons under the logo and kept in a cookie for /lp. The investor portal, sign-in and admin stay English.
 * The English legal text prevails; the Spanish is a courtesy translation.
 */
export type LpLocale = "en" | "es";
export const LP_LANG_COOKIE = "lp_lang";

export async function getLpLocale(): Promise<LpLocale> {
  return (await cookies()).get(LP_LANG_COOKIE)?.value === "es" ? "es" : "en";
}

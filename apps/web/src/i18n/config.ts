/**
 * Languages of the public site. English lives at the root (/team), Spanish under /es with
 * Spanish slugs (/es/equipo). The LP site stays English-only.
 */
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const otherLocale = (l: Locale): Locale => (l === "en" ? "es" : "en");

/** Every public page in both languages. Add a page here and the language button and sitemap follow. */
export const routes = {
  home: { en: "/", es: "/es" },
  portfolio: { en: "/portfolio", es: "/es/portfolio" },
  team: { en: "/team", es: "/es/equipo" },
  contact: { en: "/contact", es: "/es/contacto" },
  privacy: { en: "/legal/privacy", es: "/es/legal/privacidad" },
  terms: { en: "/legal/terms", es: "/es/legal/terminos" },
} as const;
export type RouteKey = keyof typeof routes;

export const companyPath = (l: Locale, slug: string) => `${routes.portfolio[l]}/${slug}`;

/** Legal documents: URL slug per language → key in content/legal.ts. */
export const legalSlugs: Record<Locale, Record<string, "privacy" | "terms">> = {
  en: { privacy: "privacy", terms: "terms" },
  es: { privacidad: "privacy", terminos: "terms" },
};

export const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_AR" };

import type { Metadata } from "next";
import { site } from "@/content/site";
import { ogLocale, routes, type Locale } from "./config";

/** Canonical URL, the other-language alternate (hreflang) and Open Graph locale for a page. */
export function languageMeta(paths: Record<Locale, string>, locale: Locale): Metadata {
  return {
    alternates: {
      canonical: paths[locale],
      languages: { en: paths.en, es: paths.es, "x-default": paths.en },
    },
    openGraph: { type: "website", siteName: site.name, locale: ogLocale[locale], alternateLocale: ogLocale[locale === "en" ? "es" : "en"] },
  };
}

export const routeMeta = (key: keyof typeof routes, locale: Locale, title: string, description: string, absolute = false): Metadata => {
  const m = languageMeta(routes[key], locale);
  return { ...m, title: absolute ? { absolute: title } : title, description, openGraph: { ...m.openGraph, title, description } };
};

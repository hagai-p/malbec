import type { Metadata } from "next";
import { getContent } from "@/content/localized";
import { companies } from "@/content/portfolio";
import { companyPath, legalSlugs, routes, type Locale } from "@/i18n/config";
import { languageMeta } from "@/i18n/metadata";

export const companyParams = () => companies.map((c) => ({ slug: c.slug }));

export function companyMeta(locale: Locale, slug: string): Metadata {
  const c = getContent(locale).companies.find((x) => x.slug === slug);
  if (!c) return {};
  const m = languageMeta({ en: companyPath("en", slug), es: companyPath("es", slug) }, locale);
  return { ...m, title: c.name, description: c.oneLiner, openGraph: { ...m.openGraph, title: c.name, description: c.oneLiner } };
}

export const legalParams = (locale: Locale) => Object.keys(legalSlugs[locale]).map((doc) => ({ doc }));

export function legalMeta(locale: Locale, slug: string): Metadata {
  const key = legalSlugs[locale][slug];
  const page = key && getContent(locale).legal[key];
  if (!key || !page) return {};
  return { ...languageMeta(routes[key], locale), title: page.title, robots: { index: false } };
}

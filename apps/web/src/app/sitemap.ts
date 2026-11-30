import type { MetadataRoute } from "next";
import { companies } from "@/content/portfolio";
import { site } from "@/content/site";
import { companyPath, routes } from "@/i18n/config";

/** Every public page in English and Spanish, each listing the other as its alternate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pairs = [
    routes.home, routes.portfolio, routes.team, routes.contact,
    ...companies.map((c) => ({ en: companyPath("en", c.slug), es: companyPath("es", c.slug) })),
  ];
  return pairs.flatMap((p) =>
    (["en", "es"] as const).map((l) => ({
      url: `${site.publicUrl}${p[l] === "/" ? "" : p[l]}`,
      changeFrequency: "monthly" as const,
      priority: p === routes.home ? 1 : 0.7,
      alternates: { languages: { en: `${site.publicUrl}${p.en === "/" ? "" : p.en}`, es: `${site.publicUrl}${p.es}` } },
    })),
  );
}

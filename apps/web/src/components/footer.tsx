import Link from "next/link";
import { routes, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { getContent } from "@/content/localized";
import { ConsentSettingsLink } from "./analytics/posthog";
import { navFor } from "./header";
import { Logo } from "./logo";

export function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = ui[locale];
  const { site } = getContent(locale);
  return (
    <footer className="bg-wine-950 text-cream/80">
      <div className="page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo href={routes.home[locale]} label={t.homeLabel} className="text-cream" />
          <p className="mt-6 max-w-xs font-display text-xl italic leading-snug text-cream">{site.footerLine}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-gold">{t.cities}</p>
        </div>
        <div>
          <h2 className="eyebrow !text-gold">{t.footer.explore}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navFor(locale).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow !text-gold">{t.footer.contact}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-cream">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:text-cream">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="page flex flex-col gap-4 py-8 text-xs leading-relaxed text-cream/55 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">{t.footer.disclaimer}</p>
          <p className="flex shrink-0 flex-wrap gap-x-5 gap-y-2">
            <Link href={routes.privacy[locale]} className="hover:text-cream">
              {t.footer.privacy}
            </Link>
            <Link href={routes.terms[locale]} className="hover:text-cream">
              {t.footer.terms}
            </Link>
            <ConsentSettingsLink label={t.footer.cookies} />
            <span>© {site.year} Malbec Ventures</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { routes, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { LanguageSwitch } from "./site/language-switch";

export const navFor = (locale: Locale) => {
  const t = ui[locale].nav;
  return [
    { href: routes.home[locale], label: t.home },
    { href: routes.portfolio[locale], label: t.portfolio },
    { href: routes.team[locale], label: t.team },
    { href: routes.contact[locale], label: t.contact },
  ];
};

/** `alt` is this page in the other language; without it the language button is hidden. */
export function Header({ locale = "en", alt, tone = "light" }: { locale?: Locale; alt?: string; tone?: "light" | "dark" }) {
  const onDark = tone === "dark";
  const nav = navFor(locale);
  return (
    <header
      className={
        onDark
          ? "absolute inset-x-0 top-0 z-40 text-cream"
          : "sticky top-0 z-40 border-b border-line/70 bg-page/90 text-ink backdrop-blur"
      }
    >
      <div className="page flex h-20 items-center justify-between gap-6">
        <Logo href={routes.home[locale]} label={ui[locale].homeLabel} />
        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Main" className="flex items-center gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors ${onDark ? "text-cream/85 hover:text-cream" : "text-ink/75 hover:text-accent"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {alt && (
            <span className={`border-l pl-6 ${onDark ? "border-cream/25" : "border-line"}`}>
              <LanguageSwitch locale={locale} alt={alt} onDark={onDark} />
            </span>
          )}
        </div>
        <div className="flex items-center gap-4 lg:hidden">
          {alt && <LanguageSwitch locale={locale} alt={alt} onDark={onDark} />}
          <MobileNav onDark={onDark} items={nav} labels={{ menu: ui[locale].menu, close: ui[locale].close }} />
        </div>
      </div>
    </header>
  );
}

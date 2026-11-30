import Link from "next/link";
import { otherLocale, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** "EN / ES": the current language, and a link to the same page in the other one. */
export function LanguageSwitch({ locale, alt, onDark }: { locale: Locale; alt: string; onDark: boolean }) {
  const other = otherLocale(locale);
  const t = ui[locale].language;
  return (
    <span role="group" aria-label={t.label} className="flex items-center gap-1.5 text-xs font-medium tracking-[0.18em]">
      <span aria-current="true" className={onDark ? "text-cream" : "text-heading"}>{locale.toUpperCase()}</span>
      <span aria-hidden className={onDark ? "text-cream/40" : "text-ink/30"}>/</span>
      <Link
        href={alt}
        hrefLang={other}
        lang={other}
        aria-label={t.switchTo}
        title={t.switchTo}
        data-track={`lang_${other}`}
        className={`rounded px-1 py-0.5 transition-colors ${onDark ? "text-cream/70 hover:text-cream" : "text-ink/55 hover:text-accent"}`}
      >
        {other.toUpperCase()}
      </Link>
    </span>
  );
}

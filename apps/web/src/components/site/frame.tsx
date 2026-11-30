import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Skip link, header (with language button), page and footer, all in one language. */
export function SiteFrame({ locale, alt, tone, children }: { locale: Locale; alt?: string; tone?: "light" | "dark"; children: React.ReactNode }) {
  return (
    <div lang={locale}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-paper focus:px-4 focus:py-2">
        {ui[locale].skip}
      </a>
      <Header locale={locale} alt={alt} tone={tone} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}

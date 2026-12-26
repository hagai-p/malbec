import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { getContent } from "@/content/localized";
import { companyPath, otherLocale, routes, type Locale } from "@/i18n/config";
import { emph, ui } from "@/i18n/ui";
import { SiteFrame } from "./frame";

/** The hero picture: the whole panorama on wide screens, a closer crop (grapes, Obelisk, sun, oranges) on phones. */
function HeroPicture({ alt }: { alt: string }) {
  const { props: { srcSet: phone } } = getImageProps({ alt, sizes: "100vw", src: "/brand/hero-grove-v4-phone.jpg", width: 1290, height: 1116 });
  const { props: { srcSet: wide, ...img } } = getImageProps({ alt, sizes: "100vw", src: "/brand/hero-grove-v4.jpg", width: 2880, height: 1620, fetchPriority: "high", loading: "eager" });
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={phone} sizes="100vw" />
      <source srcSet={wide} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...img} className="absolute inset-0 h-full w-full object-cover object-[50%_50%] min-[112.5rem]:object-[50%_36%]" />
    </picture>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale].home;
  const { site, pillars, companies, bridgeStats, homeTeam, coInvestors, collaborators, backedBy } = getContent(locale);
  return (
    <SiteFrame locale={locale} alt={routes.home[otherLocale(locale)]} tone="dark">
      <main id="main">
        {/* Hero: the picture is shown whole (it tells the two-brands story), with the headline beneath it */}
        <section className="bg-wine-950 text-cream">
          <div className="relative aspect-[1290/1116] w-full overflow-hidden sm:aspect-video sm:max-h-[72svh] min-[112.5rem]:max-h-[76svh]">
            <HeroPicture alt={t.heroAlt} />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-wine-950/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-wine-950 to-transparent sm:h-24" />
            <p className="absolute bottom-5 left-5 hidden text-[0.65rem] uppercase tracking-[0.22em] text-cream/85 sm:left-8 sm:block lg:left-12">{t.grape}</p>
            <p className="absolute bottom-5 right-5 hidden text-[0.65rem] uppercase tracking-[0.22em] text-cream/85 sm:right-8 sm:block lg:right-12">{t.orange}</p>
          </div>
          <div className="page pb-12 pt-6 sm:pb-14 sm:pt-7">
            <p className="eyebrow rise !text-gold">{ui[locale].cities}</p>
            <div className="mt-5 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
              <h1 className="display rise rise-2 text-[2.5rem] sm:text-6xl">
                {site.headline[0]}
                <br />
                <em className="text-gold">{site.headline[1]}</em>
              </h1>
              <div className="rise rise-3">
                <p className="text-lg leading-relaxed text-cream/90 sm:text-xl">{site.positioning}</p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <Link href={routes.portfolio[locale]} className="btn-gold" data-track="hero_portfolio">{t.viewPortfolio}</Link>
                  <Link href={routes.contact[locale]} className="btn-light" data-track="hero_contact">{t.getInTouch}</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="page grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <p className="eyebrow pt-3">{t.whoWeAre}</p>
          <div>
            <p className="display text-2xl leading-snug text-heading sm:text-4xl sm:leading-[1.2]">{site.intro}</p>
            <p className="lede mt-8 max-w-2xl">{site.introSecondary}</p>
          </div>
        </section>

        {/* Pillars */}
        <section className="border-y border-line bg-paper">
          <div className="page grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {pillars.map((p) => (
              <article key={p.title} className="py-12 md:px-10 md:first:pl-0 md:last:pr-0">
                <p className="font-display text-3xl italic text-gold-deep">{p.numeral}</p>
                <h2 className="display mt-5 text-2xl text-heading">{p.title}</h2>
                <p className="mt-4 leading-relaxed text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Portfolio strip */}
        <section className="page py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t.portfolioEyebrow}</p>
              <h2 className="display mt-4 max-w-xl text-3xl text-heading sm:text-5xl">{t.portfolioTitle}</h2>
            </div>
            <Link href={routes.portfolio[locale]} className="btn-ghost" data-track="home_portfolio">{t.viewPortfolio}</Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            {companies.map((c) => (
              <li key={c.slug} className="bg-paper">
                <Link href={companyPath(locale, c.slug)} className="group flex h-36 flex-col items-center justify-center gap-3 px-6 transition-colors hover:bg-sand/60">
                  <Image src={c.logo} alt="" width={140} height={56} className="h-12 w-auto max-w-[8.5rem] object-contain mix-blend-multiply" />
                  <span className="text-xs tracking-wide text-muted group-hover:text-accent">{c.name}</span>
                </Link>
              </li>
            ))}
            <li className="flex h-36 items-center justify-center bg-paper px-6 text-center font-display text-lg italic text-gold-deep">{t.moreInOven}</li>
          </ul>
        </section>

        {/* Bridge stats */}
        <section className="bg-wine-900 text-cream">
          <div className="page py-20 sm:py-28">
            <p className="eyebrow !text-gold">{t.bridgeEyebrow}</p>
            <h2 className="display mt-4 max-w-3xl text-3xl sm:text-5xl">{emph(t.bridgeTitle, "text-gold")}</h2>
            <dl className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {bridgeStats.map((s) => (
                <div key={s.label} className="border-t border-cream/20 pt-6">
                  <dt className="text-xs uppercase tracking-[0.2em] text-gold">{s.side}</dt>
                  <dd className="mt-4">
                    <span className="font-display text-5xl sm:text-6xl">{s.value}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-cream/75">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Team preview */}
        <section className="page py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t.teamEyebrow}</p>
              <h2 className="display mt-4 max-w-xl text-3xl text-heading sm:text-5xl">{t.teamTitle}</h2>
            </div>
            <Link href={routes.team[locale]} className="btn-ghost">{t.meetTeam}</Link>
          </div>
          <ul className={`mt-12 grid gap-8 sm:grid-cols-2 ${homeTeam.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {homeTeam.map((p) => (
              <li key={p.name} className="flex items-center gap-5 border-t border-line pt-6">
                <Avatar person={p} />
                <div>
                  <p className="font-display text-xl text-heading">{p.name}</p>
                  <p className="mt-1 text-sm text-muted">{p.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Ecosystem */}
        <section className="border-y border-line bg-paper">
          <div className="page grid gap-12 py-20 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow">{t.coInvestors}</p>
              <p className="display mt-5 text-xl leading-relaxed text-heading sm:text-2xl">
                {coInvestors.map((n, i) => (
                  <span key={n}>
                    {n}
                    {i < coInvestors.length - 1 && <span className="mx-2 text-gold-deep">·</span>}
                  </span>
                ))}
              </p>
            </div>
            <div>
              <p className="eyebrow">{t.collaborators}</p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                {collaborators.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Backed by */}
        <section className="page py-20 text-center sm:py-24">
          <p className="display mx-auto max-w-3xl text-2xl text-heading sm:text-3xl">{backedBy.line}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-muted">
            {backedBy.countries.map((c) => <li key={c.code}>{c.name}</li>)}
          </ul>
        </section>

        {/* CTA */}
        <section className="bg-sand">
          <div className="page flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
            <h2 className="display max-w-2xl text-3xl text-heading sm:text-5xl">{emph(t.ctaTitle)}</h2>
            <div className="flex flex-wrap gap-4">
              <Link href={routes.contact[locale]} className="btn-wine" data-track="home_contact">{t.getInTouch}</Link>
              <Link href={routes.portfolio[locale]} className="btn-ghost" data-track="home_portfolio">{t.viewPortfolio}</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

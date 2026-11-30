import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { PageIntro } from "@/components/page-intro";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { getContent } from "@/content/localized";
import type { Person } from "@/content/team";
import { companyPath, legalSlugs, otherLocale, routes, type Locale } from "@/i18n/config";
import { emph, ui } from "@/i18n/ui";
import { SiteFrame } from "./frame";

const other = otherLocale;

// ------------------------------------------------------------------ portfolio
export function PortfolioPage({ locale }: { locale: Locale }) {
  const t = ui[locale].portfolio;
  const { companies, bridgeGroups } = getContent(locale);
  return (
    <SiteFrame locale={locale} alt={routes.portfolio[other(locale)]}>
      <main id="main">
        <PageIntro eyebrow={t.eyebrow} title={emph(t.title)} lede={t.lede} />
        <section className="page pb-24">
          <PortfolioGrid
            companies={companies}
            groups={bridgeGroups}
            hrefs={Object.fromEntries(companies.map((c) => [c.slug, companyPath(locale, c.slug)]))}
            labels={{ filter: t.filterLabel, all: t.all, readMore: t.readMore, moreTitle: t.moreTitle, moreText: t.moreText }}
          />
        </section>
      </main>
    </SiteFrame>
  );
}

export function CompanyPage({ locale, slug }: { locale: Locale; slug: string }) {
  const t = ui[locale].portfolio;
  const c = getContent(locale).companies.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <SiteFrame locale={locale} alt={companyPath(other(locale), slug)}>
      <main id="main" className="page pb-24 pt-12 sm:pt-16">
        <Link href={routes.portfolio[locale]} className="text-sm text-muted hover:text-accent">{t.back}</Link>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <div className="flex h-40 items-center justify-center rounded-xl border border-line bg-paper p-8">
              <Image src={c.logo} alt={t.logo(c.name)} width={240} height={96} className="max-h-24 w-auto max-w-full object-contain mix-blend-multiply" />
            </div>
            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="eyebrow">{t.country}</dt>
                <dd className="mt-1 font-display text-lg text-heading">{c.country}</dd>
              </div>
              <div>
                <dt className="eyebrow">{t.sector}</dt>
                <dd className="mt-1 font-display text-lg text-heading">{c.sector}</dd>
              </div>
            </dl>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">{t.visit}</a>
          </div>
          <div>
            <h1 className="display text-4xl text-heading sm:text-6xl">{c.name}</h1>
            <p className="lede mt-6">{c.oneLiner}</p>
            <p className="mt-8 text-lg leading-relaxed text-ink/85">{c.description}</p>
            {c.bridge && <p className="mt-10 border-l-2 border-gold-deep pl-6 font-display text-2xl italic leading-snug text-accent">{c.bridge}</p>}
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}

// ----------------------------------------------------------------------- team
function Highlights({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className={`space-y-2 leading-relaxed text-muted ${small ? "text-sm" : ""}`}>
      {items.map((h) => (
        <li key={h} className="flex gap-3">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

function LinkedIn({ person }: { person: Person }) {
  if (!person.linkedin) return null;
  return (
    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="mt-auto inline-block pt-5 text-sm font-medium text-accent hover:underline">
      LinkedIn ↗<span className="sr-only"> — {person.name}</span>
    </a>
  );
}

/** Partners: open columns. Titles get equal height so every bio starts on the same line. */
function Partners({ title, people }: { title: string; people: Person[] }) {
  const cols = people.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section className="border-t border-line py-14">
      <h2 className="eyebrow">{title}</h2>
      <ul className={`mt-10 grid gap-x-10 gap-y-14 sm:grid-cols-2 ${cols}`}>
        {people.map((p) => (
          <li key={p.name} className="flex flex-col">
            <Avatar person={p} size="lg" />
            <h3 className="mt-6 font-display text-2xl text-heading">{p.name}</h3>
            <p className="mt-1 text-sm leading-5 text-gold-deep sm:min-h-10">{p.role}</p>
            <div className="mt-5">
              <Highlights items={p.highlights} />
            </div>
            <LinkedIn person={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Advisors: equal-height cards in one row on desktop. */
function Advisors({ title, people }: { title: string; people: Person[] }) {
  const cols = people.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <section className="border-t border-line py-14">
      <h2 className="eyebrow">{title}</h2>
      <ul className={`mt-10 grid gap-5 sm:grid-cols-2 ${cols}`}>
        {people.map((p) => (
          <li key={p.name} className="flex flex-col rounded-xl border border-line bg-paper p-6">
            <Avatar person={p} />
            <h3 className="mt-4 font-display text-xl leading-tight text-heading">{p.name}</h3>
            <p className="mt-1 text-sm text-gold-deep">{p.role}</p>
            <div className="mt-5">
              <Highlights items={p.highlights} small />
            </div>
            <LinkedIn person={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TeamPage({ locale }: { locale: Locale }) {
  const t = ui[locale].team;
  const { team } = getContent(locale);
  return (
    <SiteFrame locale={locale} alt={routes.team[other(locale)]}>
      <main id="main">
        <PageIntro eyebrow={t.eyebrow} title={t.title} lede={t.lede} />
        <div className="page pb-12">
          {team.map((g) => (g.size === "large" ? <Partners key={g.key} title={g.title} people={g.people} /> : <Advisors key={g.key} title={g.title} people={g.people} />))}
        </div>
      </main>
    </SiteFrame>
  );
}

// -------------------------------------------------------------------- contact
export function ContactPage({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  const { site } = getContent(locale);
  return (
    <SiteFrame locale={locale} alt={routes.contact[other(locale)]}>
      <main id="main">
        <PageIntro eyebrow={t.eyebrow} title={t.title} lede={t.lede} />
        <section className="page grid gap-14 pb-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <dl className="space-y-8 border-t border-line pt-8">
            <div>
              <dt className="eyebrow">{t.email}</dt>
              <dd className="mt-2 font-display text-xl text-heading"><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></dd>
            </div>
            <div>
              <dt className="eyebrow">{t.phone}</dt>
              <dd className="mt-2 font-display text-xl text-heading"><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:underline">{site.phone}</a></dd>
            </div>
            <div>
              <dt className="eyebrow">{t.where}</dt>
              <dd className="mt-2 font-display text-xl text-heading">{t.whereValue[0]}<br />{t.whereValue[1]}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.follow}</dt>
              <dd className="mt-2 font-display text-xl text-heading"><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn ↗</a></dd>
            </div>
          </dl>
          <div className="rounded-xl bg-wine-950 p-8 text-cream sm:p-12">
            <p className="eyebrow !text-gold">{t.boxEyebrow}</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">{emph(t.boxTitle, "text-gold")}</h2>
            <p className="mt-5 max-w-md leading-relaxed text-cream/80">{t.boxText}</p>
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.subject)}`} className="btn-gold mt-8">{t.button}</a>
            <p className="mt-4 text-sm text-cream/60">{site.email}</p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

// ---------------------------------------------------------------------- legal
/** `slug` is the URL slug in this language (e.g. "privacidad"). */
export function LegalPage({ locale, slug }: { locale: Locale; slug: string }) {
  const key = legalSlugs[locale][slug];
  const page = key && getContent(locale).legal[key];
  if (!key || !page) notFound();
  const t = ui[locale].legal;
  return (
    <SiteFrame locale={locale} alt={routes[key][other(locale)]}>
      <main id="main" className="page max-w-3xl pb-24 pt-16">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="display mt-4 text-4xl text-heading sm:text-5xl">{page.title}</h1>
        <p className="mt-4 rounded-md border border-gold-deep/40 bg-paper px-4 py-3 text-sm text-muted">
          {t.draft}
          {t.courtesy && <><br />{t.courtesy}</>}
        </p>
        <div className="mt-10 space-y-10">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl text-heading">{s.heading}</h2>
              {s.body.map((p) => <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>)}
            </section>
          ))}
        </div>
      </main>
    </SiteFrame>
  );
}

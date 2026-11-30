"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Company } from "@/content/portfolio";

type Labels = { filter: string; all: string; readMore: string; moreTitle: string; moreText: string };

export function PortfolioGrid({ companies, groups, hrefs, labels }: { companies: Company[]; groups: { key: string; title: string }[]; hrefs: Record<string, string>; labels: Labels }) {
  const [filter, setFilter] = useState(labels.all);
  const filters = [labels.all, "Israel", "Argentina", ...Array.from(new Set(companies.map((c) => c.sector)))];
  const shown = companies.filter((c) => filter === labels.all || c.country === filter || c.sector === filter);

  return (
    <>
      <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === f ? "border-accent bg-wine-800 text-cream" : "border-line bg-paper text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      {groups.map((g) => {
        const items = shown.filter((c) => c.group === g.key);
        if (!items.length) return null;
        return (
          <section key={g.key} className="mt-12">
            <h2 className="eyebrow">{g.title}</h2>
            <ul className="mt-5 grid gap-6 md:grid-cols-2">
              {items.map((c) => (

          <li key={c.slug}>
            <Link
              href={hrefs[c.slug]}
              className="group flex h-full flex-col rounded-xl border border-line bg-paper p-7 transition-shadow hover:shadow-[0_12px_40px_-20px_rgba(78,14,37,0.35)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-32 items-center">
                  <Image src={c.logo} alt="" width={160} height={64} className="max-h-14 w-auto max-w-full object-contain mix-blend-multiply" />
                </div>
                <span className="rounded-full bg-sand px-3 py-1 text-xs text-muted">
                  {c.country} · {c.sector}
                </span>
              </div>
              <h3 className="display mt-6 text-2xl text-heading">{c.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.oneLiner}</p>
              {c.bridge && <p className="mt-4 font-display italic text-gold-deep">{c.bridge}</p>}
              <span className="mt-auto pt-6 text-sm font-medium text-accent group-hover:underline">{labels.readMore}</span>
            </Link>
          </li>
                      ))}
            </ul>
          </section>
        );
      })}
      <ul className="mt-12">
        <li className="flex min-h-48 flex-col justify-center rounded-xl border border-dashed border-gold-deep/50 p-7">
          <p className="display text-2xl italic text-heading">{labels.moreTitle}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            {labels.moreText}
          </p>
        </li>
      </ul>
    </>
  );
}

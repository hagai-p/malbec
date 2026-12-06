"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LpNavLinks({ items, annex }: { items: readonly { href: string; label: string }[]; annex?: { label: string; items: readonly { href: string; label: string }[] } }) {
  const pathname = usePathname();
  const link = (item: { href: string; label: string }, tag: string) => {
    const active = item.href === "/lp" ? pathname === "/lp" : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        prefetch={false}
        aria-current={active ? "page" : undefined}
        className={`flex shrink-0 items-baseline gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
          active ? "bg-sand font-medium text-heading" : "text-muted hover:bg-sand/60 hover:text-heading"
        }`}
      >
        <span className="hidden w-5 font-display text-xs italic text-accent lg:inline">{tag}</span>
        <span className="whitespace-nowrap">{item.label}</span>
      </Link>
    );
  };
  return (
    <nav aria-label="Investor site" className="flex gap-1 overflow-x-auto px-4 pb-4 lg:block lg:space-y-0.5 lg:px-3 lg:pb-0">
      {items.map((item, i) => link(item, String(i + 1).padStart(2, "0")))}
      {annex && (
        <>
          <p className="eyebrow hidden px-3 pb-1 pt-5 lg:block">{annex.label}</p>
          {annex.items.map((item, i) => link(item, `A${i + 1}`))}
        </>
      )}
    </nav>
  );
}

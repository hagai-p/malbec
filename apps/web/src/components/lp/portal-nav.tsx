"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PortalNavLinks({ items }: { items: readonly { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Investor portal" className="flex gap-6">
      {items.map((item) => {
        const active = item.href === "/lp/portal" ? pathname === "/lp/portal" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-current={active ? "page" : undefined}
            className={active ? "font-medium text-heading" : "text-muted hover:text-accent"}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

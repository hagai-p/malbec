"use client";

import Link from "next/link";
import { useState } from "react";

export function MobileNav({ onDark, items, labels }: { onDark: boolean; items: { href: string; label: string }[]; labels: { menu: string; close: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className={`btn !px-4 !py-2 border ${onDark ? "border-cream/40 text-cream" : "border-accent/25 text-accent"}`}
      >
        {open ? labels.close : labels.menu}
      </button>
      {open && (
        <div id="mobile-nav" className="absolute inset-x-0 top-20 border-y border-line bg-page text-ink shadow-lg">
          <nav aria-label="Mobile" className="page flex flex-col py-4">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-4 font-display text-2xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

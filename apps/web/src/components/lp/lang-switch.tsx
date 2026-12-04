"use client";

import { usePathname } from "next/navigation";
import { setLpLanguage } from "@/lib/lp-actions";

/** EN / ES buttons under the logo. The choice is kept in a cookie; the same page reloads in the new language. */
export function LangSwitch({ current, label, tone = "light" }: { current: "en" | "es"; label: string; tone?: "light" | "dark" }) {
  const path = usePathname();
  return (
    <form action={setLpLanguage} role="group" aria-label={label} className="flex gap-1">
      <input type="hidden" name="path" value={path} />
      {(["en", "es"] as const).map((l) => (
        <button
          key={l}
          type="submit"
          name="locale"
          value={l}
          aria-pressed={l === current}
          lang={l}
          className={`rounded-md px-2.5 py-1 text-xs font-medium tracking-[0.15em] transition-colors ${
            l === current
              ? tone === "dark" ? "bg-cream text-wine-950" : "bg-wine-800 text-cream"
              : tone === "dark" ? "text-cream/70 hover:bg-cream/10 hover:text-cream" : "text-muted hover:bg-sand hover:text-heading"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </form>
  );
}

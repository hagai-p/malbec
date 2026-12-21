"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { routes } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/**
 * PostHog product analytics for the public site only (chosen by Hagai, 21 Dec 2026).
 * Nothing loads, and no cookie is set, until the visitor accepts on the consent banner.
 * The choice itself is kept in localStorage under CONSENT_KEY; "Cookie settings" in the footer
 * reopens the banner. Never rendered on the LP site, admin or /dd (see SKIP).
 * Inert until NEXT_PUBLIC_POSTHOG_KEY is set (Vercel → malbec-web → Environment Variables).
 */

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";
const CONSENT_KEY = "mv_cookie_consent";
export const OPEN_CONSENT_EVENT = "mv:open-consent";
const SKIP = /^\/(lp|dd|admin)(\/|$)/;

type Choice = "granted" | "denied" | null;

function readChoice(): Choice {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(v: Exclude<Choice, null>) {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {}
}

let started = false;

async function start() {
  if (!KEY) return;
  const { default: posthog } = await import("posthog-js");
  if (started) {
    // accepted again after declining in this page load
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing();
    return;
  }
  started = true;
  posthog.init(KEY, {
    api_host: HOST,
    ui_host: "https://eu.posthog.com",
    defaults: "2026-01-30",
    capture_pageview: "history_change",
    person_profiles: "identified_only",
    persistence: "localStorage+cookie",
    session_recording: { maskAllInputs: true },
    before_send: (event) => {
      const url = event?.properties?.$current_url as string | undefined;
      try {
        if (url && SKIP.test(new URL(url).pathname)) return null;
      } catch {}
      return event;
    },
  });
}

async function stop() {
  if (!started) return;
  const { default: posthog } = await import("posthog-js");
  posthog.opt_out_capturing();
  posthog.reset();
}

const CHANGE_EVENT = "mv:consent-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** "unknown" on the server and during hydration, so the banner never renders into static HTML. */
const snapshot = () => readChoice() ?? "none";
const serverSnapshot = () => "unknown";

/** The banner, inside Suspense because it reads the current path. */
export function PostHogConsent() {
  if (!KEY) return null;
  return (
    <Suspense fallback={null}>
      <Banner />
    </Suspense>
  );
}

function Banner() {
  const pathname = usePathname() ?? "/";
  const locale = pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
  const t = ui[locale].consent;
  const choice = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [reopened, setReopened] = useState(false);
  const skip = SKIP.test(pathname);

  useEffect(() => {
    if (!skip && choice === "granted") void start();
  }, [choice, skip]);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (skip || (choice !== "none" && !reopened)) return null;
  if (choice === "unknown") return null;

  const decide = (v: "granted" | "denied") => {
    saveChoice(v);
    setReopened(false);
    window.dispatchEvent(new Event(CHANGE_EVENT));
    if (v === "denied") void stop();
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t.title}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-lg border border-line bg-paper p-5 text-sm text-ink shadow-lg md:inset-x-auto md:right-6 md:bottom-6"
    >
      <p className="font-display text-lg text-heading">{t.title}</p>
      <p className="mt-2 leading-relaxed text-muted">
        {t.body}{" "}
        <a href={routes.privacy[locale]} className="underline hover:text-accent">
          {t.more}
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => decide("granted")} className="btn-wine" data-track="consent-accept">
          {t.accept}
        </button>
        <button type="button" onClick={() => decide("denied")} className="btn-ghost" data-track="consent-decline">
          {t.decline}
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner. */
export function ConsentSettingsLink({ label }: { label: string }) {
  if (!KEY) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className="hover:text-cream">
      {label}
    </button>
  );
}

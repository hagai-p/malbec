"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect } from "react";
import { conversionClicks } from "@/content/analytics";

/**
 * First-party analytics. No cookies and no browser storage: a random id lives only for the current
 * page load. Sends page views, clicks on tracked links, visible time (every 15s and on leave) and
 * the deepest scroll point, in small batches with navigator.sendBeacon.
 */

type Event = { k: string; p: string; t?: string; v?: number; id: string; r?: string; u?: Record<string, string> };

const loadId = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
let endpoint = "";
const queue: Event[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let firstView = true;

function flush() {
  if (timer) clearTimeout(timer);
  timer = null;
  if (!endpoint || !queue.length) return;
  while (queue.length) {
    const body = JSON.stringify(queue.splice(0, 20));
    const blob = new Blob([body], { type: "text/plain" });
    if (!navigator.sendBeacon?.(endpoint, blob)) {
      fetch(endpoint, { method: "POST", body, keepalive: true, credentials: "same-origin" }).catch(() => {});
    }
  }
}

/** Send soon: page views and clicks within ~0.3s, reading time and scroll batched for a few seconds. */
function schedule(ms: number) {
  if (document.visibilityState === "hidden") return flush();
  if (timer && ms >= 4000) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, ms);
}

/** Record an event. Used by the tracker and by components such as the data-room viewer. */
export function track(kind: string, data: { path?: string; target?: string; value?: number } = {}) {
  if (typeof window === "undefined") return;
  queue.push({ k: kind, p: data.path ?? location.pathname, t: data.target, v: data.value, id: loadId });
  schedule(kind === "time" || kind === "scroll" ? 4000 : 300);
}

function externalReferrer() {
  try {
    if (!document.referrer) return undefined;
    const host = new URL(document.referrer).host;
    return host && host !== location.host ? host.replace(/^www\./, "") : undefined;
  } catch {
    return undefined;
  }
}

function utm() {
  const q = new URLSearchParams(location.search);
  const u: Record<string, string> = {};
  if (q.get("utm_source")) u.s = q.get("utm_source")!;
  if (q.get("utm_medium")) u.m = q.get("utm_medium")!;
  if (q.get("utm_campaign")) u.c = q.get("utm_campaign")!;
  return Object.keys(u).length ? u : undefined;
}

function onClick(e: MouseEvent) {
  const el = (e.target as Element | null)?.closest?.("a,button,[data-track]");
  if (!el) return;
  const name = el.getAttribute("data-track");
  const href = el instanceof HTMLAnchorElement ? el.href : "";
  if (href.startsWith("mailto:")) track("conversion", { target: "email_click" });
  else if (/^https?:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(href)) track("conversion", { target: "linkedin_click" });
  else if (name) track(conversionClicks.includes(name) ? "conversion" : "click", { target: name });
  else if (href && !href.startsWith(location.origin) && /^https?:/.test(href)) {
    track("click", { target: `outbound:${new URL(href).host.replace(/^www\./, "")}` });
  } else return;
  if (href.startsWith("mailto:") || el.getAttribute("target") === "_blank") flush();
}

function Inner({ site }: { site: "public" | "lp" }) {
  const pathname = usePathname();

  useEffect(() => {
    endpoint = site === "lp" ? "/lp/e" : "/api/e";
    document.addEventListener("click", onClick, { capture: true });
    const onHide = () => flush();
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("pagehide", onHide);
      flush();
    };
  }, [site]);

  useEffect(() => {
    const path = pathname;
    const view: Event = { k: "page_view", p: path, id: loadId };
    if (firstView) {
      view.r = externalReferrer();
      view.u = utm();
      firstView = false;
    }
    queue.push(view);
    schedule(300);

    let visibleMs = 0;
    let since: number | null = document.visibilityState === "visible" ? Date.now() : null;
    let deepest = 0;
    let sentDepth = 0;

    const sendTime = () => {
      if (since !== null) {
        visibleMs += Date.now() - since;
        since = Date.now();
      }
      const s = Math.floor(visibleMs / 1000);
      if (s >= 1) {
        track("time", { path, value: s });
        visibleMs -= s * 1000;
      }
    };
    const sendDepth = () => {
      const bucket = [100, 75, 50, 25].find((b) => deepest >= b) ?? 0;
      if (bucket > sentDepth) {
        track("scroll", { path, value: bucket });
        sentDepth = bucket;
      }
    };
    const onScroll = () => {
      const h = document.documentElement;
      const pct = ((window.scrollY + window.innerHeight) / Math.max(h.scrollHeight, 1)) * 100;
      if (pct > deepest) deepest = pct;
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        sendTime();
        since = null;
        sendDepth();
        flush();
      } else {
        since = Date.now();
      }
    };

    onScroll();
    const tick = setInterval(sendTime, 15000);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(tick);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      sendTime();
      sendDepth();
    };
  }, [pathname]);

  return null;
}

export function Tracker({ site }: { site: "public" | "lp" }) {
  return (
    <Suspense fallback={null}>
      <Inner site={site} />
    </Suspense>
  );
}

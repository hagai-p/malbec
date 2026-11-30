import "server-only";
import { createHash } from "node:crypto";
import { getViewer, isPreviewViewer } from "./auth";
import { createAdminClient, serviceConfigured } from "./supabase/server";

/**
 * Analytics ingest, shared by /api/e (public site) and /lp/e (LP site).
 * The browser sends small JSON batches with navigator.sendBeacon. Everything is validated here;
 * identity (LP user) comes from the session, never from the payload. Writes use the service role
 * only after validation. No cookies are read or set for the public site, and IPs are never stored.
 */

type Site = "public" | "lp";
const KINDS = new Set(["page_view", "click", "conversion", "scroll", "time", "doc"]);
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python-requests/i;
const PATH = /^\/[^\s]{0,299}$/;
const TOKEN = /^[\w.:\/@+-]{0,200}$/;
const MAX_BODY = 8_000;
const MAX_EVENTS = 25;

type Incoming = { k?: unknown; p?: unknown; t?: unknown; v?: unknown; id?: unknown; r?: unknown; u?: unknown };
type Row = {
  site: Site; kind: string; path: string; target: string; value: number | null;
  visitor: string; visit: string; user_id: string | null;
  referrer_host: string; utm_source: string; utm_medium: string; utm_campaign: string;
  country: string; device: string;
};

const clip = (s: unknown, max: number) => (typeof s === "string" ? s.slice(0, max) : "");

function device(ua: string) {
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/mobi|android|iphone/i.test(ua)) return "mobile";
  return "desktop";
}

/** Same person, same day → same value; unlinkable across days without the server secret. */
function visitorHash(ip: string, ua: string) {
  const secret = process.env.ANALYTICS_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY || "dev-only";
  const day = new Date().toISOString().slice(0, 10);
  const salt = createHash("sha256").update(`${secret}:${day}`).digest("hex");
  return createHash("sha256").update(`${salt}:${ip}:${ua}`).digest("hex").slice(0, 32);
}

function context(request: Request) {
  const h = request.headers;
  const ua = h.get("user-agent") ?? "";
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "";
  return {
    ua,
    bot: !ua || BOT.test(ua) || h.get("purpose") === "prefetch" || h.get("sec-purpose")?.includes("prefetch"),
    visitor: visitorHash(ip, ua),
    country: (h.get("x-vercel-ip-country") ?? "").slice(0, 2).toUpperCase(),
    device: device(ua),
  };
}

/** Only accept beacons sent by our own pages. */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function toRow(e: Incoming, site: Site, base: Omit<Row, "kind" | "path" | "target" | "value" | "visit" | "referrer_host" | "utm_source" | "utm_medium" | "utm_campaign">): Row | null {
  const kind = typeof e.k === "string" ? e.k : "";
  const path = typeof e.p === "string" ? e.p : "";
  const target = clip(e.t, 200);
  if (!KINDS.has(kind) || !PATH.test(path) || !TOKEN.test(target)) return null;
  if (site === "lp" ? !path.startsWith("/lp") : path.startsWith("/lp")) return null;
  let value: number | null = null;
  if (e.v !== undefined && e.v !== null) {
    if (typeof e.v !== "number" || !Number.isFinite(e.v)) return null;
    value = Math.max(0, Math.min(Math.round(e.v), kind === "time" ? 600 : 100_000));
  }
  const u = (e.u && typeof e.u === "object" ? e.u : {}) as Record<string, unknown>;
  const ref = clip(e.r, 120).toLowerCase();
  return {
    ...base,
    kind, path, target, value,
    visit: clip(e.id, 40),
    referrer_host: /^[a-z0-9.-]+$/.test(ref) ? ref : "",
    utm_source: clip(u.s, 80), utm_medium: clip(u.m, 80), utm_campaign: clip(u.c, 80),
  };
}

async function write(rows: Row[]) {
  if (!rows.length) return;
  if (!serviceConfigured) {
    if (process.env.NODE_ENV === "development") {
      console.log("[analytics]", rows.map((r) => `${r.site}:${r.kind} ${r.path} ${r.target}${r.value != null ? `=${r.value}` : ""}`).join(" | "));
    }
    return;
  }
  const { error } = await createAdminClient().from("site_events").insert(rows);
  if (error) console.error("[analytics] insert failed:", error.message);
}

const noContent = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
const bad = () => new Response("Bad request", { status: 400, headers: { "Cache-Control": "no-store" } });

/** Handle a beacon from either site. */
export async function ingest(request: Request, site: Site): Promise<Response> {
  if (!sameOrigin(request)) return new Response("Forbidden", { status: 403 });
  const text = await request.text();
  if (text.length > MAX_BODY) return bad();
  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    return bad();
  }
  const list = (Array.isArray(payload) ? payload : [payload]) as Incoming[];
  if (!list.length || list.length > MAX_EVENTS) return bad();

  const ctx = context(request);
  if (ctx.bot) return noContent();

  let user_id: string | null = null;
  if (site === "lp") {
    const viewer = await getViewer();
    // only signed-in, attested investors; admins are not counted
    if (!viewer || viewer.status !== "active" || viewer.role === "admin" || isPreviewViewer(viewer)) return noContent();
    user_id = viewer.id;
  }

  const base = { site, user_id, visitor: ctx.visitor, country: ctx.country, device: ctx.device };
  const rows: Row[] = [];
  for (const e of list) {
    const row = toRow(e, site, base);
    if (!row) return bad();
    rows.push(row);
  }
  await write(rows);
  return noContent();
}

/** Record an event produced on the server (campaign link opens). */
export async function recordServerEvent(request: Request, event: { kind: "campaign_open"; path: string; target: string }) {
  const ctx = context(request);
  if (ctx.bot) return;
  await write([{
    site: "public", kind: event.kind, path: event.path, target: event.target, value: null,
    visitor: ctx.visitor, visit: "", user_id: null, referrer_host: "", utm_source: "", utm_medium: "", utm_campaign: "",
    country: ctx.country, device: ctx.device,
  }]);
}

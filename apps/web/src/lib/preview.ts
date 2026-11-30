/**
 * LP site previews. Neither is ever active on malbec.online or malbec.ventures.
 *
 * - Local:  `LP_PREVIEW=1 pnpm dev` (development builds only).
 * - Online: two locks, both required.
 *   1. Host: only this project's protected Vercel addresses (`malbec-…-hagai-5042.vercel.app`),
 *      which require a Vercel login. NOT the production alias `malbec-web.vercel.app`, which Vercel
 *      leaves public under Standard Protection.
 *   2. Key: LP_ONLINE_PREVIEW in Vercel holds a long random key (24+ characters). Open the preview
 *      once with `?preview_key=<key>`; the proxy then sets an httpOnly cookie for that address.
 *   The visitor is a sample investor; nothing is written to the database and no email is sent.
 *   To turn it off, delete LP_ONLINE_PREVIEW (or set it to anything short) and redeploy.
 */
export const PREVIEW_VIEWER_ID = "00000000-0000-0000-0000-000000000000";
export const PREVIEW_COOKIE = "lp_preview";

export const localPreview = process.env.NODE_ENV === "development" && process.env.LP_PREVIEW === "1";

/** Protected deployment and branch addresses of this project only. */
const PROTECTED_VERCEL_HOST = /^malbec-[a-z0-9-]+-hagai-5042\.vercel\.app$/;

function previewKey() {
  const key = process.env.LP_ONLINE_PREVIEW ?? "";
  return key.length >= 24 ? key : "";
}

/** Host lock only (used by the proxy before the cookie exists). */
export function isPreviewHost(host: string) {
  return Boolean(previewKey()) && Boolean(process.env.VERCEL) && PROTECTED_VERCEL_HOST.test(host);
}

export const previewKeyMatches = (value: string | undefined) => {
  const key = previewKey();
  return Boolean(key) && value === key;
};

/** Both locks: protected host and the preview key cookie. */
export function isOnlinePreview(host: string, cookieValue: string | undefined) {
  return isPreviewHost(host) && previewKeyMatches(cookieValue);
}

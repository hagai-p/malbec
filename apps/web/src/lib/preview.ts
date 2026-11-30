/**
 * LP site previews. Neither is ever active on malbec.online or malbec.ventures.
 *
 * - Local:  `LP_PREVIEW=1 pnpm dev` (development builds only).
 * - Online: set LP_ONLINE_PREVIEW=1 in Vercel. The LP pages then also open on this project's own
 *   *.vercel.app addresses (e.g. malbec-web.vercel.app), which sit behind Vercel's login
 *   (Deployment Protection: "all except custom domains"). The visitor is a sample investor;
 *   nothing is written to the database and no email is sent. Remove the variable to turn it off.
 */
export const PREVIEW_VIEWER_ID = "00000000-0000-0000-0000-000000000000";

export const localPreview = process.env.NODE_ENV === "development" && process.env.LP_PREVIEW === "1";

const PROJECT_VERCEL_HOST = /^malbec-[a-z0-9-]+\.vercel\.app$/;

export function isOnlinePreviewHost(host: string) {
  return process.env.LP_ONLINE_PREVIEW === "1" && Boolean(process.env.VERCEL) && PROJECT_VERCEL_HOST.test(host);
}

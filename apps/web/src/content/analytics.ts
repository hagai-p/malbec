/**
 * ANALYTICS — what counts as a conversion, the LP funnel, and how investor engagement is scored.
 * Edit here; the tracker, the ingest endpoints and the admin dashboard all read this file.
 *
 * Tracking a new button: add `data-track="<name>"` to it and list the name in `trackedClicks`
 * (and in `conversionClicks` if a click on it should count as a conversion).
 * Email (mailto:) and LinkedIn links are tracked automatically.
 */

/** Conversions recorded automatically from links. */
export const autoConversions = {
  email_click: "Clicked an email link",
  linkedin_click: "Opened LinkedIn",
} as const;

/** Buttons marked with data-track="<name>". */
export const trackedClicks: Record<string, string> = {
  hero_portfolio: "Home hero: View the portfolio",
  hero_contact: "Home hero: Get in touch",
  home_portfolio: "Home: View the portfolio",
  home_contact: "Home: Get in touch",
  lang_es: "Switched to Spanish",
  lang_en: "Switched to English",
};

/** data-track names whose click also counts as a conversion. */
export const conversionClicks: string[] = [];

export const eventLabels: Record<string, string> = { ...autoConversions, ...trackedClicks };

/** LP funnel, in order. Each step is computed in src/lib/engagement.ts. */
export const lpFunnel = [
  { key: "invited", label: "Invited" },
  { key: "signed_in", label: "Signed in" },
  { key: "attested", label: "Accepted the terms" },
  { key: "read3", label: "Read 3+ sections" },
  { key: "doc", label: "Opened a document" },
  { key: "interest", label: "Indicated interest" },
  { key: "emailed", label: "Emailed Hagai" },
] as const;

/** Investor engagement score. Activity inside the window counts in full, older activity at `olderFactor`. */
export const engagement = {
  windowDays: 30,
  olderFactor: 0.5,
  points: {
    perActiveDay: 5,
    perMinute: 1,
    maxMinutePoints: 60,
    perSection: 3,
    perDocument: 8,
    interest: 40,
    emailClick: 25,
  },
  hot: 80,
  warm: 30,
  /** Warm or hot investors with no visit for this many days are flagged "gone quiet". */
  quietDays: 14,
};

/** Anonymous public-site events are deleted after this many months (see the analytics migration). */
export const retentionMonths = 13;

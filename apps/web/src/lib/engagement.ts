import { engagement, lpFunnel } from "@/content/analytics";

/** Per-investor aggregates returned by the analytics_lp() database function. */
export type LpPerson = {
  user_id: string; full_name: string; email: string; firm: string; status: string; last_seen_at: string | null;
  r_days: number; o_days: number; r_minutes: number; o_minutes: number; r_email: number; o_email: number;
  r_sections: number; o_sections: number; r_docs: number; o_docs: number;
  sections_all: number; docs_all: number; signed_in: boolean; interest_at: string | null; last_event: string | null;
};

export type Heat = "hot" | "warm" | "cold";

/** Engagement score: activity in the window counts in full, older activity at olderFactor. */
export function score(p: LpPerson): number {
  const w = engagement.points;
  const part = (days: number, minutes: number, sections: number, docs: number, email: number) =>
    days * w.perActiveDay +
    Math.min(minutes * w.perMinute, w.maxMinutePoints) +
    sections * w.perSection +
    docs * w.perDocument +
    (email > 0 ? w.emailClick : 0);
  const recent = part(p.r_days, Number(p.r_minutes), p.r_sections, p.r_docs, p.r_email);
  const older = part(p.o_days, Number(p.o_minutes), p.o_sections, p.o_docs, p.o_email) * engagement.olderFactor;
  let interest = 0;
  if (p.interest_at) {
    const inWindow = Date.now() - new Date(p.interest_at).getTime() < engagement.windowDays * 86_400_000;
    interest = w.interest * (inWindow ? 1 : engagement.olderFactor);
  }
  return Math.round(recent + older + interest);
}

export const heat = (s: number): Heat => (s >= engagement.hot ? "hot" : s >= engagement.warm ? "warm" : "cold");

/** Was warm or hot, but no visit for `quietDays`. */
export function goneQuiet(p: LpPerson, s: number) {
  if (s < engagement.warm || !p.last_event) return false;
  return Date.now() - new Date(p.last_event).getTime() > engagement.quietDays * 86_400_000;
}

/** Counts at each funnel step (cumulative: each investor counts in every step they reached). */
export function funnel(people: LpPerson[]) {
  const reached: Record<(typeof lpFunnel)[number]["key"], (p: LpPerson) => boolean> = {
    invited: () => true,
    signed_in: (p) => p.signed_in || p.status === "active",
    attested: (p) => p.status === "active",
    read3: (p) => p.sections_all >= 3,
    doc: (p) => p.docs_all > 0,
    interest: (p) => Boolean(p.interest_at),
    emailed: (p) => p.r_email + p.o_email > 0,
  };
  return lpFunnel.map((step) => ({ ...step, count: people.filter(reached[step.key]).length }));
}

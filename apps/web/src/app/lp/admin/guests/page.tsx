import Link from "next/link";
import { GuestLinkForm } from "@/components/lp/guest-admin-form";
import { fmt } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { extendGuest, reactivateGuest, revokeGuestLink } from "@/lib/guest-admin-actions";
import { guestStatus, listGuests, pageViews, toVisits } from "@/lib/guest-visits";

const badge: Record<string, string> = { active: "bg-wine-800 text-cream", revoked: "bg-sand text-muted", expired: "bg-sand text-muted" };

export default async function AdminGuests() {
  await requireAdmin();
  const { guests, events } = await listGuests();
  return (
    <div className="space-y-14">
      <section>
        <h1 className="display text-4xl text-heading">Guests</h1>
        <p className="mt-2 max-w-3xl text-muted">
          Partners and consultants on this list enter the fund materials at www.malbec.online by typing their email,
          with no code. They see the LP site read-only with their name on every page; never the investor portal,
          data-room files or the forms. Each entry, page view and sign-out is recorded, and guests are told so on
          every page. Revoking stops access at once.
        </p>
        <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{["Guest", "Status", "Access until", "Visits", "Pages viewed", "Last activity", ""].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {guests.map((g) => {
                const mine = events.filter((e) => e.guest_id === g.id);
                const visits = toVisits(mine).length;
                const earlier = Math.max(0, g.opens - mine.filter((e) => e.kind === "enter").length);
                const status = guestStatus(g);
                return (
                  <tr key={g.id} className="border-b border-line/70 last:border-0">
                    <td className="px-4 py-3">
                      <Link href={`/lp/admin/guests/${g.id}`} prefetch={false} className="font-medium text-ink hover:text-accent">{g.name}</Link>
                      <br /><span className="text-muted">{g.email}</span>
                    </td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs ${badge[status]}`}>{status}</span></td>
                    <td className="px-4 py-3 text-muted">{fmt(g.expires_at)}</td>
                    <td className="px-4 py-3 tabular-nums">{visits}{earlier > 0 && <span className="text-muted"> (+{earlier} earlier)</span>}</td>
                    <td className="px-4 py-3 tabular-nums">{pageViews(mine)}</td>
                    <td className="px-4 py-3 text-muted">{fmt(g.last_used_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-3 whitespace-nowrap">
                        <Link href={`/lp/admin/guests/${g.id}`} prefetch={false} className="text-accent underline">Visits</Link>
                        <form action={extendGuest}><input type="hidden" name="id" value={g.id} /><button className="text-accent underline">+90 days</button></form>
                        {status === "active" ? (
                          <form action={revokeGuestLink}><input type="hidden" name="id" value={g.id} /><button className="text-accent underline">Revoke</button></form>
                        ) : (
                          <form action={reactivateGuest}><input type="hidden" name="id" value={g.id} /><button className="text-accent underline">Reactivate</button></form>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!guests.length && <tr><td colSpan={7} className="px-4 py-8 text-center italic text-muted">No guests yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">A visit starts when the guest enters, or after 30 minutes without activity. “Earlier” counts entries made before page-level recording began on 4 December 2026.</p>
      </section>
      <section className="max-w-3xl">
        <h2 className="display text-2xl text-heading">Add a guest</h2>
        <p className="mb-6 mt-2 text-muted">Then tell them to go to www.malbec.online and enter this email.</p>
        <GuestLinkForm />
      </section>
    </div>
  );
}

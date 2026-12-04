import { GuestLinkForm } from "@/components/lp/guest-admin-form";
import { fmt } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { revokeGuestLink } from "@/lib/guest-admin-actions";
import { createSessionClient, supabaseConfigured } from "@/lib/supabase/server";

type Row = { id: string; name: string; email: string; expires_at: string; revoked_at: string | null; created_at: string; last_used_at: string | null; opens: number };

const isLive = (expires: string) => new Date(expires) > new Date();

export default async function AdminGuests() {
  await requireAdmin();
  let rows: Row[] = [];
  if (supabaseConfigured) {
    const { data } = await (await createSessionClient())
      .from("guest_links").select("id,name,email,expires_at,revoked_at,created_at,last_used_at,opens").order("created_at", { ascending: false });
    rows = data ?? [];
  }
  return (
    <div className="space-y-14">
      <section>
        <h1 className="display text-4xl text-heading">Guests</h1>
        <p className="mt-2 max-w-3xl text-muted">
          Partners and consultants on this list enter the fund materials at www.malbec.online by typing their email,
          with no code. They see the LP site read-only with their name on every page; never the investor portal,
          data-room files or the forms. You are emailed each time a guest enters. Revoking stops access at once.
        </p>
        <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[46rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{["Guest", "Status", "Expires", "Entries", "Last entry", ""].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const live = !r.revoked_at && isLive(r.expires_at);
                return (
                  <tr key={r.id} className="border-b border-line/70 last:border-0">
                    <td className="px-4 py-3"><span className="font-medium text-ink">{r.name}</span><br /><span className="text-muted">{r.email || "—"}</span></td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs ${live ? "bg-wine-800 text-cream" : "bg-sand text-muted"}`}>{r.revoked_at ? "revoked" : live ? "active" : "expired"}</span></td>
                    <td className="px-4 py-3 text-muted">{fmt(r.expires_at)}</td>
                    <td className="px-4 py-3 text-muted">{r.opens}×</td>
                    <td className="px-4 py-3 text-muted">{fmt(r.last_used_at)}</td>
                    <td className="px-4 py-3 text-right">
                      {live && (
                        <form action={revokeGuestLink}><input type="hidden" name="id" value={r.id} /><button className="text-accent underline">Revoke</button></form>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!rows.length && <tr><td colSpan={6} className="px-4 py-8 text-center italic text-muted">No guests yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      <section className="max-w-3xl">
        <h2 className="display text-2xl text-heading">Add a guest</h2>
        <p className="mb-6 mt-2 text-muted">Then tell them to go to www.malbec.online and enter this email.</p>
        <GuestLinkForm />
      </section>
    </div>
  );
}

import { AccessLinkForm, CopyLink } from "@/components/lp/access-link-form";
import { decideExtension, setLinkRevoked } from "@/lib/access-link-admin-actions";
import { setLpStatus } from "@/lib/admin-actions";
import { fmt } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { requestOrigin } from "@/lib/origin";
import { createSessionClient, supabaseConfigured } from "@/lib/supabase/server";

type Link = { id: string; label: string; code: string; max_registrations: number; access_days: number; expires_at: string | null; revoked_at: string | null; created_at: string };
type Person = { id: string; email: string; full_name: string; status: string; created_at: string; access_expires_at: string | null; access_link_id: string | null };
type Request = { id: string; requested_at: string; profiles: { email: string; full_name: string; access_expires_at: string | null } | null };

async function load() {
  if (!supabaseConfigured) return { links: [], people: [], requests: [] };
  const db = await createSessionClient();
  const [l, p, r] = await Promise.all([
    db.from("access_links").select("*").order("created_at", { ascending: false }),
    db.from("profiles").select("id,email,full_name,status,created_at,access_expires_at,access_link_id").not("access_link_id", "is", null).order("created_at", { ascending: false }),
    db.from("extension_requests").select("id,requested_at,profiles(email,full_name,access_expires_at)").is("decided_at", null).order("requested_at"),
  ]);
  for (const e of [l.error, p.error, r.error]) if (e) console.error("[admin] access links:", e.message);
  return { links: (l.data ?? []) as Link[], people: (p.data ?? []) as Person[], requests: (r.data ?? []) as unknown as Request[] };
}

const state = (p: Person) =>
  p.status === "invited" ? "email not confirmed" : p.status === "suspended" ? "suspended"
    : p.access_expires_at && new Date(p.access_expires_at) <= new Date() ? "ended" : "active";

export default async function AdminAccessLinks() {
  await requireAdmin();
  const { links, people, requests } = await load();
  const origin = await requestOrigin();
  const choice = (id: string, value: string, text: string) => (
    <form action={decideExtension}><input type="hidden" name="id" value={id} /><input type="hidden" name="choice" value={value} /><button className="text-accent underline">{text}</button></form>
  );
  const closed = (l: Link) => l.revoked_at ? "revoked" : l.expires_at && new Date(l.expires_at) <= new Date() ? "closed" : "open";
  return (
    <div className="space-y-14">
      <section>
        <h1 className="display text-4xl text-heading">Access links</h1>
        <p className="mt-2 max-w-3xl text-muted">
          Share a link with potential investors. They give their first name, surname and email and confirm the email.
          They then see the LP site, including the view-only data room, for 14 days from first entry. They accept the
          confidentiality terms only if they ask for an extension. Before you share a link widely, have counsel check it against private-offering and
          solicitation limits.
        </p>
      </section>

      {requests.length > 0 && (
        <section>
          <h2 className="display text-2xl text-heading">Extension requests</h2>
          <ul className="mt-5 divide-y divide-line rounded-xl border border-line bg-paper">
            {requests.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-medium text-ink">{r.profiles?.full_name}</p>
                  <p className="text-sm text-muted">{r.profiles?.email} · ended {fmt(r.profiles?.access_expires_at ?? null)} · asked {fmt(r.requested_at)}</p>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {choice(r.id, "14", "+14 days")}{choice(r.id, "30", "+30 days")}{choice(r.id, "90", "+90 days")}{choice(r.id, "none", "No expiry")}{choice(r.id, "decline", "Decline")}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="display text-2xl text-heading">Your links</h2>
        <ul className="mt-5 divide-y divide-line rounded-xl border border-line bg-paper">
          {links.map((l) => {
            const url = `${origin}/lp/join/${l.code}`;
            const used = people.filter((p) => p.access_link_id === l.id).length;
            return (
              <li key={l.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-ink">{l.label} <span className="ml-2 rounded-full bg-sand px-2.5 py-1 text-xs text-muted">{closed(l)}</span></p>
                    <p className="text-sm text-muted">{used} of {l.max_registrations} registered · {l.access_days} days each{l.expires_at ? ` · accepts until ${fmt(l.expires_at)}` : ""}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <CopyLink url={url} />
                    <form action={setLinkRevoked}>
                      <input type="hidden" name="id" value={l.id} />
                      <input type="hidden" name="revoked" value={String(!l.revoked_at)} />
                      <button className="text-accent underline">{l.revoked_at ? "Re-open" : "Revoke"}</button>
                    </form>
                  </div>
                </div>
                <p className="mt-2 break-all text-xs text-muted">{url}</p>
              </li>
            );
          })}
          {!links.length && <li className="px-5 py-8 text-center italic text-muted">No links yet.</li>}
        </ul>
        <p className="mt-3 text-xs text-muted">Revoking a link stops new registrations. People already registered keep their access until it ends; suspend them below to stop it now.</p>
      </section>

      <section>
        <h2 className="display text-2xl text-heading">Registered through a link</h2>
        <div className="mt-5 overflow-x-auto rounded-xl border border-line bg-paper">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
              <tr>{["Person", "Link", "Status", "Registered", "Access until", ""].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {people.map((p) => (
                <tr key={p.id} className="border-b border-line/70 last:border-0">
                  <td className="px-4 py-3"><span className="font-medium text-ink">{p.full_name}</span><br /><span className="text-muted">{p.email}</span></td>
                  <td className="px-4 py-3 text-muted">{links.find((l) => l.id === p.access_link_id)?.label ?? "—"}</td>
                  <td className="px-4 py-3 text-muted">{state(p)}</td>
                  <td className="px-4 py-3 text-muted">{fmt(p.created_at)}</td>
                  <td className="px-4 py-3 text-muted">{p.status === "invited" ? "—" : p.access_expires_at ? fmt(p.access_expires_at) : "no expiry"}</td>
                  <td className="px-4 py-3 text-right">
                    <form action={setLpStatus}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="status" value={p.status === "suspended" ? "active" : "suspended"} />
                      <button className="text-accent underline">{p.status === "suspended" ? "Restore" : "Suspend"}</button>
                    </form>
                  </td>
                </tr>
              ))}
              {!people.length && <tr><td colSpan={6} className="px-4 py-8 text-center italic text-muted">Nobody has registered yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-3xl">
        <h2 className="display mb-6 text-2xl text-heading">Create a link</h2>
        <AccessLinkForm />
      </section>
    </div>
  );
}

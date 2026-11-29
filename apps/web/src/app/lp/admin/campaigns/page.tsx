import QRCode from "qrcode";
import { CampaignForm } from "@/components/lp/admin-forms";
import { pct } from "@/components/admin/charts";
import { site } from "@/content/site";
import { setCampaignArchived } from "@/lib/admin-actions";
import { fmt, publicSummary } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

const channelLabel: Record<string, string> = { linkedin: "LinkedIn", deck: "Deck", email: "Email", event: "Event", other: "Other" };

export default async function AdminCampaigns() {
  await requireAdmin();
  const summary = await publicSummary(0);
  const campaigns = summary?.campaigns ?? [];
  const rows = await Promise.all(
    campaigns.map(async (c) => {
      const link = `${site.publicUrl}/go/${c.slug}`;
      const svg = await QRCode.toString(link, { type: "svg", margin: 1, color: { dark: "#1f3a5f", light: "#ffffff" } });
      return { ...c, link, qr: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` };
    }),
  );
  const active = rows.filter((r) => !r.archived);
  const archived = rows.filter((r) => r.archived);

  const table = (list: typeof rows) => !list.length ? (
    <p className="rounded-xl border border-dashed border-line bg-paper p-6 text-sm italic text-muted">No campaigns yet. Create the first short link below.</p>
  ) : (
    <div className="overflow-x-auto rounded-xl border border-line bg-paper">
      <table className="w-full min-w-[52rem] text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-[0.15em] text-gold-deep">
          <tr>{["Campaign", "Short link", "QR", "Opens", "Visits", "Converted", ""].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {list.map((c) => (
            <tr key={c.slug} className="border-b border-line/70 last:border-0">
              <td className="px-4 py-3">
                <span className="font-medium text-ink">{c.name}</span>
                <span className="block text-xs text-muted">{channelLabel[c.channel] ?? c.channel} · opens {c.destination} · {fmt(c.created_at)}</span>
              </td>
              <td className="px-4 py-3"><code className="select-all text-xs text-ink">{c.link.replace("https://", "")}</code></td>
              <td className="px-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element -- inline SVG data URI */}
                <a href={c.qr} download={`malbec-${c.slug}-qr.svg`} title="Download QR code"><img src={c.qr} alt={`QR code for ${c.link}`} width={56} height={56} /></a>
              </td>
              <td className="px-4 py-3 tabular-nums">{c.opens}</td>
              <td className="px-4 py-3 tabular-nums">{c.visits}</td>
              <td className="px-4 py-3 tabular-nums">{c.converted} <span className="text-xs text-muted">{pct(c.converted, c.visits)}</span></td>
              <td className="px-4 py-3 text-right">
                <form action={setCampaignArchived}>
                  <input type="hidden" name="slug" value={c.slug} />
                  <input type="hidden" name="archived" value={c.archived ? "false" : "true"} />
                  <button className="text-accent underline">{c.archived ? "Restore" : "Archive"}</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-12">
      <section>
        <h1 className="display text-4xl text-heading">Campaigns</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Short links for LinkedIn posts, decks, emails and events. Each opens a page on the public site and tags the visit, so you can
          see which post or event brought visitors and who went on to get in touch. Click a QR code to download it. All-time numbers.
        </p>
        <div className="mt-8">{table(active)}</div>
      </section>
      <section className="max-w-3xl">
        <h2 className="display text-2xl text-heading">New short link</h2>
        <p className="mb-6 mt-2 text-muted">Archived links keep working; they are only hidden from this list.</p>
        <CampaignForm />
      </section>
      {archived.length > 0 && (
        <section>
          <h2 className="display text-2xl text-heading">Archived</h2>
          <div className="mt-6">{table(archived)}</div>
        </section>
      )}
    </div>
  );
}

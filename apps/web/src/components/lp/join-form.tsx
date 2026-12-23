"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions";
import { registerViaLink } from "@/lib/register-actions";
import type { LpUiJoin } from "@/content/lp/ui";

const initial: FormState = { status: "idle" };

export function JoinForm({ code, t, terms }: { code: string; t: LpUiJoin; terms: readonly string[] }) {
  const [state, action, pending] = useActionState(registerViaLink, initial);
  if (state.status === "ok")
    return <p role="status" className="rounded-xl border border-gold-deep/40 bg-paper p-6 leading-relaxed text-ink">{t.sent}</p>;
  const err = (name: string, text: string) =>
    state.errors?.[name] ? <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">{text}</p> : null;
  const field = (name: string, label: string, type: string, autoComplete: string, errorText: string) => (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} className="field !py-2.5" aria-describedby={`${name}-error`} />
      {err(name, errorText)}
    </div>
  );
  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="code" value={code} />
      {/* Left empty by people; filled by automated form-fillers. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <div className="grid gap-5 sm:grid-cols-2">
        {field("first_name", t.first, "text", "given-name", t.required)}
        {field("last_name", t.last, "text", "family-name", t.required)}
      </div>
      {field("email", t.email, "email", "email", t.badEmail)}
      <div className="rounded-xl border border-line bg-paper p-5">
        <p className="eyebrow">{t.termsTitle}</p>
        <ol className="mt-3 max-h-40 list-decimal space-y-2 overflow-y-auto pl-5 text-sm leading-relaxed text-ink/85">
          {terms.map((x) => <li key={x}>{x}</li>)}
        </ol>
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" name="accept_terms" className="mt-1 accent-accent" />
          <span>{t.accept}</span>
        </label>
        {err("accept_terms", t.mustAccept)}
      </div>
      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-danger">{state.message === "closed" ? t.closed : t.failed}</p>
      )}
      <button type="submit" disabled={pending} className="btn-wine w-full disabled:opacity-60">{pending ? t.wait : t.submit}</button>
      <p className="text-xs leading-relaxed text-muted">{t.privacy}</p>
    </form>
  );
}

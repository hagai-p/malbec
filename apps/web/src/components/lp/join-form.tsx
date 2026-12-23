"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions";
import { registerViaLink } from "@/lib/register-actions";
import type { LpUiJoin } from "@/content/lp/ui";

const initial: FormState = { status: "idle" };

export function JoinForm({ code, t }: { code: string; t: LpUiJoin }) {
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
      {/* Left empty by people; filled by automated form-fillers. Not rendered and vaguely named, so that
          browser autofill leaves it alone: a name such as "company_website" got real people dropped. */}
      <input type="text" name="leave_blank" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        {field("first_name", t.first, "text", "given-name", t.required)}
        {field("last_name", t.last, "text", "family-name", t.required)}
      </div>
      {field("email", t.email, "email", "email", t.badEmail)}
      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-danger">{state.message === "closed" ? t.closed : t.failed}</p>
      )}
      <button type="submit" disabled={pending} className="btn-wine w-full disabled:opacity-60">{pending ? t.wait : t.submit}</button>
    </form>
  );
}

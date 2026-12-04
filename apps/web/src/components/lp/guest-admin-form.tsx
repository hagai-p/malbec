"use client";

import { useActionState } from "react";
import { createGuestLink } from "@/lib/guest-admin-actions";

type State = { status: "idle" | "ok" | "error"; message?: string; errors?: Record<string, string>; link?: string };
const initial: State = { status: "idle" };

export function GuestLinkForm() {
  const [state, action, pending] = useActionState(createGuestLink, initial);
  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`guest-${name}`} className="label">{label}</label>
      <input id={`guest-${name}`} name={name} className="field !py-2.5" {...props} />
      {state.errors?.[name] && <p className="mt-1.5 text-sm text-danger">{state.errors[name]}</p>}
    </div>
  );
  return (
    <form action={action} noValidate className="space-y-5 rounded-xl border border-line bg-paper p-6">
      <div className="grid gap-5 sm:grid-cols-3">
        {field("name", "Name")}
        {field("email", "Email (for your records)", { type: "email" })}
        {field("days", "Valid for (days)", { inputMode: "numeric", defaultValue: "90" })}
      </div>
      {state.message && (
        <p role={state.status === "ok" ? "status" : "alert"} className={`text-sm ${state.status === "ok" ? "text-ink" : "text-danger"}`}>{state.message}</p>
      )}
      {state.link && <input readOnly value={state.link} onFocus={(e) => e.currentTarget.select()} className="field !py-2.5 font-mono text-xs" aria-label="Guest link" />}
      <button type="submit" disabled={pending} className="btn-wine disabled:opacity-60">{pending ? "Creating…" : "Create link"}</button>
    </form>
  );
}

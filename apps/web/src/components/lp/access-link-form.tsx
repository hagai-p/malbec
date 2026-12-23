"use client";

import { useActionState, useState } from "react";
import type { FormState } from "@/lib/actions";
import { createAccessLink } from "@/lib/access-link-admin-actions";

const initial: FormState = { status: "idle" };

export function AccessLinkForm() {
  const [state, action, pending] = useActionState(createAccessLink, initial);
  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`link-${name}`} className="label">{label}</label>
      <input id={`link-${name}`} name={name} className="field !py-2.5" {...props} />
      {state.errors?.[name] && <p className="mt-1.5 text-sm text-danger">{state.errors[name]}</p>}
    </div>
  );
  return (
    <form action={action} noValidate className="space-y-5 rounded-xl border border-line bg-paper p-6">
      <div className="grid gap-5 sm:grid-cols-3">
        {field("label", "Name of the link", { placeholder: "Buenos Aires event" })}
        {field("max", "Most registrations", { inputMode: "numeric", defaultValue: "100" })}
        {field("until", "Stops accepting after (optional)", { type: "date" })}
      </div>
      {state.message && (
        <p role={state.status === "ok" ? "status" : "alert"} className={`text-sm ${state.status === "ok" ? "text-ink" : "text-danger"}`}>{state.message}</p>
      )}
      <button type="submit" disabled={pending} className="btn-wine disabled:opacity-60">{pending ? "Creating…" : "Create link"}</button>
    </form>
  );
}

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" className="text-accent underline" onClick={async () => {
      try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
      catch { window.prompt("Copy the link:", url); }
    }}>
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}

"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions";
import { saveHolding, uploadInvestorDocument } from "@/lib/portal-admin-actions";

const initial: FormState = { status: "idle" };

function Status({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <p role={state.status === "ok" ? "status" : "alert"} className={`text-sm ${state.status === "ok" ? "text-ink" : "text-danger"}`}>
      {state.message}
    </p>
  );
}

function Field({ id, name, label, state, ...rest }: { id: string; name: string; label: string; state: FormState } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} name={name} className="field !py-2.5" {...rest} />
      {state.errors?.[name] && <p className="mt-1.5 text-sm text-danger">{state.errors[name]}</p>}
    </div>
  );
}

type HoldingValues = { commitment: number; called: number; paid: number; distributed: number; nav: number; as_of: string; note: string };

export function HoldingForm({ userId, vehicle, label, values }: { userId: string; vehicle: string; label: string; values?: HoldingValues }) {
  const [state, action, pending] = useActionState(saveHolding, initial);
  const p = `${vehicle}-`;
  const money = (name: keyof HoldingValues, text: string) => (
    <Field id={p + name} name={name} label={text} state={state} inputMode="decimal" defaultValue={values ? String(values[name]) : ""} placeholder="0" />
  );
  return (
    <form action={action} noValidate className="space-y-5 rounded-xl border border-line bg-paper p-6">
      <input type="hidden" name="user_id" value={userId} />
      <input type="hidden" name="vehicle" value={vehicle} />
      <h3 className="display text-xl text-heading">{label}</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        {money("commitment", "Commitment (USD)")}
        {money("called", "Capital called")}
        {money("paid", "Paid in")}
        {money("distributed", "Distributions")}
        {money("nav", "NAV of their interest")}
        <Field id={p + "as_of"} name="as_of" label="As of" type="date" state={state} defaultValue={values?.as_of ?? new Date().toISOString().slice(0, 10)} />
      </div>
      <Field id={p + "note"} name="note" label="Note shown to the investor (optional)" state={state} defaultValue={values?.note ?? ""} maxLength={300} />
      <Status state={state} />
      <button type="submit" disabled={pending} className="btn-wine disabled:opacity-60">{pending ? "Saving…" : values ? "Save changes" : `Add ${label}`}</button>
    </form>
  );
}

export function InvestorDocForm({ userId, categories, vehicles }: { userId: string; categories: readonly string[]; vehicles: Record<string, string> }) {
  const [state, action, pending] = useActionState(uploadInvestorDocument, initial);
  return (
    <form action={action} noValidate className="space-y-5 rounded-xl border border-line bg-paper p-6">
      <input type="hidden" name="user_id" value={userId} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="doc-title" name="title" label="Title" state={state} placeholder="Q3 2026 capital account statement" />
        <Field id="doc-date" name="document_date" label="Document date" type="date" state={state} defaultValue={new Date().toISOString().slice(0, 10)} />
        <div>
          <label htmlFor="doc-category" className="label">Type</label>
          <select id="doc-category" name="category" className="field !py-2.5" defaultValue="Statement">
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          {state.errors?.category && <p className="mt-1.5 text-sm text-danger">{state.errors.category}</p>}
        </div>
        <div>
          <label htmlFor="doc-vehicle" className="label">Vehicle</label>
          <select id="doc-vehicle" name="vehicle" className="field !py-2.5" defaultValue="">
            <option value="">Not specific</option>
            {Object.entries(vehicles).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="doc-file" className="label">File (PDF or image)</label>
        <input id="doc-file" name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" className="block text-sm" />
        {state.errors?.file && <p className="mt-1.5 text-sm text-danger">{state.errors.file}</p>}
      </div>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" name="notify" defaultChecked className="accent-accent" /> Email the investor that a new document is waiting (no details in the email)
      </label>
      <Status state={state} />
      <button type="submit" disabled={pending} className="btn-wine disabled:opacity-60">{pending ? "Uploading…" : "Add document"}</button>
    </form>
  );
}

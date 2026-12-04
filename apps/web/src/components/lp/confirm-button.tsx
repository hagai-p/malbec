"use client";

import { useState } from "react";

/** Posts the one-time token once: a second press would find the token already used. */
export function ConfirmForm({ tokenHash, type, label, pendingLabel }: { tokenHash: string; type: string; label: string; pendingLabel: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      method="post"
      action="/lp/auth/verify"
      onSubmit={(e) => {
        if (sent) e.preventDefault();
        else setSent(true);
      }}
    >
      <input type="hidden" name="token_hash" value={tokenHash} />
      <input type="hidden" name="type" value={type} />
      <button type="submit" disabled={sent} aria-busy={sent} className="btn-gold mt-10 disabled:opacity-70">
        {sent ? pendingLabel : label}
      </button>
    </form>
  );
}

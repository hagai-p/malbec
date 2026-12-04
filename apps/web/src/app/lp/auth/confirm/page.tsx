import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { ConfirmForm as Form } from "@/components/lp/confirm-button";

export const metadata: Metadata = { title: "Continue" };

async function ConfirmForm({ searchParams }: { searchParams: Promise<{ token_hash?: string; type?: string }> }) {
  const { token_hash = "", type = "" } = await searchParams;
  return <Form tokenHash={token_hash} type={type} label="Continue to the investor site" pendingLabel="Signing you in…" />;
}

export default function Confirm({ searchParams }: { searchParams: Promise<{ token_hash?: string; type?: string }> }) {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center bg-wine-950 p-8 text-center text-cream">
      <Logo href="/lp/login" />
      <h1 className="display mt-12 max-w-xl text-4xl sm:text-5xl">
        Welcome. <em className="text-gold">Your glass is poured.</em>
      </h1>
      <p className="mt-5 max-w-md leading-relaxed text-cream/75">One more step to confirm it&apos;s you.</p>
      <Suspense>
        <ConfirmForm searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

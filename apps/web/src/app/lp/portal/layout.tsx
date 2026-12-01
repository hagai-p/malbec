import type { Metadata } from "next";
import { PortalFrame } from "@/components/lp/portal-shell";

export const metadata: Metadata = { title: { default: "Investor portal", template: "%s — Malbec Ventures investor portal" } };

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <PortalFrame>{children}</PortalFrame>;
}

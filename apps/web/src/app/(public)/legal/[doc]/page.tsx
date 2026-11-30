import type { Metadata } from "next";
import { LegalPage } from "@/components/site/pages";
import { legalMeta, legalParams } from "@/components/site/meta";

export const generateStaticParams = () => legalParams("en");

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  return legalMeta("en", (await params).doc);
}

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  return <LegalPage locale="en" slug={(await params).doc} />;
}

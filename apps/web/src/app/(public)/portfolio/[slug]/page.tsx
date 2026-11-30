import type { Metadata } from "next";
import { CompanyPage } from "@/components/site/pages";
import { companyMeta, companyParams } from "@/components/site/meta";

export const generateStaticParams = companyParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return companyMeta("en", (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <CompanyPage locale="en" slug={(await params).slug} />;
}

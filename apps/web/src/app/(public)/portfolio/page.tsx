import type { Metadata } from "next";
import { PortfolioPage } from "@/components/site/pages";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

const [title, description] = ui.en.meta.portfolio;
export const metadata: Metadata = routeMeta("portfolio", "en", title, description);

export default function Page() {
  return <PortfolioPage locale="en" />;
}

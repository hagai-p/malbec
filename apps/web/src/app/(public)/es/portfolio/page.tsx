import type { Metadata } from "next";
import { PortfolioPage } from "@/components/site/pages";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

const [title, description] = ui.es.meta.portfolio;
export const metadata: Metadata = routeMeta("portfolio", "es", title, description);

export default function Page() {
  return <PortfolioPage locale="es" />;
}

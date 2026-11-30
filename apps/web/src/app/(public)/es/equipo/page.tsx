import type { Metadata } from "next";
import { TeamPage } from "@/components/site/pages";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

const [title, description] = ui.es.meta.team;
export const metadata: Metadata = routeMeta("team", "es", title, description);

export default function Page() {
  return <TeamPage locale="es" />;
}

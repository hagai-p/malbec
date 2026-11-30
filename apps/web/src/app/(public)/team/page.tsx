import type { Metadata } from "next";
import { TeamPage } from "@/components/site/pages";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

const [title, description] = ui.en.meta.team;
export const metadata: Metadata = routeMeta("team", "en", title, description);

export default function Page() {
  return <TeamPage locale="en" />;
}

import type { Metadata } from "next";
import { HomePage } from "@/components/site/home";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = routeMeta("home", "en", ui.en.meta.homeTitle, ui.en.meta.homeDescription, true);

export default function Home() {
  return <HomePage locale="en" />;
}

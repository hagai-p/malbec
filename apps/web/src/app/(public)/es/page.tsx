import type { Metadata } from "next";
import { HomePage } from "@/components/site/home";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

export const metadata: Metadata = routeMeta("home", "es", ui.es.meta.homeTitle, ui.es.meta.homeDescription, true);

export default function Inicio() {
  return <HomePage locale="es" />;
}

import type { Metadata } from "next";
import { ContactPage } from "@/components/site/pages";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

const [title, description] = ui.es.meta.contact;
export const metadata: Metadata = routeMeta("contact", "es", title, description);

export default function Page() {
  return <ContactPage locale="es" />;
}

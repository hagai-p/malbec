import type { Metadata } from "next";
import { ContactPage } from "@/components/site/pages";
import { routeMeta } from "@/i18n/metadata";
import { ui } from "@/i18n/ui";

const [title, description] = ui.en.meta.contact;
export const metadata: Metadata = routeMeta("contact", "en", title, description);

export default function Page() {
  return <ContactPage locale="en" />;
}

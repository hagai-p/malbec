import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/lp", "/admin", "/dd", "/legal", "/es/legal", "/go/", "/api/"] }],
    sitemap: `${site.publicUrl}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Workspace pages hold private business records, so crawlers stay on the public pages.
const PRIVATE = ["/add", "/cash", "/expenses", "/followups", "/forecast", "/imports", "/invoices", "/overview", "/payments", "/team", "/setup", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: PRIVATE }, sitemap: `${SITE_URL}/sitemap.xml` };
}

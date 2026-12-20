import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site-content";

const baseUrl = siteUrl ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

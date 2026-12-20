import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site-content";

const baseUrl = siteUrl ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

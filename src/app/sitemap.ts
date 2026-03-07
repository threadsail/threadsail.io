import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/app/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const infoPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/info/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/info/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/info/support`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const appPages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${SITE_URL}/apps/${s.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...appPages,
    ...infoPages,
  ];
}

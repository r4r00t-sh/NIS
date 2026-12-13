import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getInsightSlugs } from "@/lib/insights";
import { services } from "@/content/services";
import { workItems } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/approach",
    "/work",
    "/insights",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path || "/"}`,
      lastModified: new Date(),
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: new Date(),
    })),
    ...workItems.map((item) => ({
      url: `${base}/work/${item.slug}`,
      lastModified: new Date(),
    })),
    ...getInsightSlugs().map((slug) => ({
      url: `${base}/insights/${slug}`,
      lastModified: new Date(),
    })),
  ];
}

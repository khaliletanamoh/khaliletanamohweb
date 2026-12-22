
import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://khaliletanamoh.com";
  const pages = ["", "/certificates", "/blog", "/contact"];

  return [
    ...pages.map((page, index) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: index === 0 ? 1 : 0.7,
    })),
    ...site.projects.map((project) => ({
      url: `${baseUrl}/products/${project.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

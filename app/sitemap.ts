import type { MetadataRoute } from "next";
import { projectSlugs } from "@/lib/project-details";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    { url: base, lastModified: new Date("2026-09-26"), changeFrequency: "monthly", priority: 1 },
    ...projectSlugs.map((slug) => ({
      url: `${base}/projects/${slug}`,
      lastModified: new Date("2026-09-29"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

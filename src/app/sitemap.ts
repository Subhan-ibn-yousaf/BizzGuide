import type { MetadataRoute } from "next";
import { coursePackages } from "@/data/courses";

const base = "https://bizguide.example";

const staticRoutes = [
  "",
  "/courses",
  "/how-to-join",
  "/steps-to-earn",
  "/earning-model",
  "/pricing",
  "/faq",
  "/sawalat",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...coursePackages.map((c) => ({
      url: `${base}/courses/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
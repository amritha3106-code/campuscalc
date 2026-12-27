import type { MetadataRoute } from "next";
import { UNIVERSITIES } from "@/lib/universities";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://campuscalc.in";
  const now = new Date();

  const staticRoutes = [
    "",
    "/cgpa-calculator",
    "/attendance-calculator",
    "/internal-marks-calculator",
    "/semester-card",
    "/about",
    "/privacy-policy",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route.includes("calculator") || route === "/semester-card" ? 0.9 : 0.4,
  }));

  const uniRoutes = UNIVERSITIES.map((uni) => ({
    url: `${baseUrl}/universities/${uni.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.95,
  }));

  return [...staticRoutes, ...uniRoutes];
}

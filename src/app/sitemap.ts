import type { MetadataRoute } from "next";
import { db } from "@/db";
import { states, cities } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://littleray.in";

  let allStates: Array<{ slug: string; status: string; updatedAt?: Date }> = [];
  let allCities: Array<{ slug: string; status: string; updatedAt?: Date }> = [];

  try {
    allStates = await db.select().from(states);
    allCities = await db.select().from(cities);
  } catch {
    // fallback if during initial build without DB connection
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/locations`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/calculator`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/ai-recommender`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/portfolio`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/shop`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/consultation`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
  ];

  const stateRoutes: MetadataRoute.Sitemap = allStates.map((st) => ({
    url: `${baseUrl}/locations/state/${st.slug}`,
    lastModified: new Date(),
    changeFrequency: st.status === "live" ? "weekly" : "monthly",
    priority: st.status === "live" ? 0.85 : 0.6,
  }));

  const cityRoutes: MetadataRoute.Sitemap = allCities.map((ct) => ({
    url: `${baseUrl}/locations/${ct.slug}`,
    lastModified: new Date(),
    changeFrequency: ct.status === "live" ? "weekly" : "monthly",
    priority: ct.status === "live" ? 0.85 : 0.5,
  }));

  return [...staticRoutes, ...stateRoutes, ...cityRoutes];
}

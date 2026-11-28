import type { MetadataRoute } from "next";
import { getPosts, getAllSeries } from "../lib/wordpress";

const BASE_URL = "https://dramix.dpdns.org";

export const revalidate = 3600; // Cache sitemap for 1 hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, seriesList] = await Promise.all([getPosts(), getAllSeries()]);

  // Determine site latest activity date from actual episode dates
  const latestPostDate = posts.length > 0 && posts[0].date ? new Date(posts[0].date) : new Date();

  // Static Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/category/pakistani-drama`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/turkish-drama`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/indian-drama`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/korean-drama`,
      lastModified: latestPostDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/dmca`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  // Dynamic Series Pages - lastModified based on latest episode in series
  const seriesRoutes: MetadataRoute.Sitemap = seriesList.map((series) => {
    const latestEp = series.episodes?.[0];
    const seriesLastMod = latestEp?.date ? new Date(latestEp.date) : latestPostDate;

    return {
      url: `${BASE_URL}/drama/${series.slug}`,
      lastModified: seriesLastMod,
      changeFrequency: "daily",
      priority: 0.85,
    };
  });

  // Dynamic Episode Watch Pages - accurate timestamp from sheet
  const episodeRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/watch/${post.id}`,
    lastModified: post.date ? new Date(post.date) : latestPostDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...seriesRoutes, ...episodeRoutes];
}

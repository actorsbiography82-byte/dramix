import type { MetadataRoute } from "next";
import { getPosts, getAllSeries } from "../lib/wordpress";

const BASE_URL = "https://dramix.dpdns.org";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, seriesList] = await Promise.all([getPosts(), getAllSeries()]);

  // Static Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/category/pakistani-drama`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/turkish-drama`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/indian-drama`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/korean-drama`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/dmca`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  // Dynamic Series Pages
  const seriesRoutes: MetadataRoute.Sitemap = seriesList.map((series) => ({
    url: `${BASE_URL}/drama/${series.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.85,
  }));

  // Dynamic Episode Watch Pages
  const episodeRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/watch/${post.id}`,
    lastModified: post.date ? new Date(post.date) : new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...seriesRoutes, ...episodeRoutes];
}

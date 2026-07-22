import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/how-it-works", "/privacy", "/terms", "/login", "/signup"];
  return routes.map((path) => ({
    url: `https://mycredscore.com${path}`,
    lastModified: new Date(),
  }));
}

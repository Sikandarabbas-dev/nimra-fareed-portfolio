import type { MetadataRoute } from "next";

const base = "https://nimrafareed.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/research", "/publications", "/experience", "/contact"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}

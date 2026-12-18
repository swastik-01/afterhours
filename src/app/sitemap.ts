import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://afterhours-concept.example";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/lineup`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/posters`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/tickets`, changeFrequency: "weekly", priority: 0.85 },
  ];
}

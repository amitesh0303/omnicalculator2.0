import type { MetadataRoute } from "next";
import { categories } from "@/lib/calculators/categories";
import { calculators } from "@/lib/calculators/registry";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/calculators`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/disclaimer`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${site.url}/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const calculatorPages: MetadataRoute.Sitemap = calculators.map((c) => ({
    url: `${site.url}/calculators/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...calculatorPages];
}

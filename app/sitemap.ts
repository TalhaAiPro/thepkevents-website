import type { MetadataRoute } from "next";
import { site, products } from "@/lib/site";
import { posts } from "@/lib/blog";

/** sitemap.xml — sab pages. Naya page banayein to yahan add karein. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/costumes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/rent`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/blog`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${site.url}/costumes/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));
  const blogPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...staticPages, ...productPages, ...blogPages];
}

import type { MetadataRoute } from "next";
import { plugin, posts, projects } from "@/content";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  if (!site) return [];

  const lastModified = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: new URL("/", site).href, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: new URL("/projects", site).href, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: new URL("/about", site).href, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: new URL("/blogs", site).href, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = [...projects, plugin].map((project) => ({
    url: new URL(`/projects/${project.slug}`, site).href,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: new URL(`/blogs/${post.slug}`, site).href,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}

import type { MetadataRoute } from "next";
import { projects, posts, plugin } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL;
  if (!site) return [];
  return [
    "/",
    "/about",
    "/projects",
    "/blogs",
    ...[...projects, plugin].map((p) => "/projects/" + p.slug),
    ...posts.map((p) => "/blogs/" + p.slug),
  ].map((path) => ({ url: new URL(path, site).href }));
}

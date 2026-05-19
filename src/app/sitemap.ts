import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/content";

export const dynamic = "force-static";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/konzept",
    "/produkte",
    "/angebot",
    "/beratung",
    "/ratgeber",
    "/kontakt",
    "/impressum",
    "/datenschutz",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${baseUrl}/ratgeber/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...blogEntries];
}

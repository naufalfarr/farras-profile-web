import { config } from "@/config";
import { getPublishedPosts } from "@/lib/posts";
import type { MetadataRoute } from "next";
import urlJoin from "url-join";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const result = await getPublishedPosts({ limit: "all" });
  return [
    {
      url: urlJoin(config.baseUrl, "blog"),
      lastModified: new Date(),
      priority: 0.8,
    },
    ...result.posts.map((post) => ({
      url: urlJoin(config.baseUrl, "blog", post.slug),
      lastModified: new Date(post.updatedAt),
      priority: 0.8,
    })),
  ];
}

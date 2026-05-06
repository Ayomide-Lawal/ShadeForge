import type { MetadataRoute } from "next";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../convex/_generated/api";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shadeforge.app";
const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

const SITEMAP_PAGE_SIZE = 200;

async function fetchPublicLooks(): Promise<
  Array<{ id: string; updatedAt: number }>
> {
  if (!convexUrl) return [];
  const client = new ConvexHttpClient(convexUrl);
  try {
    const result = await client.query(api.looks.communityFeed, {
      paginationOpts: { numItems: SITEMAP_PAGE_SIZE, cursor: null },
    });
    return result.page.map((look) => ({
      id: look._id,
      updatedAt: look.updatedAt,
    }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/forge`,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const looks = await fetchPublicLooks();
  const lookEntries: MetadataRoute.Sitemap = looks.map(
    ({ id, updatedAt }) => ({
      url: `${SITE_URL}/look/${id}`,
      lastModified: new Date(updatedAt),
      changeFrequency: "weekly",
      priority: 0.6,
    }),
  );

  return [...staticEntries, ...lookEntries];
}

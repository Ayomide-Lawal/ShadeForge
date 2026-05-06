import type { Metadata } from "next";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import LookPageClient from "@/components/features/look/LookPageClient";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

async function fetchLook(id: string) {
  if (!convexUrl) return null;
  try {
    const client = new ConvexHttpClient(convexUrl);
    return await client.query(api.looks.getById, { id: id as Id<"looks"> });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const look = await fetchLook(id);
  if (!look) {
    return {
      title: "Look not found — Shadeforge",
      description: "This look doesn't exist or isn't shared.",
    };
  }
  const title = `${look.name} by @${look.ownerUsername} — Shadeforge`;
  return {
    title,
    description: look.styleRationale,
    openGraph: {
      title,
      description: look.styleRationale,
      type: "article",
      images: ["/og-image.svg"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: look.styleRationale,
      images: ["/og-image.svg"],
    },
  };
}

export default async function LookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LookPageClient id={id} />;
}

"use client";

import dynamic from "next/dynamic";

// Convex hooks need providers — same SSR-skip pattern as homepage and vault.
const CommunityFeedClient = dynamic(
  () => import("@/components/features/community/CommunityFeedClient"),
  { ssr: false },
);

export default function ForgePage() {
  return <CommunityFeedClient />;
}

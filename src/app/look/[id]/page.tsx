"use client";

import { use } from "react";
import dynamic from "next/dynamic";

// Convex hooks + auth state require providers; skip SSR for the same reason
// the homepage and vault do.
const LookPageClient = dynamic(
  () => import("@/components/features/look/LookPageClient"),
  { ssr: false },
);

export default function LookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <LookPageClient id={id} />;
}

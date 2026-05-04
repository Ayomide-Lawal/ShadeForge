"use client";

import dynamic from "next/dynamic";

// Skip SSR — the homepage uses Convex actions and Clerk's useUser, which
// require providers that aren't safely available at build-time prerender.
const HomeClient = dynamic(
  () => import("@/components/features/vibe/HomeClient"),
  { ssr: false },
);

export default function Home() {
  return <HomeClient />;
}

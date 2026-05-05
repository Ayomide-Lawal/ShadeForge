"use client";

import dynamic from "next/dynamic";

// Vault uses Convex hooks + Clerk's auth state; skip SSR for the same reason
// the homepage does — providers aren't safely available at build-time prerender.
const VaultClient = dynamic(
  () => import("@/components/features/vault/VaultClient"),
  { ssr: false },
);

export default function VaultPage() {
  return <VaultClient />;
}

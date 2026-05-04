"use client";

import { ReactNode, useState } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ToastProvider } from "@/components/ui";
import { ConvexAuthSync } from "@/components/auth/ConvexAuthSync";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() =>
    convexUrl ? new ConvexReactClient(convexUrl) : null,
  );

  if (!client) {
    if (typeof window !== "undefined") {
      console.warn(
        "NEXT_PUBLIC_CONVEX_URL is not set — run `npx convex dev` to provision a deployment.",
      );
    }
    return <ToastProvider>{children}</ToastProvider>;
  }

  if (!clerkPublishableKey) {
    if (typeof window !== "undefined") {
      console.warn(
        "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is not set — auth-gated features will be disabled.",
      );
    }
    return (
      <ConvexProvider client={client}>
        <ToastProvider>{children}</ToastProvider>
      </ConvexProvider>
    );
  }

  return (
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <ConvexProviderWithClerk client={client} useAuth={useAuth}>
        <ConvexAuthSync />
        <ToastProvider>{children}</ToastProvider>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

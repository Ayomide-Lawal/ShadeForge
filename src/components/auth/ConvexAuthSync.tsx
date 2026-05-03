"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { anyApi } from "convex/server";

// Untyped function reference — once `npx convex dev` generates
// `convex/_generated/api.ts`, swap this for `api.users.upsert`.
const upsertUser = anyApi.users.upsert;

export function ConvexAuthSync() {
  const { isSignedIn, user } = useUser();
  const upsert = useMutation(upsertUser);

  useEffect(() => {
    if (!isSignedIn || !user) return;
    upsert({}).catch((err) => {
      console.error("users.upsert failed:", err);
    });
  }, [isSignedIn, user, upsert]);

  return null;
}

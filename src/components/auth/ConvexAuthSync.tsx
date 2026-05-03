"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

export function ConvexAuthSync() {
  const { isSignedIn, user } = useUser();
  const upsert = useMutation(api.users.upsert);

  useEffect(() => {
    if (!isSignedIn || !user) return;
    upsert({}).catch((err) => {
      console.error("users.upsert failed:", err);
    });
  }, [isSignedIn, user, upsert]);

  return null;
}

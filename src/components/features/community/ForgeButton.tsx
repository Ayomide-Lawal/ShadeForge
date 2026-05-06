"use client";

import { ReactNode, useCallback, useState } from "react";
import Link from "next/link";
import { useMutation } from "convex/react";
import { useClerk, useUser } from "@clerk/nextjs";
import { Hammer } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import { Button, useToast } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";

type ForgeButtonProps = {
  sourceId: Id<"looks">;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  onForged?: (newId: Id<"looks">) => void;
};

export function ForgeButton({
  sourceId,
  variant = "secondary",
  fullWidth,
  onForged,
}: ForgeButtonProps) {
  const { isSignedIn } = useUser();
  const clerk = useClerk();
  const forge = useMutation(api.looks.forge);
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);

  const handleClick = useCallback(async () => {
    if (!isSignedIn) {
      clerk.openSignIn?.();
      return;
    }
    setBusy(true);
    try {
      const newId = await forge({ sourceId });
      trackEvent("look_forged");
      const message: ReactNode = (
        <span>
          Forged. Now in your vault.{" "}
          <Link
            href="/vault"
            className="underline underline-offset-2 hover:text-ember"
          >
            View in Vault
          </Link>
        </span>
      );
      toast(message, "success");
      onForged?.(newId);
    } catch {
      toast("Couldn't forge that look. Try again.", "error");
    } finally {
      setBusy(false);
    }
  }, [isSignedIn, clerk, forge, sourceId, toast, onForged]);

  return (
    <Button
      variant={variant}
      fullWidth={fullWidth}
      onClick={handleClick}
      disabled={busy}
      icon={<Hammer size={16} aria-hidden />}
    >
      {busy ? "Forging…" : "Forge This"}
    </Button>
  );
}

"use client";

import { Badge, Button, Card, Skeleton } from "@/components/ui";
import { ArmorSlotRow } from "@/components/features/look/ArmorSlotRow";
import type { GuardianClass, RecommendationResult } from "@/lib/types";
import { cn } from "@/lib/utils";

type RecommendationCardProps = {
  recommendation: RecommendationResult;
  guardianClass: GuardianClass;
  isSaving?: boolean;
  onSave: () => void;
  onTryAgain: () => void;
};

const CLASS_BADGE: Record<GuardianClass, "hunter" | "warlock" | "titan"> = {
  Hunter: "hunter",
  Warlock: "warlock",
  Titan: "titan",
};

export function RecommendationCard({
  recommendation,
  guardianClass,
  isSaving,
  onSave,
  onTryAgain,
}: RecommendationCardProps) {
  return (
    <Card className={cn("animate-[fadeIn_200ms_ease-out]")}>
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-heading text-2xl text-ghost">
          {recommendation.lookName}
        </h2>
        <Badge variant={CLASS_BADGE[guardianClass]}>{guardianClass}</Badge>
      </div>

      {recommendation.colorPalette.length > 0 ? (
        <div
          className="mt-4 flex gap-2"
          aria-label="Color palette"
        >
          {recommendation.colorPalette.map((hex, index) => (
            <span
              key={`${hex}-${index}`}
              className="h-6 w-6 rounded-pill border border-edge"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-4">
        {recommendation.armorSlots.map((slot) => (
          <ArmorSlotRow
            key={`${slot.slot}-${slot.itemHash}`}
            armorSlot={slot}
            showRationale
          />
        ))}
      </div>

      <p className="mt-6 text-base text-mist">
        {recommendation.styleRationale}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          variant="primary"
          onClick={onSave}
          disabled={isSaving}
          fullWidth
        >
          {isSaving ? "Saving…" : "Save to Vault"}
        </Button>
        <Button
          variant="secondary"
          onClick={onTryAgain}
          disabled={isSaving}
          fullWidth
        >
          Try Again
        </Button>
      </div>
    </Card>
  );
}

export function RecommendationCardSkeleton() {
  return (
    <Card>
      <Skeleton className="h-8 w-2/3" />
      <div className="mt-4 flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-6 w-6 rounded-pill" />
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="h-12 w-12 rounded-image" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-1/4" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
      <Skeleton className="mt-6 h-16 w-full" />
    </Card>
  );
}

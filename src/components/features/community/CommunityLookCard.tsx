"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge, Card, Skeleton } from "@/components/ui";
import { ShaderSwatch } from "@/components/features/look/ShaderSwatch";
import { ForgeButton } from "./ForgeButton";
import { bungieIcon } from "@/lib/bungie";
import type { Id } from "../../../../convex/_generated/dataModel";
import type { GuardianClass, LookArmorSlot } from "@/lib/types";

type CommunityLook = {
  _id: Id<"looks">;
  name: string;
  guardianClass: GuardianClass;
  armorSlots: LookArmorSlot[];
  colorPalette: string[];
  ownerUsername: string;
  forgeCount: number;
  createdAt: number;
};

type CommunityLookCardProps = {
  look: CommunityLook;
};

const CLASS_BADGE: Record<GuardianClass, "hunter" | "warlock" | "titan"> = {
  Hunter: "hunter",
  Warlock: "warlock",
  Titan: "titan",
};

export function CommunityLookCard({ look }: CommunityLookCardProps) {
  return (
    <Card interactive className="flex h-full flex-col gap-4">
      <Link
        href={`/look/${look._id}`}
        className="flex flex-1 flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
        aria-label={`View ${look.name} by @${look.ownerUsername}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="font-heading text-lg leading-tight text-ghost">
              {look.name}
            </h3>
            <p className="mt-0.5 text-xs text-mist">@{look.ownerUsername}</p>
          </div>
          <Badge variant={CLASS_BADGE[look.guardianClass]}>
            {look.guardianClass}
          </Badge>
        </div>

        <div className="flex items-center gap-2" aria-label="Armor slots">
          {look.armorSlots.map((slot) => (
            <Image
              key={`${slot.slot}-${slot.itemHash}`}
              src={bungieIcon(slot.iconUrl)}
              alt={slot.itemName}
              width={32}
              height={32}
              className="rounded-image border border-edge"
              unoptimized
            />
          ))}
        </div>

        <div className="flex items-center gap-2" aria-label="Shaders">
          {look.armorSlots.map((slot) => (
            <ShaderSwatch
              key={`shader-${slot.slot}-${slot.itemHash}`}
              shaderIconUrl={slot.shaderIconUrl}
              shaderName={slot.shaderName}
              size={16}
            />
          ))}
        </div>

        {look.colorPalette.length > 0 ? (
          <div className="flex items-center gap-2" aria-label="Color palette">
            {look.colorPalette.slice(0, 4).map((hex, index) => (
              <span
                key={`${hex}-${index}`}
                className="h-4 w-4 rounded-pill border border-edge"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        ) : null}

        <p className="text-xs text-fade">
          Forged by {look.forgeCount}{" "}
          {look.forgeCount === 1 ? "Guardian" : "Guardians"}
        </p>
      </Link>

      <ForgeButton sourceId={look._id} fullWidth />
    </Card>
  );
}

export function CommunityLookCardSkeleton() {
  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-1">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
        <Skeleton className="h-5 w-16 rounded-pill" />
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-8 rounded-image" />
        ))}
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-4 rounded-pill" />
        ))}
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-4 rounded-pill" />
        ))}
      </div>
      <Skeleton className="h-3 w-32" />
      <Skeleton className="h-12 w-full" />
    </Card>
  );
}

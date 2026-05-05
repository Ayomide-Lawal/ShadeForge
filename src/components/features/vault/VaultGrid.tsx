"use client";

import { LookCard, LookCardSkeleton } from "./LookCard";
import type { GuardianClass, LookArmorSlot } from "@/lib/types";

type VaultLook = {
  _id: string;
  name: string;
  guardianClass: GuardianClass;
  armorSlots: LookArmorSlot[];
  colorPalette: string[];
  createdAt: number;
};

type VaultGridProps = {
  looks: VaultLook[];
};

export function VaultGrid({ looks }: VaultGridProps) {
  return (
    <ul
      className="grid list-none gap-6"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      }}
    >
      {looks.map((look) => (
        <li key={look._id}>
          <LookCard look={look} />
        </li>
      ))}
    </ul>
  );
}

export function VaultGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul
      className="grid list-none gap-6"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      }}
      aria-busy="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <LookCardSkeleton />
        </li>
      ))}
    </ul>
  );
}

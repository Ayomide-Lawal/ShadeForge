"use client";

import { cn } from "@/lib/utils";
import type { GuardianClass } from "@/lib/types";

export type VaultFilterValue = GuardianClass | "All";

const OPTIONS: VaultFilterValue[] = ["All", "Hunter", "Warlock", "Titan"];

type ClassFilterProps = {
  value: VaultFilterValue;
  onChange: (value: VaultFilterValue) => void;
  className?: string;
};

export function ClassFilter({ value, onChange, className }: ClassFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Filter looks by class"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {OPTIONS.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-pill border px-4 py-1.5 text-sm transition duration-base",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge",
              selected
                ? "border-forge bg-forge text-ghost"
                : "border-edge bg-lift text-mist hover:text-ghost",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

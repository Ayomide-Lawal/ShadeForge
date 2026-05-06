"use client";

import { cn } from "@/lib/utils";
import type { GuardianClass } from "@/lib/types";

const CLASSES: GuardianClass[] = ["Hunter", "Warlock", "Titan"];

type ClassSelectorProps = {
  value: GuardianClass | null;
  onChange: (value: GuardianClass) => void;
  disabled?: boolean;
};

export function ClassSelector({
  value,
  onChange,
  disabled,
}: ClassSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Guardian class"
      className="flex gap-3"
    >
      {CLASSES.map((cls) => {
        const isSelected = value === cls;
        return (
          <button
            key={cls}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onChange(cls)}
            className={cn(
              "min-h-11 rounded-button border px-5 py-2.5 text-sm font-medium transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge",
              isSelected
                ? "border-forge bg-forge text-white"
                : "border-edge bg-deep text-mist hover:bg-lift",
              disabled && "opacity-50 cursor-not-allowed",
            )}
          >
            {cls}
          </button>
        );
      })}
    </div>
  );
}

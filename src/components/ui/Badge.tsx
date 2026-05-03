import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "hunter" | "warlock" | "titan";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-edge bg-lift text-mist",
  hunter: "border-solar/40 bg-solar/10 text-solar",
  warlock: "border-forge/40 bg-forge/10 text-forge",
  titan: "border-radiant/40 bg-radiant/10 text-radiant",
};

export function Badge({
  className,
  variant = "default",
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border px-3 py-1 text-xs font-medium",
        variantClasses[variant],
        className,
      )}
      {...rest}
    />
  );
}

import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, interactive, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-card border border-edge bg-deep p-6 shadow-card transition duration-base",
        interactive &&
          "cursor-pointer hover:-translate-y-0.5 hover:bg-lift hover:shadow-raised",
        className,
      )}
      {...rest}
    />
  );
});

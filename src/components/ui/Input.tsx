import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-button border border-edge bg-deep p-3 text-base text-ghost placeholder:text-fade transition-colors duration-fast focus:outline-none focus:border-forge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge",
        className,
      )}
      {...rest}
    />
  );
});

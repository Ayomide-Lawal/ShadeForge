import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
  fullWidth?: boolean;
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-button px-6 py-3 text-base font-medium transition-colors duration-fast disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-forge text-white hover:bg-ember",
  secondary:
    "border border-edge bg-transparent text-ghost hover:bg-lift",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant = "primary", icon, fullWidth, children, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          fullWidth && "w-full",
          className,
        )}
        {...rest}
      >
        {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
        {children}
      </button>
    );
  },
);

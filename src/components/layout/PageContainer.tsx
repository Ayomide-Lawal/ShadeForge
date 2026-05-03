import { cn } from "@/lib/utils";

export function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-content px-6 pt-20 md:px-12",
        className,
      )}
    >
      {children}
    </div>
  );
}

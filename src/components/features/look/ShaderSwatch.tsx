import Image from "next/image";
import { bungieIcon } from "@/lib/bungie";
import { cn } from "@/lib/utils";

type ShaderSwatchProps = {
  shaderIconUrl?: string | null;
  shaderName?: string | null;
  size?: number;
  className?: string;
};

export function ShaderSwatch({
  shaderIconUrl,
  shaderName,
  size = 20,
  className,
}: ShaderSwatchProps) {
  const label = shaderName ?? "Shader";
  if (shaderIconUrl) {
    return (
      <Image
        src={bungieIcon(shaderIconUrl)}
        alt={label}
        width={size}
        height={size}
        className={cn(
          "rounded-pill border border-edge object-cover",
          className,
        )}
        unoptimized
      />
    );
  }
  return (
    <span
      aria-label={label}
      role="img"
      className={cn("inline-block rounded-pill bg-lift", className)}
      style={{ width: size, height: size }}
    />
  );
}

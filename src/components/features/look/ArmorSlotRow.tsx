import Image from "next/image";
import { bungieIcon } from "@/lib/bungie";
import type { LookArmorSlot } from "@/lib/types";
import { ShaderSwatch } from "./ShaderSwatch";

type ArmorSlotRowProps = {
  armorSlot: LookArmorSlot;
  iconSize?: number;
  showRationale?: boolean;
};

const SLOT_LABEL: Record<LookArmorSlot["slot"], string> = {
  Helmet: "Helmet",
  Gauntlets: "Gauntlets",
  ChestArmor: "Chest",
  LegArmor: "Legs",
  ClassItem: "Class Item",
};

export function ArmorSlotRow({
  armorSlot,
  iconSize = 48,
  showRationale,
}: ArmorSlotRowProps) {
  const hasIcon = Boolean(armorSlot.iconUrl);
  return (
    <div className="flex items-start gap-4">
      <div
        className="shrink-0 overflow-hidden rounded-image border border-edge bg-lift"
        style={{ width: iconSize, height: iconSize }}
      >
        {hasIcon ? (
          <Image
            src={bungieIcon(armorSlot.iconUrl)}
            alt={armorSlot.itemName}
            width={iconSize}
            height={iconSize}
            unoptimized
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <span className="text-xs uppercase tracking-wide text-fade">
          {SLOT_LABEL[armorSlot.slot]}
        </span>
        <span className="text-sm font-medium text-ghost">
          {armorSlot.itemName}
        </span>
        {(armorSlot.shaderName || armorSlot.shaderIconUrl) && (
          <div className="flex items-center gap-2">
            <ShaderSwatch
              shaderIconUrl={armorSlot.shaderIconUrl}
              shaderName={armorSlot.shaderName}
            />
            <span className="text-xs text-mist">
              {armorSlot.shaderName ?? "Shader"}
            </span>
          </div>
        )}
        {showRationale && armorSlot.shaderRationale ? (
          <p className="text-xs leading-snug text-fade">
            {armorSlot.shaderRationale}
          </p>
        ) : null}
      </div>
    </div>
  );
}

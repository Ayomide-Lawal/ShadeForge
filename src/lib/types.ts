export type GuardianClass = "Hunter" | "Warlock" | "Titan";

export type ArmorSlot =
  | "Helmet"
  | "Gauntlets"
  | "ChestArmor"
  | "LegArmor"
  | "ClassItem";

export type LookArmorSlot = {
  slot: ArmorSlot;
  itemHash: number;
  itemName: string;
  iconUrl: string;
  shaderHash?: number;
  shaderName?: string;
  shaderIconUrl?: string;
  shaderRationale?: string;
};

export type Look = {
  _id: string;
  userId: string;
  name: string;
  guardianClass: GuardianClass;
  vibePrompt: string;
  styleRationale: string;
  colorPalette: string[];
  armorSlots: LookArmorSlot[];
  isPublic: boolean;
  forgedFromId?: string;
  forgeCount: number;
  createdAt: number;
  updatedAt: number;
};

export type ManifestItem = {
  _id: string;
  itemHash: number;
  itemName: string;
  itemType: string;
  itemSubType?: string;
  classType?: number;
  iconPath: string;
  flavorText?: string;
  colorPalette?: string[];
  manifestVersion: string;
  fetchedAt: number;
};

export type RecommendationResult = {
  lookName: string;
  styleRationale: string;
  colorPalette: string[];
  armorSlots: LookArmorSlot[];
};

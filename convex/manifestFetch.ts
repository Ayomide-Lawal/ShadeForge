"use node";

import { internalAction } from "./_generated/server";
import { internal } from "./_generated/api";

const ITEM_TYPE_ARMOR = 2;
const ITEM_TYPE_SHADER = 19;

const ARMOR_SUBTYPE_LABEL: Record<number, string> = {
  26: "Helmet",
  27: "Gauntlets",
  28: "ChestArmor",
  29: "LegArmor",
  30: "ClassItem",
};

const BATCH_SIZE = 100;

type BungieManifestRoot = {
  Response: {
    version: string;
    jsonWorldComponentContentPaths: {
      en: {
        DestinyInventoryItemDefinition: string;
      };
    };
  };
};

type BungieItemDefinition = {
  hash: number;
  itemType: number;
  itemSubType?: number;
  classType?: number;
  flavorText?: string;
  displayProperties?: {
    name?: string;
    icon?: string;
  };
};

type ManifestItemInsert = {
  itemHash: number;
  itemName: string;
  itemType: string;
  itemSubType?: string;
  classType?: number;
  iconPath: string;
  flavorText?: string;
  manifestVersion: string;
};

export const fetchAndCache = internalAction({
  args: {},
  handler: async (ctx) => {
    const apiKey = process.env.BUNGIE_API_KEY;
    if (!apiKey) {
      throw new Error("BUNGIE_API_KEY is not set on the Convex deployment");
    }

    const metaRes = await fetch(
      "https://www.bungie.net/Platform/Destiny2/Manifest/",
      { headers: { "X-API-Key": apiKey } },
    );
    if (!metaRes.ok) {
      throw new Error(
        `Bungie manifest meta request failed: ${metaRes.status}`,
      );
    }
    const meta = (await metaRes.json()) as BungieManifestRoot;
    const version = meta.Response.version;
    const itemDefPath =
      meta.Response.jsonWorldComponentContentPaths.en
        .DestinyInventoryItemDefinition;

    const itemsRes = await fetch(`https://www.bungie.net${itemDefPath}`);
    if (!itemsRes.ok) {
      throw new Error(
        `Bungie item definitions fetch failed: ${itemsRes.status}`,
      );
    }
    let defs: Record<string, BungieItemDefinition> | null =
      (await itemsRes.json()) as Record<string, BungieItemDefinition>;

    const items: ManifestItemInsert[] = [];
    for (const key in defs) {
      const def = defs[key];
      const isArmor = def.itemType === ITEM_TYPE_ARMOR;
      const isShader = def.itemType === ITEM_TYPE_SHADER;
      if (!isArmor && !isShader) continue;

      const name = def.displayProperties?.name;
      if (!name) continue;

      const subTypeLabel =
        isArmor && def.itemSubType !== undefined
          ? ARMOR_SUBTYPE_LABEL[def.itemSubType]
          : undefined;

      if (isArmor && !subTypeLabel) continue;

      items.push({
        itemHash: def.hash,
        itemName: name,
        itemType: isArmor ? "Armor" : "Shader",
        itemSubType: subTypeLabel,
        classType: def.classType,
        iconPath: def.displayProperties?.icon ?? "",
        flavorText: def.flavorText || undefined,
        manifestVersion: version,
      });
    }

    defs = null;

    for (let i = 0; i < items.length; i += BATCH_SIZE) {
      const batch = items.slice(i, i + BATCH_SIZE);
      await ctx.runMutation(internal.manifest.batchUpsert, {
        items: batch,
      });
    }

    await ctx.runMutation(internal.manifest.updateMeta, {
      version,
      itemCount: items.length,
    });

    return { itemCount: items.length, version };
  },
});

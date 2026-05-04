import { v } from "convex/values";
import {
  internalAction,
  internalMutation,
  internalQuery,
  query,
} from "./_generated/server";
import { internal } from "./_generated/api";

// Bungie DestinyItemType
const ITEM_TYPE_ARMOR = 2;
const ITEM_TYPE_SHADER = 19;

// Bungie DestinyItemSubType for armor slots → Shadeforge slot strings
const ARMOR_SUBTYPE_LABEL: Record<number, string> = {
  26: "Helmet",
  27: "Gauntlets",
  28: "ChestArmor",
  29: "LegArmor",
  30: "ClassItem",
};

const BATCH_SIZE = 100;

const itemValidator = v.object({
  itemHash: v.number(),
  itemName: v.string(),
  itemType: v.string(),
  itemSubType: v.optional(v.string()),
  classType: v.optional(v.number()),
  iconPath: v.string(),
  flavorText: v.optional(v.string()),
  manifestVersion: v.string(),
});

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
    const defs = (await itemsRes.json()) as Record<
      string,
      BungieItemDefinition
    >;

    const items: Array<typeof itemValidator.type> = [];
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

      // For armor, drop items that don't fit one of the five wearable slots.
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

export const batchUpsert = internalMutation({
  args: { items: v.array(itemValidator) },
  handler: async (ctx, { items }) => {
    const now = Date.now();
    for (const item of items) {
      const existing = await ctx.db
        .query("manifestItems")
        .withIndex("by_hash", (q) => q.eq("itemHash", item.itemHash))
        .first();

      if (existing) {
        await ctx.db.patch(existing._id, { ...item, fetchedAt: now });
      } else {
        await ctx.db.insert("manifestItems", { ...item, fetchedAt: now });
      }
    }
  },
});

export const updateMeta = internalMutation({
  args: {
    version: v.string(),
    itemCount: v.number(),
  },
  handler: async (ctx, { version, itemCount }) => {
    const existing = await ctx.db.query("manifestMeta").first();
    const now = Date.now();
    if (existing) {
      await ctx.db.patch(existing._id, {
        version,
        itemCount,
        lastFetchedAt: now,
      });
    } else {
      await ctx.db.insert("manifestMeta", {
        version,
        itemCount,
        lastFetchedAt: now,
      });
    }
  },
});

export const getMeta = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("manifestMeta").first();
  },
});

const ARMOR_POOL_SIZE = 80;
const SHADER_POOL_SIZE = 50;

// Bungie classType mapping. AI recommendation pairs the user's chosen class
// with both its dedicated armor (classType === <0|1|2>) and the universal
// armor pieces (classType === 3 = Classless).
const CLASSTYPE_CLASSLESS = 3;

export const getArmorForClass = internalQuery({
  args: { classType: v.number() },
  handler: async (ctx, { classType }) => {
    const classSpecific = await ctx.db
      .query("manifestItems")
      .withIndex("by_type_class", (q) =>
        q.eq("itemType", "Armor").eq("classType", classType),
      )
      .take(ARMOR_POOL_SIZE);

    const classless = await ctx.db
      .query("manifestItems")
      .withIndex("by_type_class", (q) =>
        q.eq("itemType", "Armor").eq("classType", CLASSTYPE_CLASSLESS),
      )
      .take(ARMOR_POOL_SIZE);

    return [...classSpecific, ...classless].slice(0, ARMOR_POOL_SIZE);
  },
});

export const getShadersPool = internalQuery({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("manifestItems")
      .withIndex("by_type", (q) => q.eq("itemType", "Shader"))
      .take(SHADER_POOL_SIZE);
  },
});

export const getItemsByHashes = internalQuery({
  args: { hashes: v.array(v.number()) },
  handler: async (ctx, { hashes }) => {
    const results = await Promise.all(
      hashes.map((hash) =>
        ctx.db
          .query("manifestItems")
          .withIndex("by_hash", (q) => q.eq("itemHash", hash))
          .first(),
      ),
    );
    return results.filter(
      (item): item is NonNullable<typeof item> => item !== null,
    );
  },
});

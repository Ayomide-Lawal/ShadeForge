import { v } from "convex/values";
import {
  internalMutation,
  internalQuery,
  query,
} from "./_generated/server";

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

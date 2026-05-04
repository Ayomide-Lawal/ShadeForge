import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    username: v.string(),
    email: v.string(),
    avatarUrl: v.optional(v.string()),
    bio: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_username", ["username"]),

  looks: defineTable({
    userId: v.id("users"),
    name: v.string(),
    guardianClass: v.union(
      v.literal("Hunter"),
      v.literal("Warlock"),
      v.literal("Titan"),
    ),
    vibePrompt: v.string(),
    styleRationale: v.string(),
    colorPalette: v.array(v.string()),
    armorSlots: v.array(
      v.object({
        slot: v.union(
          v.literal("Helmet"),
          v.literal("Gauntlets"),
          v.literal("ChestArmor"),
          v.literal("LegArmor"),
          v.literal("ClassItem"),
        ),
        itemHash: v.number(),
        itemName: v.string(),
        iconUrl: v.string(),
        shaderHash: v.optional(v.number()),
        shaderName: v.optional(v.string()),
        shaderIconUrl: v.optional(v.string()),
        shaderRationale: v.optional(v.string()),
      }),
    ),
    isPublic: v.boolean(),
    forgedFromId: v.optional(v.id("looks")),
    forgeCount: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_class", ["userId", "guardianClass"])
    .index("by_public", ["isPublic"])
    .index("by_public_created", ["isPublic", "createdAt"])
    .index("by_forge_count", ["isPublic", "forgeCount"]),

  manifestItems: defineTable({
    itemHash: v.number(),
    itemName: v.string(),
    itemType: v.string(),
    itemSubType: v.optional(v.string()),
    classType: v.optional(v.number()),
    iconPath: v.string(),
    flavorText: v.optional(v.string()),
    colorPalette: v.optional(v.array(v.string())),
    manifestVersion: v.string(),
    fetchedAt: v.number(),
  })
    .index("by_hash", ["itemHash"])
    .index("by_type", ["itemType"])
    .index("by_type_class", ["itemType", "classType"]),

  manifestMeta: defineTable({
    version: v.string(),
    lastFetchedAt: v.number(),
    itemCount: v.number(),
  }),
});

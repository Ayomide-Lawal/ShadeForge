import { v, ConvexError } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { Doc, Id } from "./_generated/dataModel";

const guardianClassValidator = v.union(
  v.literal("Hunter"),
  v.literal("Warlock"),
  v.literal("Titan"),
);

const armorSlotValidator = v.object({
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
});

const NAME_MIN = 1;
const NAME_MAX = 60;

async function requireUser(
  ctx: { auth: { getUserIdentity: () => Promise<{ subject: string } | null> } },
) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new ConvexError("Not authenticated");
  }
  return identity;
}

export const save = mutation({
  args: {
    name: v.string(),
    guardianClass: guardianClassValidator,
    vibePrompt: v.string(),
    styleRationale: v.string(),
    colorPalette: v.array(v.string()),
    armorSlots: v.array(armorSlotValidator),
    forgedFromId: v.optional(v.id("looks")),
  },
  handler: async (ctx, args) => {
    const identity = await requireUser(ctx);

    const trimmed = args.name.trim();
    if (trimmed.length < NAME_MIN || trimmed.length > NAME_MAX) {
      throw new ConvexError("Name must be 1-60 characters");
    }

    const owner = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!owner) {
      throw new ConvexError("User record missing — re-sign in to provision it");
    }

    const now = Date.now();
    return await ctx.db.insert("looks", {
      userId: owner._id,
      name: trimmed,
      guardianClass: args.guardianClass,
      vibePrompt: args.vibePrompt,
      styleRationale: args.styleRationale,
      colorPalette: args.colorPalette,
      armorSlots: args.armorSlots,
      isPublic: false,
      forgedFromId: args.forgedFromId,
      forgeCount: 0,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const myVault = query({
  args: {
    guardianClass: v.optional(
      v.union(
        v.literal("Hunter"),
        v.literal("Warlock"),
        v.literal("Titan"),
        v.literal("All"),
      ),
    ),
  },
  handler: async (ctx, { guardianClass }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const owner = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!owner) return [];

    let looks: Doc<"looks">[];
    if (
      guardianClass &&
      guardianClass !== "All"
    ) {
      looks = await ctx.db
        .query("looks")
        .withIndex("by_user_class", (q) =>
          q.eq("userId", owner._id).eq("guardianClass", guardianClass),
        )
        .collect();
    } else {
      looks = await ctx.db
        .query("looks")
        .withIndex("by_user", (q) => q.eq("userId", owner._id))
        .collect();
    }

    return looks.sort((a, b) => b.createdAt - a.createdAt);
  },
});

export const getById = query({
  args: { id: v.id("looks") },
  handler: async (ctx, { id }) => {
    const look = await ctx.db.get(id);
    if (!look) return null;

    const owner = await ctx.db.get(look.userId);
    if (!owner) return null;

    const identity = await ctx.auth.getUserIdentity();
    const viewerClerkId = identity?.subject ?? null;
    const isOwner = viewerClerkId === owner.clerkId;

    // Private looks are 404 to non-owners — don't leak existence.
    if (!look.isPublic && !isOwner) {
      return null;
    }

    return {
      ...look,
      isOwner,
      ownerUsername: owner.username,
      ownerClerkId: owner.clerkId,
    };
  },
});

export const rename = mutation({
  args: { id: v.id("looks"), name: v.string() },
  handler: async (ctx, { id, name }) => {
    const identity = await requireUser(ctx);

    const trimmed = name.trim();
    if (trimmed.length < NAME_MIN || trimmed.length > NAME_MAX) {
      throw new ConvexError("Name must be 1-60 characters");
    }

    const look = await assertOwnedLook(ctx, id, identity.subject);

    await ctx.db.patch(look._id, {
      name: trimmed,
      updatedAt: Date.now(),
    });
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("looks") },
  handler: async (ctx, { id }) => {
    const identity = await requireUser(ctx);
    const look = await assertOwnedLook(ctx, id, identity.subject);
    await ctx.db.delete(look._id);
    return null;
  },
});

async function assertOwnedLook(
  ctx: {
    db: {
      get: <T extends Id<"looks"> | Id<"users">>(
        id: T,
      ) => Promise<
        T extends Id<"looks">
          ? Doc<"looks"> | null
          : Doc<"users"> | null
      >;
    };
  },
  id: Id<"looks">,
  clerkId: string,
): Promise<Doc<"looks">> {
  const look = await ctx.db.get(id);
  if (!look) throw new ConvexError("Look not found");

  const owner = await ctx.db.get(look.userId);
  if (!owner || owner.clerkId !== clerkId) {
    throw new ConvexError("Not authorized");
  }
  return look;
}

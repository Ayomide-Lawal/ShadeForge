import { v, ConvexError } from "convex/values";
import { paginationOptsValidator } from "convex/server";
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

    // Resolve forged-from attribution if present, so the detail page can
    // show "Forged from @username" without an extra round trip.
    let forgedFromUsername: string | null = null;
    if (look.forgedFromId) {
      const source = await ctx.db.get(look.forgedFromId);
      if (source) {
        const sourceOwner = await ctx.db.get(source.userId);
        forgedFromUsername = sourceOwner?.username ?? null;
      }
    }

    return {
      ...look,
      isOwner,
      ownerUsername: owner.username,
      ownerClerkId: owner.clerkId,
      forgedFromUsername,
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

export const togglePublic = mutation({
  args: { id: v.id("looks") },
  handler: async (ctx, { id }) => {
    const identity = await requireUser(ctx);
    const look = await assertOwnedLook(ctx, id, identity.subject);
    await ctx.db.patch(look._id, {
      isPublic: !look.isPublic,
      updatedAt: Date.now(),
    });
    return null;
  },
});

export const forge = mutation({
  args: { sourceId: v.id("looks") },
  handler: async (ctx, { sourceId }) => {
    const identity = await requireUser(ctx);

    const source = await ctx.db.get(sourceId);
    if (!source) throw new ConvexError("Source look not found");

    const sourceOwner = await ctx.db.get(source.userId);
    const isSourceOwner = sourceOwner?.clerkId === identity.subject;
    // You can forge any public look — or your own private look, in case the
    // owner toggled it private right before clicking Forge on their detail page.
    if (!source.isPublic && !isSourceOwner) {
      throw new ConvexError("Look is not shared");
    }

    const me = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!me) {
      throw new ConvexError("User record missing — re-sign in to provision it");
    }

    const now = Date.now();
    const newId = await ctx.db.insert("looks", {
      userId: me._id,
      name: source.name,
      guardianClass: source.guardianClass,
      vibePrompt: source.vibePrompt,
      styleRationale: source.styleRationale,
      colorPalette: source.colorPalette,
      armorSlots: source.armorSlots,
      isPublic: false,
      forgedFromId: source._id,
      forgeCount: 0,
      createdAt: now,
      updatedAt: now,
    });

    await ctx.db.patch(source._id, {
      forgeCount: source.forgeCount + 1,
    });

    return newId;
  },
});

export const communityFeed = query({
  args: {
    paginationOpts: paginationOptsValidator,
    sortBy: v.optional(v.union(v.literal("newest"), v.literal("popular"))),
  },
  handler: async (ctx, { paginationOpts, sortBy }) => {
    // Popular sort is deferred to Phase 5 (TASK-046). For now, fall through
    // to newest so the UI toggle doesn't break.
    void sortBy;

    const result = await ctx.db
      .query("looks")
      .withIndex("by_public_created", (q) => q.eq("isPublic", true))
      .order("desc")
      .paginate(paginationOpts);

    const userIds = Array.from(new Set(result.page.map((l) => l.userId)));
    const owners = await Promise.all(userIds.map((id) => ctx.db.get(id)));
    const usernameByUserId = new Map<Id<"users">, string>();
    for (const owner of owners) {
      if (owner) usernameByUserId.set(owner._id, owner.username);
    }

    return {
      ...result,
      page: result.page.map((look) => ({
        ...look,
        ownerUsername: usernameByUserId.get(look.userId) ?? "Guardian",
      })),
    };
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

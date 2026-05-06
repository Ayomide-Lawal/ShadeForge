import { v, ConvexError } from "convex/values";
import { mutation, query } from "./_generated/server";

const BIO_MAX = 160;

export const upsert = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();

    const now = Date.now();
    const username =
      identity.name ?? identity.email?.split("@")[0] ?? "Guardian";

    if (existing) {
      await ctx.db.patch(existing._id, {
        username,
        email: identity.email ?? existing.email,
        avatarUrl: identity.pictureUrl ?? existing.avatarUrl,
        updatedAt: now,
      });
      return existing._id;
    }

    return await ctx.db.insert("users", {
      clerkId: identity.subject,
      username,
      email: identity.email ?? "",
      avatarUrl: identity.pictureUrl,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const me = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    return await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
  },
});

export const getByUsername = query({
  args: { username: v.string() },
  handler: async (ctx, { username }) => {
    return await ctx.db
      .query("users")
      .withIndex("by_username", (q) => q.eq("username", username))
      .first();
  },
});

export const updateBio = mutation({
  args: { bio: v.string() },
  handler: async (ctx, { bio }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not authenticated");

    const trimmed = bio.trim();
    if (trimmed.length > BIO_MAX) {
      throw new ConvexError(`Bio must be ${BIO_MAX} characters or fewer`);
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!user) throw new ConvexError("User record missing");

    await ctx.db.patch(user._id, {
      bio: trimmed.length > 0 ? trimmed : undefined,
      updatedAt: Date.now(),
    });
    return null;
  },
});

export const myStats = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!user) return null;

    const looks = await ctx.db
      .query("looks")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const recent = [...looks]
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 4);

    return {
      user: {
        _id: user._id,
        username: user.username,
        avatarUrl: user.avatarUrl,
        bio: user.bio,
        createdAt: user.createdAt,
      },
      lookCount: looks.length,
      publicLookCount: looks.filter((l) => l.isPublic).length,
      recentLooks: recent.map((l) => ({
        _id: l._id,
        name: l.name,
        guardianClass: l.guardianClass,
        armorSlots: l.armorSlots,
        colorPalette: l.colorPalette,
        createdAt: l.createdAt,
      })),
    };
  },
});

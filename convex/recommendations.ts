import { v } from "convex/values";
import Anthropic from "@anthropic-ai/sdk";
import { action, internalQuery } from "./_generated/server";
import { internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";

const VIBE_MAX_CHARS = 280;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

// Bungie classType mapping
const CLASS_TO_TYPE: Record<"Titan" | "Hunter" | "Warlock", number> = {
  Titan: 0,
  Hunter: 1,
  Warlock: 2,
};

const responseSchema = {
  type: "object",
  properties: {
    lookName: { type: "string" },
    styleRationale: { type: "string" },
    colorPalette: {
      type: "array",
      items: { type: "string" },
    },
    armorSlots: {
      type: "array",
      items: {
        type: "object",
        properties: {
          slot: {
            type: "string",
            enum: ["Helmet", "Gauntlets", "ChestArmor", "LegArmor", "ClassItem"],
          },
          itemHash: { type: "number" },
          shaderHash: { type: "number" },
          shaderRationale: { type: "string" },
        },
        required: ["slot", "itemHash", "shaderHash", "shaderRationale"],
        additionalProperties: false,
      },
    },
  },
  required: ["lookName", "styleRationale", "colorPalette", "armorSlots"],
  additionalProperties: false,
} as const;

type AiArmorSlot = {
  slot: "Helmet" | "Gauntlets" | "ChestArmor" | "LegArmor" | "ClassItem";
  itemHash: number;
  shaderHash: number;
  shaderRationale: string;
};

type AiResponse = {
  lookName: string;
  styleRationale: string;
  colorPalette: string[];
  armorSlots: AiArmorSlot[];
};

export const generate = action({
  args: {
    vibePrompt: v.string(),
    guardianClass: v.union(
      v.literal("Hunter"),
      v.literal("Warlock"),
      v.literal("Titan"),
    ),
  },
  handler: async (ctx, args) => {
    const vibe = args.vibePrompt.trim();
    if (!vibe) throw new Error("Vibe prompt cannot be empty");
    if (vibe.length > VIBE_MAX_CHARS) {
      throw new Error(`Vibe prompt exceeds ${VIBE_MAX_CHARS} characters`);
    }

    const identity = await ctx.auth.getUserIdentity();
    if (identity) {
      const recentCount: number = await ctx.runQuery(
        internal.recommendations.countRecentLooks,
        { clerkId: identity.subject },
      );
      if (recentCount >= RATE_LIMIT_MAX) {
        throw new Error(
          "You've generated a lot of looks! Come back in an hour.",
        );
      }
    }

    const classType = CLASS_TO_TYPE[args.guardianClass];
    const armorItems: Doc<"manifestItems">[] = await ctx.runQuery(
      internal.manifest.getArmorForClass,
      { classType },
    );
    const shaders: Doc<"manifestItems">[] = await ctx.runQuery(
      internal.manifest.getShadersPool,
      {},
    );

    if (armorItems.length === 0) {
      throw new Error(
        "Bungie manifest is not yet populated. Trigger manifest.fetchAndCache from the Convex dashboard first.",
      );
    }

    const armorList = armorItems.map((i) => ({
      hash: i.itemHash,
      name: i.itemName,
      slot: i.itemSubType ?? "Unknown",
    }));
    const shaderList = shaders.map((s) => ({
      hash: s.itemHash,
      name: s.itemName,
    }));

    const systemPrompt =
      "You are a Destiny 2 fashion expert. Return only valid JSON with no markdown. Given the following available armor items and shaders from the Destiny 2 manifest, create a complete Guardian look matching the user's aesthetic description. Choose exactly five armor pieces — one per slot (Helmet, Gauntlets, ChestArmor, LegArmor, ClassItem) — and pair each with a single shader. Each shader rationale should be one sentence explaining why the shader fits that armor piece. The color palette should be 4–6 hex strings (e.g. \"#1A1A2E\") representing the dominant colors of the look. The look name should be 2–4 evocative words.";

    const userMessage = `Vibe: ${vibe}\nGuardian class: ${args.guardianClass}\n\nAvailable armor (pick 5, one per slot):\n${JSON.stringify(armorList)}\n\nAvailable shaders:\n${JSON.stringify(shaderList)}`;

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set on the Convex deployment");
    }
    const anthropic = new Anthropic({ apiKey });

    let parsed: AiResponse | null = null;
    let lastErr: unknown = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await anthropic.messages.create({
          model: "claude-haiku-4-5",
          max_tokens: 2048,
          temperature: 0.7,
          system: systemPrompt,
          messages: [{ role: "user", content: userMessage }],
          output_config: {
            format: {
              type: "json_schema",
              schema: responseSchema,
            },
          },
        });

        const textBlock = response.content.find(
          (b): b is Anthropic.TextBlock => b.type === "text",
        );
        if (!textBlock) throw new Error("Claude returned no text content");
        parsed = JSON.parse(textBlock.text) as AiResponse;
        break;
      } catch (err) {
        lastErr = err;
      }
    }

    if (!parsed) {
      throw new Error(
        `AI recommendation failed: ${lastErr instanceof Error ? lastErr.message : String(lastErr)}`,
      );
    }

    const lookupHashes = Array.from(
      new Set([
        ...parsed.armorSlots.map((s) => s.itemHash),
        ...parsed.armorSlots.map((s) => s.shaderHash),
      ]),
    );
    const lookupItems: Doc<"manifestItems">[] = await ctx.runQuery(
      internal.manifest.getItemsByHashes,
      { hashes: lookupHashes },
    );
    const itemMap = new Map<number, Doc<"manifestItems">>(
      lookupItems.map((i) => [i.itemHash, i]),
    );

    const enrichedSlots = parsed.armorSlots.map((s) => {
      const armor = itemMap.get(s.itemHash);
      const shader = itemMap.get(s.shaderHash);
      return {
        slot: s.slot,
        itemHash: s.itemHash,
        itemName: armor?.itemName ?? "Unknown",
        iconUrl: armor?.iconPath ?? "",
        shaderHash: s.shaderHash,
        shaderName: shader?.itemName,
        shaderIconUrl: shader?.iconPath,
        shaderRationale: s.shaderRationale,
      };
    });

    return {
      lookName: parsed.lookName,
      styleRationale: parsed.styleRationale,
      colorPalette: parsed.colorPalette,
      armorSlots: enrichedSlots,
    };
  },
});

export const countRecentLooks = internalQuery({
  args: { clerkId: v.string() },
  handler: async (ctx, { clerkId }) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", clerkId))
      .first();
    if (!user) return 0;

    const cutoff = Date.now() - RATE_LIMIT_WINDOW_MS;
    const recent = await ctx.db
      .query("looks")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .filter((q) => q.gte(q.field("createdAt"), cutoff))
      .collect();
    return recent.length;
  },
});

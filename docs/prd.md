# PRD — Shadeforge

## 1. Overview

### Product Summary

**Shadeforge** — *"The AI-powered style companion for Destiny 2 — describe your vibe, build your look, and save your best Guardian fits."*

Shadeforge is a web application that solves Destiny 2's fashion paralysis problem. Players describe an aesthetic in plain text, and an AI engine backed by live Bungie manifest data returns a complete Guardian look: named armor pieces per slot, specific shader recommendations per piece, a look name, style rationale, and a color palette preview. Users save looks to a personal vault organized by Guardian class, and browse a community feed of looks shared by other players — with a one-click "Forge This" to remix any community look into their own vault.

### Objective

This PRD covers the Shadeforge MVP as defined in product-vision.md § Product Strategy — MVP Definition. The scope includes: AI vibe-to-look engine, personal style vault, basic community feed, Bungie API manifest integration, and user authentication. This MVP is designed to be buildable by a solo developer in 4–6 weeks using Claude Code as the primary coding agent.

### Market Differentiation

The D2 fashion ecosystem has no active creative workspace. Reddit, YouTube, and Discord are passive and ephemeral — they inspire without enabling. Destiny Item Manager manages inventory but has no aesthetic layer. Shadeforge is the first tool designed around the act of building: translate a vague feeling into a complete, named look in under five minutes. The technical implementation must deliver this by combining fast Claude AI inference (< 5s recommendation), real D2 manifest data (specific item names and icons), and immediate vault persistence — not generic suggestions stored in browser history.

### Magic Moment

A new user types "dark void Hunter" into the vibe input and within 5 seconds receives: a named look ("Abyssal Stalker"), recommended armor pieces per slot with Bungie icon images, a specific shader per slot with swatch preview, a 2-sentence style rationale, and a color palette. They click "Save to Vault" and the look appears immediately in their vault, beautifully displayed. This must be achievable with zero account required for the first recommendation — sign-up is prompted only at save time.

**Technical requirements for the magic moment:**
- AI recommendation response: < 5 seconds end-to-end
- D2 manifest lookup: < 100ms (served from Convex cache, not live Bungie API)
- Vault save operation: < 500ms with optimistic UI update
- First recommendation accessible without sign-up (unauthenticated flow)
- Sign-up prompt appears only when user clicks "Save to Vault"

### Success Criteria

- Time from landing page to first AI recommendation: < 3 minutes
- AI recommendation response time: < 5 seconds (p95)
- Page load (LCP): < 2 seconds on standard broadband
- Vault save operation: < 500ms with optimistic update
- All P0 functional requirements implemented and manually tested
- Bungie manifest cached and queryable without live API dependency
- Auth flow (sign-up → vault access) completable in < 60 seconds
- Community feed renders 20+ looks with no layout shift

---

## 2. Technical Architecture

### Architecture Overview

```mermaid
graph TD
    Client["Next.js Client\n(Browser)"]
    Convex["Convex Backend\n(Functions + DB)"]
    Clerk["Clerk Auth"]
    Claude["Anthropic API\n(Claude)"]
    Bungie["Bungie API\n(Manifest)"]
    ConvexDB["Convex Database\n(Users, Looks, Manifest Cache)"]

    Client -->|"Queries / Mutations"| Convex
    Client -->|"Auth session"| Clerk
    Clerk -->|"User identity"| Convex
    Convex -->|"AI recommendation request"| Claude
    Convex -->|"Manifest fetch (scheduled)"| Bungie
    Convex <-->|"Read / Write"| ConvexDB
```

The client communicates exclusively with Convex for data operations. Convex handles all server-side logic: Claude API calls, Bungie manifest caching, and database reads/writes. The client never calls the Anthropic or Bungie APIs directly — all API keys are server-side only in Convex environment variables.

### Chosen Stack

| Layer | Choice | Rationale |
|---|---|---|
| Frontend | Next.js (App Router) | Best ecosystem for web apps, strong Convex integration, SEO for discoverability, deploys cleanly to Vercel |
| Backend | Convex | Real-time syncing for community features, zero backend boilerplate, built-in scheduled functions for manifest refresh, TypeScript end-to-end |
| Database | Convex Database | Included with Convex, automatic indexing, reactive queries for real-time community feed updates |
| Auth | Clerk | Beautiful prebuilt auth UI, social logins including Discord (key for D2 audience), fast setup on generous free tier |
| Payments | None (MVP) | Free community-first model — no payment infrastructure in v1 |
| AI | Anthropic Claude API | Claude 3.5 Sonnet for nuanced aesthetic reasoning; fashion recommendation requires creative specificity that Claude excels at |
| External Data | Bungie API | Official D2 manifest data — all armor, shaders, item icons |

### Stack Integration Guide

**Setup order:**
1. Create Next.js project with App Router: `npx create-next-app@latest shadeforge --typescript --tailwind --app`
2. Initialize Convex: `npx convex dev` — this creates `convex/` directory and connects to Convex cloud
3. Install and configure Clerk: follow Clerk Next.js quickstart, install `@clerk/nextjs`
4. Configure Clerk + Convex integration: install `@clerk/clerk-sdk-node`, configure Convex auth with Clerk JWT template
5. Set Anthropic API key as Convex environment variable
6. Set Bungie API key as Convex environment variable
7. Write first Convex scheduled action to fetch and cache the D2 manifest

**Key integration patterns:**

*Clerk + Convex:* Use Clerk's JWT template for Convex (available in Clerk dashboard). In `convex/auth.config.ts`, configure the Clerk issuer URL. Wrap the app in `<ClerkProvider>` and `<ConvexProviderWithClerk>`. Access `ctx.auth.getUserIdentity()` in all authenticated Convex functions.

*Convex + Claude:* Install `@anthropic-ai/sdk` as a Convex dependency. Call Claude from Convex actions (not queries or mutations — actions can call external APIs). Store the API key as a Convex environment variable named `ANTHROPIC_API_KEY`. Never expose this key to the client.

*Bungie Manifest Cache:* Use a Convex scheduled action (cron) to refresh the manifest weekly. Store manifest data in a `manifestItems` table in Convex. The recommendation action queries this table, not the live Bungie API.

**Common gotchas:**
- Convex queries are reactive and must be pure functions — no side effects, no external API calls. Use Convex actions for anything that calls Claude or Bungie.
- Clerk user IDs are strings (e.g. `user_2abc...`). Store as `clerkId: v.string()` in the users table.
- The Bungie manifest is large (~300MB uncompressed). Do NOT store the full manifest in Convex. Extract only needed fields: item hash, name, itemType, iconPath, and for shaders: colorPalette data.
- Bungie icon URLs are relative paths (e.g. `/common/destiny2_content/icons/...`). Prefix with `https://www.bungie.net` when rendering.
- Next.js App Router requires `"use client"` directive on any component using Convex hooks (`useQuery`, `useMutation`).

**Required environment variables:**

```
# .env.local (Next.js client + Convex)
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...

# Convex environment variables (set via Convex dashboard or CLI)
CLERK_JWT_ISSUER_DOMAIN=https://your-clerk-domain.clerk.accounts.dev
ANTHROPIC_API_KEY=sk-ant-...
BUNGIE_API_KEY=your-bungie-api-key
```

### Repository Structure

```
shadeforge/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout with ClerkProvider + ConvexProvider
│   │   ├── page.tsx                  # Homepage / vibe input + recommendation
│   │   ├── vault/
│   │   │   └── page.tsx              # Personal style vault
│   │   ├── forge/
│   │   │   └── page.tsx              # Community feed
│   │   ├── look/
│   │   │   └── [id]/page.tsx         # Individual look detail + share page
│   │   ├── profile/
│   │   │   └── page.tsx              # User profile
│   │   └── api/                      # Next.js API routes (minimal — most logic in Convex)
│   ├── components/
│   │   ├── ui/                       # Design system primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── index.ts
│   │   ├── features/
│   │   │   ├── vibe/
│   │   │   │   ├── VibeInput.tsx     # The main vibe text input component
│   │   │   │   ├── ClassSelector.tsx # Hunter / Warlock / Titan picker
│   │   │   │   └── RecommendationCard.tsx
│   │   │   ├── vault/
│   │   │   │   ├── VaultGrid.tsx
│   │   │   │   ├── LookCard.tsx
│   │   │   │   └── ClassFilter.tsx
│   │   │   ├── community/
│   │   │   │   ├── CommunityFeed.tsx
│   │   │   │   ├── CommunityLookCard.tsx
│   │   │   │   └── ForgeButton.tsx
│   │   │   └── look/
│   │   │       ├── LookDetail.tsx
│   │   │       ├── ArmorSlotRow.tsx
│   │   │       └── ShaderSwatch.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Nav.tsx
│   │       └── PageContainer.tsx
│   ├── lib/
│   │   ├── utils.ts                  # cn() utility, misc helpers
│   │   ├── bungie.ts                 # Bungie URL helpers
│   │   └── types.ts                  # Shared TypeScript types
│   └── styles/
│       └── globals.css               # CSS variables, base styles
├── convex/
│   ├── schema.ts                     # Convex database schema
│   ├── auth.config.ts                # Clerk auth configuration
│   ├── users.ts                      # User queries and mutations
│   ├── looks.ts                      # Look queries and mutations
│   ├── recommendations.ts            # AI recommendation action
│   ├── manifest.ts                   # Manifest queries
│   ├── community.ts                  # Community feed queries
│   └── crons.ts                      # Scheduled manifest refresh
├── public/
│   └── og-image.png                  # Open Graph image for sharing
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

### Infrastructure & Deployment

**Hosting:** Vercel (Next.js frontend) + Convex Cloud (backend + database). Both have generous free tiers sufficient for the first 500 users.

**Deployment steps:**
1. Push to GitHub
2. Connect repo to Vercel — auto-deploys on push to `main`
3. Set environment variables in Vercel dashboard
4. Convex auto-deploys via `npx convex deploy` or GitHub Actions integration
5. Set Convex environment variables via `npx convex env set KEY VALUE`

**CI/CD:** GitHub Actions for lint + type check on PRs. No automated testing required for v1 — manual testing before each deploy is sufficient at this scale.

**Domains:** Deploy initially on Vercel's free subdomain (`shadeforge.vercel.app`), move to `shadeforge.app` or similar when ready to publicize.

**Bungie app registration:** Register at https://www.bungie.net/en/Application to get an API key. Required fields: app name, redirect URL (for OAuth — not needed for manifest-only access), website URL. Select "Confidential OAuth Client" type even for manifest-only use to get higher rate limits.

### Security Considerations

- All API keys (Anthropic, Bungie, Clerk secret) live exclusively in Convex environment variables — never in Next.js client code or `.env.local` keys that get bundled
- Convex functions validate user identity via `ctx.auth.getUserIdentity()` before any write operation — unauthenticated mutations are rejected at the function level
- User-submitted vibe inputs are passed to Claude as user content in a structured prompt — not as system instructions. The system prompt is hardcoded and cannot be overridden by user input
- Bungie manifest data is read-only and cached — no user data is sent to Bungie
- Rate limit AI recommendation actions: maximum 10 recommendations per user per hour using Convex's built-in rate limiting pattern
- Input sanitization: vibe text inputs are limited to 280 characters, stripped of HTML tags before being passed to Claude
- Community look sharing: looks are attributed to the creating user's Clerk ID — no anonymous sharing in v1

### Cost Estimate

Monthly costs at < 1,000 active users:

| Service | Free Tier | Estimated Cost |
|---|---|---|
| Vercel | 100GB bandwidth, unlimited deploys | $0 |
| Convex | 1M function calls/month, 1GB storage | $0 |
| Clerk | 10,000 MAU | $0 |
| Anthropic (Claude) | No free tier | ~$15–40/mo (est. 5K recommendations @ $0.003–0.008 each) |
| Bungie API | Free | $0 |
| Domain | — | ~$12/year |
| **Total** | | **~$15–40/month** |

The only real cost at early scale is the Anthropic API. At $0.003 per recommendation (Claude 3.5 Haiku) to $0.008 (Claude 3.5 Sonnet), 5,000 monthly recommendations costs $15–40. Use Claude 3.5 Haiku for recommendations to manage cost — it's fast and capable enough for structured fashion recommendations with a well-designed prompt.

---

## 3. Data Model

### Entity Definitions

**`convex/schema.ts`** — full schema:

```typescript
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({

  // Users — synced from Clerk on first sign-in
  users: defineTable({
    clerkId: v.string(),          // Clerk user ID, e.g. "user_2abc..."
    username: v.string(),         // Display name, from Clerk
    email: v.string(),            // From Clerk, used for notifications
    avatarUrl: v.optional(v.string()), // From Clerk profile image
    bio: v.optional(v.string()),  // Optional user-written bio, max 160 chars
    createdAt: v.number(),        // Unix timestamp (ms)
    updatedAt: v.number(),
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_username", ["username"]),

  // Looks — both vault (private) and community (shared)
  looks: defineTable({
    userId: v.id("users"),        // Owner's Convex user ID
    name: v.string(),             // AI-generated or user-renamed, e.g. "Abyssal Stalker"
    guardianClass: v.union(
      v.literal("Hunter"),
      v.literal("Warlock"),
      v.literal("Titan")
    ),
    vibePrompt: v.string(),       // Original user input that generated this look
    styleRationale: v.string(),   // AI-generated 2-3 sentence explanation
    colorPalette: v.array(v.string()), // Array of hex color strings, e.g. ["#1A1A2E", "#4B0082"]
    armorSlots: v.array(v.object({
      slot: v.union(
        v.literal("Helmet"),
        v.literal("Gauntlets"),
        v.literal("ChestArmor"),
        v.literal("LegArmor"),
        v.literal("ClassItem")
      ),
      itemHash: v.number(),       // Bungie item hash
      itemName: v.string(),       // Cached item name from manifest
      iconUrl: v.string(),        // Cached icon path (relative, prefix with bungie.net)
      shaderHash: v.optional(v.number()),   // Bungie shader hash
      shaderName: v.optional(v.string()),   // Cached shader name
      shaderIconUrl: v.optional(v.string()), // Cached shader icon path
      shaderRationale: v.optional(v.string()), // Why this shader for this slot
    })),
    isPublic: v.boolean(),        // false = vault only, true = visible in community feed
    forgedFromId: v.optional(v.id("looks")), // ID of community look this was forged from
    forgeCount: v.number(),       // How many times this look has been forged by others
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_class", ["userId", "guardianClass"])
    .index("by_public", ["isPublic"])
    .index("by_public_created", ["isPublic", "createdAt"])
    .index("by_forge_count", ["isPublic", "forgeCount"]),

  // Manifest cache — D2 item data from Bungie
  manifestItems: defineTable({
    itemHash: v.number(),         // Bungie item hash (unique identifier)
    itemName: v.string(),
    itemType: v.string(),         // "Armor", "Shader", "Emblem", etc.
    itemSubType: v.optional(v.string()), // "Helmet", "ChestArmor", etc.
    classType: v.optional(v.number()), // 0=Titan, 1=Hunter, 2=Warlock, 3=Classless
    iconPath: v.string(),         // Relative Bungie CDN path
    flavorText: v.optional(v.string()), // Item lore text, useful for AI context
    colorPalette: v.optional(v.array(v.string())), // For shaders: extracted hex colors
    manifestVersion: v.string(),  // Bungie manifest version this was fetched from
    fetchedAt: v.number(),        // When this was cached
  })
    .index("by_hash", ["itemHash"])
    .index("by_type", ["itemType"])
    .index("by_type_class", ["itemType", "classType"]),

  // Manifest metadata — tracks current manifest version
  manifestMeta: defineTable({
    version: v.string(),          // Bungie manifest version string
    lastFetchedAt: v.number(),
    itemCount: v.number(),
  }),

});
```

### Relationships

- `looks.userId` → `users._id` (many looks per user, delete looks when user deleted)
- `looks.forgedFromId` → `looks._id` (optional self-reference for remixed looks)
- `manifestItems.itemHash` → referenced by `looks.armorSlots[].itemHash` and `looks.armorSlots[].shaderHash` (not a foreign key — manifest is a cache, not normalized relational data)

### Indexes

- `users.by_clerk_id` — Used on every authenticated request to look up the Convex user from Clerk ID. Essential, runs on every mutation.
- `looks.by_user` — Used to load a user's vault. Runs on every vault page load.
- `looks.by_user_class` — Used to filter vault by Guardian class. Runs when class filter is active.
- `looks.by_public_created` — Used for community feed sorted by newest. Runs on every community page load.
- `looks.by_forge_count` — Used for community feed sorted by popularity. Future use but cheap to add now.
- `manifestItems.by_hash` — Used by AI recommendation action to look up item details by hash. Critical for performance.
- `manifestItems.by_type_class` — Used to build the candidate pool of armor items for AI to recommend from.

---

## 4. API Specification

### API Design Philosophy

Shadeforge uses Convex's RPC-style queries and mutations — not a REST API. All data operations go through Convex functions. The Next.js client uses the `useQuery` and `useMutation` hooks from `convex/react`. Actions (for external API calls) are triggered from mutations or directly from the client.

Error handling: Convex throws typed errors. Wrap client-side Convex calls in try/catch. Display user-friendly messages for common errors.

### Endpoints

**Users:**

```typescript
// Get or create user on first sign-in (call from layout/provider on auth)
mutation("users.upsert", {
  args: {},
  // Reads Clerk identity from ctx.auth, creates user if not exists
  returns: v.id("users"),
})

// Get current user profile
query("users.me", {
  args: {},
  returns: v.union(v.null(), v.object({
    _id: v.id("users"),
    clerkId: v.string(),
    username: v.string(),
    avatarUrl: v.optional(v.string()),
    bio: v.optional(v.string()),
    createdAt: v.number(),
  })),
})

// Get public user profile by username
query("users.getByUsername", {
  args: { username: v.string() },
  returns: v.union(v.null(), v.object({ /* public fields only */ })),
})
```

**Recommendations (AI):**

```typescript
// Generate AI look recommendation — the core action
action("recommendations.generate", {
  args: {
    vibePrompt: v.string(),       // User's free-text vibe input, max 280 chars
    guardianClass: v.union(
      v.literal("Hunter"),
      v.literal("Warlock"),
      v.literal("Titan")
    ),
  },
  returns: v.object({
    lookName: v.string(),
    styleRationale: v.string(),
    colorPalette: v.array(v.string()),
    armorSlots: v.array(v.object({
      slot: v.string(),
      itemHash: v.number(),
      itemName: v.string(),
      iconUrl: v.string(),
      shaderHash: v.optional(v.number()),
      shaderName: v.optional(v.string()),
      shaderIconUrl: v.optional(v.string()),
      shaderRationale: v.optional(v.string()),
    })),
  }),
  // Implementation: queries manifestItems for candidate armor + shaders,
  // builds structured prompt, calls Claude, parses response, returns typed result
})
```

**Looks (Vault + Community):**

```typescript
// Save a look to vault (requires auth)
mutation("looks.save", {
  args: {
    name: v.string(),
    guardianClass: v.union(v.literal("Hunter"), v.literal("Warlock"), v.literal("Titan")),
    vibePrompt: v.string(),
    styleRationale: v.string(),
    colorPalette: v.array(v.string()),
    armorSlots: v.array(/* ArmorSlot shape */),
    forgedFromId: v.optional(v.id("looks")),
  },
  returns: v.id("looks"),
})

// Get current user's vault
query("looks.myVault", {
  args: {
    guardianClass: v.optional(v.union(
      v.literal("Hunter"),
      v.literal("Warlock"),
      v.literal("Titan"),
      v.literal("All")
    )),
  },
  returns: v.array(/* Look shape */),
})

// Get a single look by ID (for detail page + share)
query("looks.getById", {
  args: { id: v.id("looks") },
  returns: v.union(v.null(), /* Look shape with user info */),
})

// Rename a look
mutation("looks.rename", {
  args: { id: v.id("looks"), name: v.string() },
  returns: v.null(),
  // Validates ownership before updating
})

// Toggle look visibility (vault-only ↔ community)
mutation("looks.togglePublic", {
  args: { id: v.id("looks") },
  returns: v.null(),
  // Validates ownership before updating
})

// Delete a look from vault
mutation("looks.delete", {
  args: { id: v.id("looks") },
  returns: v.null(),
  // Validates ownership before deleting
})

// Get community feed (paginated)
query("looks.communityFeed", {
  args: {
    sortBy: v.union(v.literal("newest"), v.literal("popular")),
    cursor: v.optional(v.string()),  // Pagination cursor
    limit: v.optional(v.number()),   // Default 20
  },
  returns: v.object({
    looks: v.array(/* Look shape with username */),
    nextCursor: v.union(v.null(), v.string()),
  }),
})

// Forge a community look (save as own copy)
mutation("looks.forge", {
  args: { sourceId: v.id("looks") },
  returns: v.id("looks"),
  // Creates a copy in user's vault with forgedFromId set
  // Increments forgeCount on the source look
})
```

**Manifest:**

```typescript
// Get manifest items by type and class (for debug/admin)
query("manifest.getItems", {
  args: {
    itemType: v.string(),
    classType: v.optional(v.number()),
    limit: v.optional(v.number()),
  },
  returns: v.array(/* ManifestItem shape */),
})

// Get current manifest version
query("manifest.getMeta", {
  args: {},
  returns: v.union(v.null(), v.object({
    version: v.string(),
    lastFetchedAt: v.number(),
    itemCount: v.number(),
  })),
})
```

---

## 5. User Stories

### Epic: AI Vibe-to-Look

**US-001: Generate a look from vibe input**
As Jordan (the Overwhelmed Casual), I want to type a vibe description and select my class so that I receive a complete, specific Guardian look recommendation without having to know what I'm looking for.

Acceptance Criteria:
- [ ] Given I'm on the homepage, when I type a vibe and select a class and click Generate, then I receive a recommendation within 5 seconds
- [ ] Given the recommendation appears, then it includes a look name, 5 armor slots each with an item name and icon, a shader recommendation per slot with swatch, a 2-sentence rationale, and a color palette
- [ ] Given the recommendation appears, then all armor item names correspond to real items in the D2 manifest
- [ ] Edge case: empty vibe input → Generate button is disabled, no API call made
- [ ] Edge case: vibe longer than 280 characters → character counter shown, input truncated at limit

**US-002: Regenerate a recommendation**
As Jordan, I want to try again with the same vibe so that I can see alternative looks if the first one isn't quite right.

Acceptance Criteria:
- [ ] Given a recommendation is displayed, when I click "Try Again," then a new recommendation is generated for the same vibe and class
- [ ] Given regeneration is in progress, then the previous recommendation is replaced by a skeleton loading state
- [ ] Given regeneration completes, then the new recommendation replaces the skeleton

**US-003: Use the recommendation without signing in**
As a new visitor, I want to see a recommendation before creating an account so that I can evaluate the product before committing.

Acceptance Criteria:
- [ ] Given I am not signed in, when I enter a vibe and click Generate, then the recommendation is shown
- [ ] Given I am not signed in and I click "Save to Vault," then I am prompted to sign in with a clear message ("Sign in to save this look")
- [ ] Given I sign in after seeing a recommendation, then the recommendation is preserved and I can immediately save it

---

### Epic: Personal Style Vault

**US-004: Save a look to vault**
As Jordan, I want to save a generated look to my vault so that I can reference it later without losing it.

Acceptance Criteria:
- [ ] Given I am signed in and viewing a recommendation, when I click "Save to Vault," then the look appears in my vault within 500ms (optimistic update)
- [ ] Given the save succeeds, then a success toast appears: "Saved. [Look Name] is yours now."
- [ ] Given the save fails (network error), then the optimistic update is reverted and an error toast appears

**US-005: View and browse vault**
As Jordan, I want to browse my saved looks organized by class so that I can find the right look before a gaming session.

Acceptance Criteria:
- [ ] Given I navigate to /vault, then I see all my saved looks as cards in a grid
- [ ] Given I have no saved looks, then I see the empty state: "Your vault is empty — for now. Tell us a vibe and build your first look." with a CTA
- [ ] Given I click a class filter (Hunter / Warlock / Titan / All), then the grid updates to show only looks for that class
- [ ] Given I click a look card, then I navigate to the look detail page

**US-006: Rename a look**
As Jordan, I want to rename a saved look so that I can use a name that feels more personal than the AI-generated default.

Acceptance Criteria:
- [ ] Given I'm on the look detail page, when I click the look name, then an inline edit input appears
- [ ] Given I type a new name and press Enter, then the name updates immediately (optimistic) and saves to Convex
- [ ] Given I press Escape, then the edit is cancelled and the original name is restored

**US-007: Delete a look from vault**
As Jordan, I want to remove a look I no longer want so that my vault stays curated.

Acceptance Criteria:
- [ ] Given I'm on a look detail page, when I click "Delete Look," then a confirmation dialog appears: "Delete [Look Name]? This can't be undone."
- [ ] Given I confirm deletion, then the look is removed from my vault and I'm returned to the vault page
- [ ] Given I cancel, then nothing changes

---

### Epic: Community Feed

**US-008: Browse community looks**
As Jordan, I want to browse looks shared by other Guardians so that I can find inspiration and see what's possible.

Acceptance Criteria:
- [ ] Given I navigate to /forge, then I see a feed of public looks sorted by newest
- [ ] Given the feed loads, then each look card shows: look name, Guardian class, color palette, armor slot icons, shader swatches, and the creator's username
- [ ] Given I scroll to the bottom of the feed, then the next page of looks loads (infinite scroll or Load More button)
- [ ] Given no public looks exist yet, then I see: "Nothing here yet. Be the first to share a look."

**US-009: Forge a community look**
As Jordan, I want to save a community look to my vault so that I can recreate it in-game.

Acceptance Criteria:
- [ ] Given I'm viewing a community look card, when I click "Forge This," then the look is saved to my vault as a copy (with attribution to the original creator)
- [ ] Given I am not signed in and I click "Forge This," then I'm prompted to sign in
- [ ] Given the forge succeeds, then a success toast appears: "Forged. Now in your vault."
- [ ] Given a look detail page, then the forge count is visible ("Forged by 24 Guardians")

**US-010: Share a look from vault**
As Jordan, I want to share a look from my vault to the community feed so that other players can discover and forge it.

Acceptance Criteria:
- [ ] Given I'm on a look detail page in my vault, when I toggle "Share to Community," then the look becomes visible in the community feed
- [ ] Given the look is shared, then a shareable URL is generated (/look/[id]) that works for non-signed-in visitors
- [ ] Given I toggle "Share to Community" off, then the look is removed from the community feed

---

## 6. Functional Requirements

**FR-001: Vibe Text Input**
Priority: P0
Description: A full-width text input on the homepage that accepts a free-text aesthetic description from the user. Maximum 280 characters. Shows a live character counter at 200+ characters. Placeholder text: "Describe your vibe — dark void Hunter, solar knight, void academic..." The input should be visually prominent — large font size (`--text-lg`), minimal styling, borderless with bottom border only.
Acceptance Criteria:
- Input accepts free text up to 280 characters
- Character counter visible at 200+ characters remaining
- Generate button disabled when input is empty
- Input supports Ctrl/Cmd+Enter to submit
Related Stories: US-001, US-003

**FR-002: Guardian Class Selector**
Priority: P0
Description: Three-option toggle selector for Guardian class (Hunter / Warlock / Titan) displayed below the vibe input. Visually uses class icons from the D2 icon set or text labels. Required before recommendation can be generated. Default: no class selected.
Acceptance Criteria:
- Three options: Hunter, Warlock, Titan
- Exactly one option can be selected at a time
- Generate button disabled until class is selected
- Selected class is visually distinct (accent color background)
Related Stories: US-001

**FR-003: AI Recommendation Engine**
Priority: P0
Description: A Convex action that takes a vibe string and Guardian class, builds a structured prompt with manifest data, calls the Anthropic Claude API, parses the response, and returns a typed recommendation object. The prompt must include: a curated list of 15-20 armor items for the specified class (sampled from manifest by itemType), a list of 20-30 shader items (sampled from manifest), instructions to select 5 armor slots, one shader per slot, generate a look name and rationale, and return strict JSON.
Acceptance Criteria:
- Returns complete recommendation in < 5 seconds (p95)
- Response always includes all 5 armor slots with valid manifest hashes
- Response always includes a look name (2-4 words) and 2-3 sentence rationale
- Response parses to TypeScript type without runtime errors
- Invalid or unparseable Claude responses trigger a retry (maximum 2 retries)
- Rate limited to 10 calls per user per hour
Related Stories: US-001, US-002, US-003

**FR-004: Recommendation Display Card**
Priority: P0
Description: A card component that displays the AI recommendation result. Shows: look name (large, `--text-2xl`), Guardian class badge, 5 armor slot rows (each with Bungie icon, item name, shader swatch, shader name, optional shader rationale), color palette row (5 hex swatches), style rationale paragraph, Save to Vault button, Try Again button. Animates in with a 200ms fade when recommendation arrives.
Acceptance Criteria:
- Card shows skeleton state while recommendation is loading
- All Bungie icons load from Bungie CDN with correct prefixed URLs
- Shader swatches display correctly as color circles
- Save to Vault button triggers auth prompt if user is not signed in
- Look name is displayed prominently
Related Stories: US-001, US-002, US-004

**FR-005: User Authentication**
Priority: P0
Description: Clerk-powered authentication with Discord and Google sign-in options. Users are created in Convex on first sign-in via the `users.upsert` mutation. The app is usable without auth (first recommendation is free), but saving to vault and accessing the community require sign-in. Auth state is managed by Clerk's `useUser` hook.
Acceptance Criteria:
- Sign in with Discord works end-to-end
- Sign in with Google works end-to-end
- User record is created in Convex on first sign-in
- Signed-in users see their username in the header
- Signed-out users see a Sign In button in the header
- Auth modal appears on vault save attempt by unauthenticated user
Related Stories: US-003, US-004, US-009

**FR-006: Personal Style Vault**
Priority: P0
Description: An authenticated page at /vault showing the user's saved looks as cards in a responsive grid. Cards display: look name, Guardian class badge, armor slot icon row, shader swatch row, color palette row, date saved. Clicking a card navigates to /look/[id]. Filter by class at the top of the page. Empty state when no looks saved.
Acceptance Criteria:
- Vault loads all user's saved looks in a grid
- Grid uses CSS Grid with `auto-fill, minmax(280px, 1fr)`
- Class filter updates grid immediately (client-side filter, no new query needed if all looks pre-fetched)
- Look cards are consistent in height and layout
- Empty state shown when vault is empty
Related Stories: US-005, US-006

**FR-007: Look Detail Page**
Priority: P0
Description: A page at /look/[id] showing the full look detail. For the look owner: includes rename, delete, and share toggle controls. For community visitors (including unauthenticated): shows full look detail and Forge This button. Page generates correct Open Graph metadata for link sharing.
Acceptance Criteria:
- All armor slots shown with icons, item names, shader swatches
- Owner controls (rename, delete, share toggle) visible only to look owner
- Forge This button visible to all (prompts auth if not signed in)
- Page renders correctly for unauthenticated users (no redirect)
- Open Graph title: "[Look Name] by @[username] — Shadeforge"
Related Stories: US-006, US-007, US-009, US-010

**FR-008: Bungie Manifest Cache**
Priority: P0
Description: A Convex scheduled action that fetches the Destiny 2 manifest from the Bungie API, extracts armor (all classes) and shader items, and stores them in the `manifestItems` table. Runs weekly on Sunday at 03:00 UTC. On first deploy, the manifest must be fetched immediately (can be triggered manually via a one-time action call).
Acceptance Criteria:
- Manifest contains at minimum: all Armor items (Helmets, Gauntlets, ChestArmor, Legs, ClassItems) for all 3 classes, all Shader items
- Each item stored with: itemHash, itemName, itemType, itemSubType, classType, iconPath
- Manifest refresh runs without timing out (must process in batches if needed)
- `manifestMeta` table updated with new version and timestamp after successful fetch
- AI recommendation action uses Convex DB for item lookup — never calls Bungie API at recommendation time
Related Stories: FR-003

**FR-009: Community Feed**
Priority: P0
Description: A page at /forge showing a feed of public looks shared by all users, sorted by newest. Each look card shows: look name, Guardian class, creator username, armor icons, shader swatches, color palette, forge count, and Forge This button. Paginated with 20 looks per page. Accessible to unauthenticated users.
Acceptance Criteria:
- Feed shows only looks with `isPublic: true`
- Sorted by `createdAt` descending (newest first) by default
- Pagination: first page shows 20 looks, Load More shows next 20
- Each card shows all required fields (name, class, creator, icons, swatches)
- Forge This triggers auth if not signed in
- Empty state shown when no public looks exist
Related Stories: US-008, US-009

**FR-010: Forge This**
Priority: P0
Description: A button on community look cards and the look detail page that creates a copy of the look in the current user's vault, attributed to the original creator.
Acceptance Criteria:
- Creates a new look record with `forgedFromId` set to source look ID
- Increments `forgeCount` on the source look
- New look added to user's vault with "(Forged from @username)" attribution visible in detail
- Success toast: "Forged. Now in your vault."
- Requires auth — prompts sign-in if not authenticated
Related Stories: US-009

**FR-011: Look Sharing**
Priority: P1
Description: A toggle on the look detail page that makes a vault look public (visible in community feed) or private (vault only). When made public, a shareable URL (/look/[id]) is available.
Acceptance Criteria:
- Toggle is visible only to look owner
- Toggle state persists correctly in Convex
- Shared looks appear in community feed within 1 page reload
- Look detail page at /look/[id] is accessible to any user when `isPublic: true`
- Page is inaccessible (404) to non-owners when `isPublic: false`
Related Stories: US-010

**FR-012: Look Rename**
Priority: P1
Description: Inline editing of look name on the look detail page.
Acceptance Criteria:
- Click on look name activates an inline edit input
- Enter or click-away saves the new name
- Escape cancels edit and restores original name
- Name must be 1–60 characters
- Requires ownership — non-owners cannot trigger rename
Related Stories: US-006

---

## 7. Non-Functional Requirements

### Performance
- **LCP (Largest Contentful Paint):** < 2 seconds on standard broadband (10Mbps+)
- **Time to Interactive:** < 3 seconds on standard broadband
- **AI recommendation response time:** < 5 seconds (p95), < 3 seconds (p50)
- **Vault load time:** < 1 second for first 50 looks
- **Community feed load time:** < 1 second for first 20 looks
- **Vault save (optimistic):** Immediate UI update; server confirmation < 500ms
- **Initial JS bundle:** < 200KB gzipped (use Next.js dynamic imports for below-the-fold features)
- **Bungie icon loading:** Serve images with appropriate cache headers. Use `next/image` with Bungie CDN domain whitelisted in `next.config.ts`

### Security
- All API keys stored server-side in Convex environment variables only
- Convex mutations validate user ownership before any write/delete operation
- Vibe input sanitized: strip HTML, limit to 280 characters, validate as string before passing to Claude
- Claude prompt injection defense: vibe input is passed as user content in a structured prompt — the system prompt explicitly instructs Claude to only respond with D2 fashion recommendations regardless of user input
- Bungie API key sent only from Convex server-side actions, never exposed to client
- Rate limiting: 10 AI recommendations per authenticated user per hour; 3 per session for unauthenticated users
- CORS: Next.js API routes (if any) restrict to same origin

### Accessibility
- WCAG 2.1 AA compliance target
- All text on backgrounds meets 4.5:1 contrast ratio minimum
- All interactive elements have visible focus indicators: 2px `--color-accent` outline with 2px offset
- All Bungie item icons have `alt` text using item name from manifest
- Vibe input announces recommendation result to screen readers via `aria-live="polite"` on the recommendation container
- Minimum touch target size: 44×44px
- Keyboard navigation: Tab order follows visual reading order; Escape closes modals; Enter/Space activates buttons
- Color is never the sole differentiator — class badges use both color and text label

### Scalability
- Convex free tier supports 1M function calls/month — sufficient for 1,000 MAU at average 30 sessions/month
- Bungie manifest cached in Convex — zero per-recommendation Bungie API calls
- Community feed queries use indexed fields (`by_public_created`) — O(1) lookup regardless of total look count
- No server-side rendering of user-specific data on community feed pages — static shell + client-side data fetch

### Reliability
- 99.5% uptime target (Vercel + Convex SLAs both exceed this)
- Graceful degradation when Anthropic API is unavailable: show error state with retry button ("Our style AI is taking a break. Try again in a moment.")
- Graceful degradation when Bungie API is unavailable: manifest refresh fails silently; existing cache continues to serve recommendations
- No data loss on look save: Convex provides ACID transactions — vault saves are atomic

---

## 8. UI/UX Requirements

### Screen: Homepage / Vibe Input
**Route:** `/`
**Purpose:** First experience for new and returning users — enter a vibe and get a recommendation.

**Layout:** Centered single-column layout, max-width 680px, vertically centered on screen for first visit. Header with logo + nav above. Below the fold: brief "How it works" section (3 steps).

**States:**
- **Empty/Default:** Vibe input prompt visible, class selector below it, Generate button disabled. Tag line above input: "What's your Guardian's vibe?"
- **Loading:** Generate button replaced with skeleton. Input disabled. Recommendation area below shows skeleton card (matching recommendation card dimensions).
- **Populated:** Recommendation card animates in. Generate replaced with "Try Again" button. Save to Vault button prominent at bottom of card.
- **Error:** Error message below input: "Something went wrong. Try again." with retry button.

**Key Interactions:**
- Type in input → character counter appears at 200+ chars
- Select class → class badge highlights with accent color
- Click Generate (or Cmd+Enter) → loading state, then recommendation
- Click Save to Vault (authenticated) → optimistic save, success toast, vault CTA
- Click Save to Vault (unauthenticated) → Clerk sign-in modal

**Components Used:** `VibeInput`, `ClassSelector`, `Button` (primary + secondary), `RecommendationCard`, `Skeleton`, `Toast`

---

### Screen: Vault
**Route:** `/vault`
**Purpose:** Browse and manage the user's saved looks. Requires authentication.

**Layout:** Full-width layout with sticky class filter bar at top. Responsive card grid below (`auto-fill, minmax(280px, 1fr)`, 24px gap). Page header: "Your Vault" with look count.

**States:**
- **Empty:** Centered empty state: vault icon, "Your vault is empty — for now." subtext, "Forge Your First Look" CTA button linking to homepage.
- **Loading:** Grid of skeleton cards (same dimensions as look cards).
- **Populated:** Grid of `LookCard` components. Filter bar shows All / Hunter / Warlock / Titan.
- **Error:** "Couldn't load your vault. Refresh to try again."

**Key Interactions:**
- Click class filter → grid filters client-side (no new query)
- Click look card → navigate to `/look/[id]`
- Hover look card → card translates 2px up

**Components Used:** `LookCard`, `ClassFilter`, `PageContainer`, `Skeleton`

---

### Screen: Look Detail
**Route:** `/look/[id]`
**Purpose:** Full look detail, management controls for owner, Forge This for visitors.

**Layout:** Two-column on desktop (look info left, action panel right), single column on mobile. Look name as page H1. Guardian class badge. Armor slot rows below. Color palette row. Style rationale paragraph. Action panel: owner controls OR Forge This button.

**States:**
- **Loading:** Skeleton matching the populated layout.
- **Owner view:** Shows rename (click-to-edit on name), Share toggle, Delete button.
- **Visitor view:** Shows Forge This button. If unauthenticated, Forge This triggers auth modal.
- **Not found / private:** 404 message if look doesn't exist or user doesn't have access.

**Key Interactions:**
- Click look name (owner) → inline edit activates
- Press Enter / click away from name edit → saves new name
- Press Escape from name edit → cancels
- Click Share toggle → toggles `isPublic`, updates feed
- Click Forge This → saves copy to vault, success toast
- Click Delete → confirmation dialog, then delete + redirect to /vault

**Components Used:** `ArmorSlotRow`, `ShaderSwatch`, `Button`, `Badge`, `ConfirmDialog`

---

### Screen: Community Feed
**Route:** `/forge`
**Purpose:** Discover and remix looks shared by other Guardians. Accessible unauthenticated.

**Layout:** Full-width layout. Sort controls at top (Newest / Popular). Responsive card grid (`auto-fill, minmax(280px, 1fr)`, 24px gap). Load More button at bottom.

**States:**
- **Loading:** Grid of skeleton cards.
- **Populated:** Grid of `CommunityLookCard` components.
- **Empty:** "Nothing shared yet. Be the first." + CTA to save and share a look.
- **Error:** "Couldn't load the feed. Refresh to try again."

**Key Interactions:**
- Click sort toggle → re-fetches feed with new sort
- Click look card → navigate to `/look/[id]`
- Click Forge This on card (authenticated) → forge + toast
- Click Forge This on card (unauthenticated) → auth modal

**Components Used:** `CommunityLookCard`, `ForgeButton`, `Button`, `Skeleton`

---

### Screen: User Profile
**Route:** `/profile`
**Purpose:** View and edit own profile. See count of saved and public looks.

**Layout:** Centered, narrow column (max 480px). Avatar, username, bio. Stats: X looks in vault, Y shared. Edit profile button.

**States:**
- **View:** Shows user info and stats.
- **Edit:** Username and bio become editable inline.
- **Loading:** Skeleton.

**Components Used:** `Button`, `Input`

---

## 9. Design System

### Color Tokens

```css
/* src/styles/globals.css */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap');

:root {
  --color-bg: #0A0A0F;
  --color-surface: #13131A;
  --color-surface-raised: #1C1C26;
  --color-border: #2A2A38;
  --color-text-primary: #F0F0F5;
  --color-text-secondary: #8A8A9A;
  --color-text-tertiary: #55556A;
  --color-accent: #E8825A;
  --color-accent-hover: #F0956D;
  --color-success: #5DB87A;
  --color-warning: #E8B45A;
  --color-error: #E05A5A;

  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  --radius-card: 12px;
  --radius-button: 8px;
  --radius-pill: 9999px;
  --radius-image: 8px;

  --transition-fast: 150ms ease-out;
  --transition-base: 200ms ease-out;

  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.4);
  --shadow-raised: 0 4px 16px rgba(0, 0, 0, 0.5);
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}

body {
  background-color: var(--color-bg);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.6;
}
```

### Tailwind Configuration

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        void: '#0A0A0F',
        deep: '#13131A',
        lift: '#1C1C26',
        edge: '#2A2A38',
        ghost: '#F0F0F5',
        mist: '#8A8A9A',
        fade: '#55556A',
        forge: '#E8825A',
        ember: '#F0956D',
        radiant: '#5DB87A',
        solar: '#E8B45A',
        crimson: '#E05A5A',
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '12px',
        button: '8px',
        pill: '9999px',
        image: '8px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.4)',
        raised: '0 4px 16px rgba(0,0,0,0.5)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
      },
      maxWidth: {
        content: '1280px',
      },
    },
  },
  plugins: [],
}

export default config
```

### Component Specifications

**Button — Primary:**
```
background: var(--color-accent)
color: #FFFFFF
border-radius: var(--radius-button)
padding: 12px 24px
font-size: var(--text-base)
font-weight: 500
transition: background var(--transition-fast)
hover: background var(--color-accent-hover)
disabled: opacity 0.4, cursor not-allowed
```

**Button — Secondary:**
```
background: transparent
color: var(--color-text-primary)
border: 1px solid var(--color-border)
border-radius: var(--radius-button)
padding: 12px 24px
font-size: var(--text-base)
font-weight: 500
hover: background var(--color-surface-raised)
```

**Card:**
```
background: var(--color-surface)
border: 1px solid var(--color-border)
border-radius: var(--radius-card)
padding: 24px
transition: transform var(--transition-base), background var(--transition-base)
hover: transform translateY(-2px), background var(--color-surface-raised)
```

**Vibe Input:**
```
background: transparent
border: none
border-bottom: 1px solid var(--color-border)
color: var(--color-text-primary)
font-size: var(--text-lg)
padding: 16px 0
width: 100%
focus: border-bottom-color var(--color-accent), outline: none
placeholder color: var(--color-text-tertiary)
```

**Class Selector Button (one of three):**
```
background: var(--color-surface)
border: 1px solid var(--color-border)
border-radius: var(--radius-button)
padding: 10px 20px
font-size: var(--text-sm)
font-weight: 500
color: var(--color-text-secondary)
selected: background var(--color-accent), color #FFFFFF, border-color var(--color-accent)
hover (unselected): background var(--color-surface-raised)
```

**Badge (class indicator):**
```
background: var(--color-surface-raised)
border: 1px solid var(--color-border)
border-radius: var(--radius-pill)
padding: 4px 12px
font-size: var(--text-xs)
font-weight: 500
color: var(--color-text-secondary)
```

---

## 10. Auth Implementation

### Auth Flow

1. User arrives at homepage — no auth required for first recommendation
2. User clicks "Save to Vault" — Clerk sign-in modal appears
3. User signs in with Discord or Google
4. On first sign-in, `users.upsert` Convex mutation is called from `ConvexProviderWithClerk` setup (or from a layout-level `useEffect`)
5. User is now authenticated — vault save completes
6. Subsequent visits: Clerk session persists, user auto-authenticated

### Provider Configuration

```typescript
// src/app/layout.tsx
import { ClerkProvider } from '@clerk/nextjs'
import { ConvexProviderWithClerk } from 'convex/react-clerk'
import { ConvexReactClient } from 'convex/react'
import { useAuth } from '@clerk/nextjs'

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <html lang="en">
          <body>{children}</body>
        </html>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  )
}
```

```typescript
// convex/auth.config.ts
export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN,
      applicationID: "convex",
    },
  ],
}
```

### Protected Routes

```typescript
// src/middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isProtectedRoute = createRouteMatcher(['/vault(.*)', '/profile(.*)'])

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect()
})

export const config = {
  matcher: ['/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)'],
}
```

Routes `/vault` and `/profile` redirect to sign-in if unauthenticated. Routes `/`, `/forge`, and `/look/[id]` are publicly accessible.

### User Session Management

```typescript
// convex/users.ts
import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const upsert = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) throw new Error("Not authenticated")

    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", q => q.eq("clerkId", identity.subject))
      .first()

    if (existing) {
      // Update last seen / sync display name changes from Clerk
      await ctx.db.patch(existing._id, {
        username: identity.name ?? existing.username,
        updatedAt: Date.now(),
      })
      return existing._id
    }

    return await ctx.db.insert("users", {
      clerkId: identity.subject,
      username: identity.name ?? identity.email?.split('@')[0] ?? "Guardian",
      email: identity.email ?? "",
      avatarUrl: identity.pictureUrl,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    })
  },
})
```

Call `useMutation(api.users.upsert)` in a `useEffect` after the user signs in (listen for Clerk's `useUser().isSignedIn` becoming true).

### Role-Based Access

No roles in v1. All authenticated users have equal permissions. Ownership-based access control is enforced in Convex mutations by comparing `ctx.auth.getUserIdentity().subject` against the `userId` field on the look.

---

## 12. Edge Cases & Error Handling

### Feature: AI Recommendation

| Scenario | Expected Behavior | Priority |
|---|---|---|
| Anthropic API timeout (> 10s) | Show error: "Taking too long. Try again." — retry button visible | P0 |
| Anthropic API unavailable | Show error: "Our style AI is taking a break. Try again in a moment." | P0 |
| Claude returns malformed JSON | Retry up to 2 times with same prompt. After 3 failures, show generic error | P0 |
| Claude returns item hashes not in manifest | Fall back to item name only (no icon) — don't crash the card | P1 |
| User submits empty vibe | Generate button disabled — impossible by design | P0 |
| User submits vibe > 280 chars | Input truncates at 280 — impossible by design | P0 |
| Rate limit exceeded (10/hour) | Show: "You've generated a lot of looks! Come back in an hour." | P1 |
| User inputs non-English text | Pass through to Claude — Claude handles multilingual input | P2 |

### Feature: Bungie Manifest

| Scenario | Expected Behavior | Priority |
|---|---|---|
| Bungie API unavailable during scheduled refresh | Log error, keep existing cache, retry next scheduled run | P0 |
| Manifest refresh times out mid-fetch | Partial data stored with manifest version unchanged — retry on next run | P1 |
| Item icon URL returns 404 from Bungie CDN | Show placeholder icon (solid `--color-surface-raised` square) | P1 |
| Manifest schema changes after Bungie update | Alert logged to Convex — manifest refresh fails gracefully, team investigates | P1 |

### Feature: Vault & Looks

| Scenario | Expected Behavior | Priority |
|---|---|---|
| Save fails (network error) | Optimistic update reverted — error toast: "Save failed. Try again." | P0 |
| Delete fails (network error) | Toast: "Couldn't delete. Try again." — look remains | P0 |
| User navigates to /look/[id] for non-existent look | 404 page: "This look doesn't exist." with CTA to go to community feed | P0 |
| User navigates to /look/[id] for private look they don't own | 404 page (don't reveal existence) | P0 |
| Rename to empty string | Inline edit rejects — minimum 1 character enforced | P1 |
| Two devices saving at same time | Last write wins — Convex handles concurrency | P2 |

### Feature: Auth

| Scenario | Expected Behavior | Priority |
|---|---|---|
| Clerk session expires mid-session | Convex calls fail with auth error — user redirected to sign-in | P0 |
| First-time user, `users.upsert` fails | Show error, don't create broken state. Log to Convex | P0 |
| User signs out mid-vault visit | Redirect to homepage | P0 |
| Discord OAuth denied by user | Return to sign-in page with no error message | P1 |

---

## 13. Dependencies & Integrations

### Core Dependencies

```json
{
  "next": "latest",
  "react": "latest",
  "react-dom": "latest",
  "convex": "latest",
  "convex/react-clerk": "latest",
  "@clerk/nextjs": "latest",
  "@anthropic-ai/sdk": "latest",
  "typescript": "latest",
  "tailwindcss": "latest",
  "lucide-react": "latest",
  "clsx": "latest",
  "tailwind-merge": "latest"
}
```

**Notes:**
- `clsx` + `tailwind-merge`: use together as a `cn()` utility for conditional className composition
- `lucide-react`: icon library — use outline style exclusively
- `@anthropic-ai/sdk`: installed in both `package.json` and imported in Convex functions (Convex supports npm packages in actions)

### Development Dependencies

```json
{
  "@types/node": "latest",
  "@types/react": "latest",
  "@types/react-dom": "latest",
  "eslint": "latest",
  "eslint-config-next": "latest",
  "prettier": "latest",
  "prettier-plugin-tailwindcss": "latest"
}
```

### Third-Party Services

| Service | Purpose | Pricing | API Key Required | Rate Limits |
|---|---|---|---|---|
| **Convex** | Backend, DB, scheduled functions | Free up to 1M calls/month | No key — uses Convex deployment URL | None for own deployment |
| **Clerk** | Authentication | Free up to 10,000 MAU | Publishable + Secret key | None for normal use |
| **Anthropic** | AI recommendations (Claude 3.5 Haiku or Sonnet) | ~$0.003–0.008/recommendation | `ANTHROPIC_API_KEY` | 4,000 RPM on Tier 1 |
| **Bungie API** | D2 manifest data (armor, shaders) | Free | `BUNGIE_API_KEY` | 250 req/10s for manifest; cached so rarely hit |
| **Vercel** | Frontend hosting + CDN | Free hobby tier | None | None |
| **Bungie CDN** | Item icon images | Free (public CDN) | None | None enforced |

---

## 14. Out of Scope

**Bungie OAuth / In-game Sync:** Connecting to a user's Bungie account to see owned items or apply loadouts in-game. Doubles MVP timeline, adds OAuth compliance requirements. Reconsider at 6-month mark.

**Native Mobile App:** A React Native or Flutter app. The web app is fully responsive and sufficient for v1. Reconsider at 12 months if mobile usage > 40% of sessions.

**Creator Monetization:** Tipping, featured look slots, or paid promotion for community creators. Requires payment infrastructure and community moderation maturity. Reconsider at 6 months.

**AI Image Generation:** Generating a rendered image of the Guardian wearing the recommended look using generative AI or 3D Bungie assets. Requires asset licensing and significant compute cost. Reconsider at 12 months.

**Shader Ownership Tracking:** Letting users flag which shaders they own and filtering recommendations to owned-only. Requires either Bungie OAuth or tedious manual input. Reconsider in Phase 2 as a manual flag system.

**Social Features (follows, likes, comments):** Community interaction beyond forging — following creators, liking looks, commenting. Adds moderation complexity. Reconsider at 6 months when community size warrants it.

**Light Mode:** The dark UI is the brand. Light mode is explicitly deferred — it's significant implementation work with no validated user demand for this product category.

---

## 15. Open Questions

**Q1: Which Claude model for recommendations?**
Options: Claude 3.5 Haiku (faster, cheaper, ~$0.003/call), Claude 3.5 Sonnet (better reasoning, ~$0.008/call). Recommended default: **start with Haiku, upgrade to Sonnet if recommendation quality feedback is poor**. The structured prompt with manifest data may constrain the output enough that Haiku performs comparably to Sonnet for this use case.

**Q2: How many armor candidates to pass to Claude per recommendation?**
The manifest contains hundreds of armor items per class. Passing all of them would exceed context limits and produce inconsistent results. Options: (a) random sample of 20 items per slot category, (b) curated hand-picked "best-for-AI" items, (c) filter by exotic/legendary tier. Recommended default: **15 items per slot category (random sample from Legendary + Exotic), 30 shaders**. Adjust based on recommendation quality feedback.

**Q3: Should unauthenticated users get unlimited recommendations, or a cap?**
Allowing unlimited unauthenticated recommendations risks API cost abuse. Options: (a) 3 per session (browser session storage), (b) unlimited but rate-limited by IP, (c) unlimited with no cap. Recommended default: **3 per session for unauthenticated users, unlimited for authenticated** — enough to demonstrate value, incentivizes sign-up.

**Q4: How should the community feed handle spam or low-quality looks?**
Early community may be self-policing. Options: (a) no moderation in v1, (b) minimum vault looks required before sharing (e.g. must have 3+ saved looks), (c) manual moderation. Recommended default: **require 2+ saved looks before sharing is unlocked** — this is a natural spam deterrent that's trivially implemented as a Convex mutation guard.

**Q5: Should looks be shareable via a public link before the user signs in?**
The `/look/[id]` route is publicly accessible for public looks. This enables viral sharing on Reddit/Twitter — a crucial distribution mechanism. This is the recommended approach and is reflected in FR-007. Confirm this is intentional before launch (it exposes the look to web indexing, which is a good thing for SEO).

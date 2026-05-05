# Shadeforge

The AI-powered style companion for Destiny 2 — describe your vibe, build your look, and save your best Guardian fits.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Styling:** Tailwind CSS v4 with design tokens in CSS variables
- **Backend:** Convex (functions + database)
- **Auth:** Clerk (Discord + Google providers)
- **AI:** Anthropic Claude (wired in Phase 1)
- **Game data:** Bungie API manifest (cached in Convex, refreshed weekly)

## Local development

```bash
npm install
npx convex dev      # interactive: signs you into Convex, provisions a deployment, generates convex/_generated/
npm run dev         # http://localhost:3000
```

`npx convex dev` writes `NEXT_PUBLIC_CONVEX_URL` into `.env.local` and keeps watching `convex/` for changes. Leave it running in a second terminal while you work.

## Required environment variables

Copy `.env.local.example` → `.env.local`, then fill in:

| Variable | Where it goes | How to get it |
|---|---|---|
| `NEXT_PUBLIC_CONVEX_URL` | `.env.local` | Set automatically by `npx convex dev` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | `.env.local` | Clerk dashboard → API Keys |
| `CLERK_SECRET_KEY` | `.env.local` | Clerk dashboard → API Keys |
| `CLERK_JWT_ISSUER_DOMAIN` | Convex env (`npx convex env set`) | Clerk dashboard → JWT Templates → "convex" template |
| `ANTHROPIC_API_KEY` | Convex env (`npx convex env set`) | https://console.anthropic.com (Phase 1) |
| `BUNGIE_API_KEY` | Convex env (`npx convex env set`) | https://www.bungie.net/en/Application (Phase 1) |

## First-time external setup

1. **Convex:** Run `npx convex dev`. Sign in via the browser flow. A deployment is provisioned and `NEXT_PUBLIC_CONVEX_URL` is written to `.env.local`.
2. **Clerk:** Create an application at https://dashboard.clerk.com. Enable Discord and Google social providers. Copy the publishable + secret keys into `.env.local`.
3. **Clerk JWT template:** In the Clerk dashboard, create a JWT template named `convex`. Copy the Issuer URL and run `npx convex env set CLERK_JWT_ISSUER_DOMAIN <issuer-url>`.

Once Convex generates `convex/_generated/api.ts`, replace the `anyApi.users.upsert` reference in `src/components/auth/ConvexAuthSync.tsx` with the typed `api.users.upsert`.

## Project structure

```
shadeforge/
├── src/
│   ├── app/               # App Router routes
│   ├── components/
│   │   ├── ui/            # Design system primitives (Button, Card, Badge, Skeleton, Input, Toast)
│   │   ├── layout/        # Header, Nav, PageContainer
│   │   └── auth/          # ConvexAuthSync
│   ├── lib/               # cn(), types, bungie helpers
│   └── styles/            # globals.css with design tokens
├── convex/                # Backend functions + schema
└── public/
```

## Scripts

- `npm run dev` — local Next.js dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npx convex dev` — Convex dev loop (run alongside `npm run dev`)

## Roadmap

See [docs/product-roadmap.md](docs/product-roadmap.md). Phase 0 (foundation) is complete; Phase 1 (Bungie manifest + AI engine) is next.

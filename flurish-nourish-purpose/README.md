# Flurish Nourish Purpose — Ingredient Intelligence

> **Herbal · Cosmetology · Vitality**

A living encyclopedia ecosystem that transforms ingredient knowledge into actionable intelligence across three interconnected editions.

## Architecture

```
flurish-nourish-purpose/
├── apps/
│   ├── herbal/           → fnp.com              (port 3000)
│   ├── cosmetology/      → cosmetology.fnp.com   (port 3001)
│   └── vitality/         → vitality.fnp.com      (port 3002)
├── packages/
│   ├── ui/               → Shared shadcn/ui components
│   ├── design-tokens/    → Colors, typography, palettes
│   ├── database/         → Supabase client & queries
│   ├── auth/             → Supabase Auth (SSR)
│   ├── ai/               → Claude synthesis engine
│   ├── search/           → Fuse.js (MVP) → Algolia (V2)
│   ├── analytics/        → Plausible integration
│   ├── utils/            → Shared utilities (slug, hash, PRAL)
│   ├── types/            → TypeScript types & enums
│   └── config/           → Edition configs & feature flags
└── turbo.json
```

## Tech Stack

| Layer        | Technology                           |
|-------------|--------------------------------------|
| Framework    | Next.js 14 (App Router)              |
| Styling      | Tailwind CSS + shadcn/ui             |
| Animation    | Framer Motion                        |
| Database     | Supabase (PostgreSQL)                |
| Auth         | Supabase Auth (SSR)                  |
| AI           | Claude API (Anthropic)               |
| Search       | Fuse.js (MVP) → Algolia             |
| Viz          | Recharts + D3.js (Vitality)          |
| Analytics    | Plausible (cookieless)               |
| Monorepo     | Turborepo + pnpm                     |
| Hosting      | Vercel                               |
| Typography   | Georgia (h) + Calibri (body)         |

## Quick Start

```bash
# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local

# Start all editions in development
pnpm dev

# Start a single edition
pnpm dev:herbal
pnpm dev:cosmetology
pnpm dev:vitality
```

## Editions

### 🌿 Herbal Edition
Nature's Intelligence, Encyclopedized. 900+ botanicals with pH values, alkaline ratings, and cultural histories. AI-powered synthesis of multi-ingredient remedies.

### 🧴 Cosmetology Edition
Know What Touches Your Skin. INCI nomenclature, comedogenic ratings, HLB calculations, formulation chemistry, and cultural beauty rituals.

### 💧 Vitality Edition
Understand Your Body's Deepest Rhythms. Circadian biology, fasting protocols, autophagy science, PRAL calculations, and personalized 24-hour protocols.

## Database Schema

See `fnp_shared_schema.sql` in the project root for the complete Supabase migration. Uses a hub-and-spoke model:
- **Hub**: Shared `ingredients` table with common fields
- **Spokes**: Edition-specific extension tables (`herbal_ingredient_data`, `cosmetology_ingredient_data`, `vitality_compounds`, etc.)

## Supabase Setup & Deploy

The repository includes Supabase CLI scaffolding in `supabase/` and the initial migration:

- `supabase/config.toml`
- `supabase/migrations/20260307000000_unified_schema.sql`

### 1) Configure env

Copy and fill env vars:

```bash
cp .env.example .env.local
```

Required for deployment commands:

- `SUPABASE_PROJECT_REF`
- `SUPABASE_ACCESS_TOKEN`
- `SUPABASE_DB_PASSWORD`

### 2) Link to your remote Supabase project

```bash
pnpm db:link
```

### 3) Push schema migration (deploy SQL)

```bash
pnpm db:push
```

### 4) Generate DB types from linked project

```bash
pnpm db:types
```

### Optional local Supabase stack

```bash
pnpm supabase:start
pnpm supabase:status
pnpm supabase:stop
```

## Build Agent

This project is designed to be built using the FORGE build agent (see `FORGE_Agent_Persona_Guide.json`). The `fnp_FORGE_Task_Plan.json` contains the complete 12-sprint, 24-week execution plan.

## License

Private — All rights reserved.

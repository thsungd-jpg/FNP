# FNP Project: Comprehensive Structure & Features Analysis

**Project Name:** Flurish Nourish Purpose — Ingredient Intelligence  
**Architecture:** Monorepo (Turborepo + pnpm)  
**Framework:** Next.js 14 (App Router)  
**Hosting:** Three interconnected editions on Vercel  
**Date Analyzed:** March 29, 2026

---

## Executive Overview

FNP is a sophisticated multi-edition ingredient intelligence platform combining three specialized apps focusing on herbal remedies, cosmetic formulation, and vital wellness. The platform integrates AI-powered synthesis, user collections, payment tiers, and cross-edition navigation.

---

## 🏗️ Architecture

### Monorepo Structure
```
flurish-nourish-purpose/
├── apps/                    # Three main Next.js applications
│   ├── herbal/              # Port 3000 (fnp.com)
│   ├── cosmetology/         # Port 3001 (cosmetology.fnp.com)
│   └── vitality/            # Port 3002 (vitality.fnp.com)
├── packages/                # Shared libraries
│   ├── ui/                  # shadcn/ui components + custom
│   ├── design-tokens/       # Colors, typography, tokens
│   ├── database/            # Supabase client, queries, migrations
│   ├── auth/                # Supabase Auth (SSR support)
│   ├── ai/                  # Claude API integration
│   ├── search/              # Search engine (Fuse.js → Algolia)
│   ├── analytics/           # Plausible integration
│   ├── payments/            # Stripe payment processing
│   ├── api-keys/            # API key management
│   ├── community/           # Community features
│   ├── pdf/                 # PDF export functionality
│   ├── types/               # Shared TypeScript types
│   ├── utils/               # Utility functions
│   └── config/              # Feature flags, edition configs
└── turbo.json               # Build configuration
```

### Tech Stack
| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Animation** | Framer Motion |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth (SSR) |
| **AI/LLM** | Claude API (Anthropic) |
| **Search** | Fuse.js (MVP) → Algolia |
| **Visualization** | Recharts + D3.js (Vitality) |
| **Analytics** | Plausible (cookieless) |
| **Payments** | Stripe |
| **Fonts** | Pacifico (logo), Outfit (headings), Inter (body) |

---

## 📱 THE THREE EDITIONS

### 1️⃣ HERBAL EDITION (Port 3000)
**Tagline:** "Nature's Intelligence, Encyclopedized"

#### Primary Navigation Links
- Home
- Ingredients (900+ botanicals with full profiles)
- Synthesizer (AI-powered multi-ingredient remedy generation)
- Recipes (Alkaline recipes with benefit tags and seasonal filtering)
- What If (Thought-provoking hypotheses in herbal science)
- Collections (User-saved ingredient collections)
- Contribute (Community contributions)
- Pro (Premium billing)

#### Key Features & Pages

**Ingredient Database**
- Browse 900+ botanical ingredients
- Searchable by name and botanical name
- Individual ingredient profiles (`/ingredients/[slug]`)
- Data includes: pH values, alkaline ratings, properties, traditions, uses

**Synthesizer** (`/synthesizer`)
- Select 2–6 herbal ingredients
- AI-powered analysis and recommendations
- Output options:
  - Synergy Analysis (ingredient compatibility)
  - Remedy Protocol (healing instructions)
  - Recipe/Preparation (usage instructions)
  - Comprehensive Report (full analysis)
- Local storage persistence for selected ingredients
- Real-time preview of combinations

**Recipe Library** (`/recipes`)
- Curated alkaline recipes grounded in tradition
- Filtering by:
  - Benefit tags (immune support, digestion, etc.)
  - Traditions (Ayurvedic, TCM, African, etc.)
  - Seasons (spring, summer, fall, winter)
- Featured recipes highlighted
- Individual recipe profiles (`/recipes/[slug]`)

**What If Explorer** (`/what-if`)
- Exploratory articles at intersection of herbal science and alkaline methodology
- Featured articles + regular library
- Taggable content for filtering
- Individual article pages (`/what-if/[slug]`)

**Collections** (`/collections`)
- Protected route (authentication required)
- Create/manage collections of ingredients
- Delete collections
- Display item count per collection
- Public and private visibility options
- Cross-edition support

**Additional Pages**
- Home with intent cards (hero section explaining the app's purpose)
- API Keys management (`/api-keys`)
- Auth pages (`/auth`, `/(auth)/login`, `/(auth)/signup`)
- Billing (`/billing`)
- Contribute form (`/contribute`)
- Submissions tracking (`/submissions`)

#### Shared Components
- `featured-ingredients-carousel` — Display featured botanical ingredients
- `ingredient-search` — Full-text search across ingredients
- `produce-tree` — Hierarchical visualization of produce
- `synthesizer/synthesizer-workbench` — Main ingredient selection interface
- `what-if/what-if-grid` — Grid layout for what-if articles
- `recipes-grid` — Gallery view for recipe library

#### Data Structure
- `data/ingredients.ts` — Master ingredient database
- `data/recipes.ts` — Recipe definitions with metadata
- `data/what-if-articles.ts` — Exploratory content
- `data/ingredient-expansion.ts` — Expanded ingredient data
- `data/produce-compendium.json` — Comprehensive produce reference
- `data/produce.ts` — Produce-specific data structure

---

### 2️⃣ COSMETOLOGY EDITION (Port 3001)
**Tagline:** "Know What Touches Your Skin"

#### Primary Navigation Links
- Home
- Ingredients (INCI nomenclature + cosmetic properties)
- Formulator (Interactive cosmetic formula builder)
- Concern Database (Safety & efficacy by skin concern)
- Skin Intelligence (Ingredient recommendations by skin type)
- Hair Intelligence (Ingredient recommendations for hair types)
- Rituals (Cultural beauty traditions from around world)
- Collections (Personal ingredient collections)
- Contribute
- Pro (Premium billing)

#### Key Features & Pages

**Ingredient Database**
- Browse cosmetic ingredients with:
  - INCI nomenclature (international naming)
  - Comedogenic rating (0–5 scale)
  - HLB value (Hydrophile-Lipophile Balance)
  - Formulation phase (oil, water, cool-down)
  - Category icons (oil, butter, extract, clay, etc.)
  - Safety tiers
  - Allergen information
  - Texture & feel
  - Function in formulation

**Formulator** (`/formulator`)
- Interactive cosmetic formula builder (client-side)
- Features:
  - Add 2+ ingredients with percentage allocation
  - Real-time formula analysis:
    - Total percentage validation
    - Phase separation check (oil vs. water phase)
    - HLB calculation for emulsifiers
    - Stability warnings
  - INCI label generation
  - Batch scaling (convert percentages to weights)
  - Preset formulation templates (e.g., hydrating moisturizer, anti-aging serum)
  - Downloadable formulation specifications
  - Local storage persistence
- Tabs:
  - Formulation builder
  - Analysis results
  - INCI label output
  - Batch scaling calculator

**Concern Database** (`/concern-database`)
- Searchable database of ingredients by skin concern
- Safety tiers:
  - ⚠️ Caution Advised
  - 🔶 Sensitization Potential
  - 🔴 Evidence of Harm
  - 🚫 Avoid
- Filter by:
  - Safety tier
  - Allergen presence
  - Maximum concentration limits
  - Comedogenic rating
- Detailed ingredient profiles with contraindications

**Skin Intelligence** (`/skin-intelligence`)
- Evidence-based ingredient matching by skin type:
  - **Dry Skin** — Emollients, occlusives, humectants (barrier repair focus)
  - **Oily Skin** — Lightweight, non-comedogenic options (sebum regulation)
  - **Combination** — Balanced formulations with zone-specific treatment
  - **Sensitive** — Anti-inflammatory, fragrance-free, minimal irritation
  - **Normal** — Maintenance & prevention focused
  - **Mature** — Regenerative, collagen-supporting, deeply nourishing
  - **Acne-Prone** — Non-comedogenic (≤1), antibacterial, pore-clearing
- Each profile links to filtered ingredient cards
- Ingredient cards show category, compatibility, and profile links

**Hair Intelligence** (`/hair-intelligence`)
- Companion to Skin Intelligence
- Hair-type specific recommendations
- Porosity, texture, and health considerations

**Rituals** (`/rituals`)
- Geographical exploration of cultural beauty traditions:
  - 🪷 South & Southeast Asia (Ayurvedic, Thai, Sri Lankan, etc.)
  - 🎎 East Asia (Japanese, Korean, Imperial Chinese traditions)
  - 🌍 Africa (West African, Egyptian, Moroccan, Hammam)
  - 🌎 Americas (Amazonian, Mesoamerican, Native American)
  - 🕌 Middle East & Mediterranean (Persian, Ottoman, Levantine)
  - 🏰 Europe (Greek, Roman, Medieval, French traditions)
- Display ingredient rituals by region
- Attribution and cultural context for each tradition
- Links back to ingredient profiles

**Collections** (`/collections`)
- Same as Herbal edition
- Protected route
- Personal ingredient collections management

#### Shared Components
- `featured-by-concern` — Display ingredients by skin concern
- `ingredient-search` — Search all cosmetic ingredients
- `skin-hair-grid` — Grid layout for skin type / hair type comparisons
- `category-grid` — Display ingredients by category
- `comedogenic-scale` — Visual scale of comedogenic ratings
- `fatty-acid-chart` — Recharts visualization of oleic/linoleic acid ratios
- `botanical-image` — Image display for ingredients

#### Lib Functions
- `formulation-engine.ts` — Core formulation analysis:
  - `analyzeFormulation()` — Validate formula structure
  - `scaleToBatch()` — Convert percentages to absolute weights
  - `generateINCILabel()` — Create INCI-compliant labels
- `ingredient-image-paths.ts` — Image asset mapping
- `validation.ts` — Input validation rules

#### Data Structure
- `data/ingredients/` directory with 13 files:
  - `index.ts` — Master export
  - `oils.ts` — Oil ingredient definitions
  - `butters.ts` — Butter ingredient definitions
  - `clays.ts` — Clay ingredient definitions
  - `extracts.ts` — Plant extract definitions
  - `essential-oils.ts` — Essential oil definitions
  - `emulsifiers.ts` — Emulsifier definitions
  - `surfactants.ts` — Surfactant definitions
  - `waxes.ts` — Wax ingredient definitions
  - `preservatives.ts` — Preservative definitions
  - `herbs-actives.ts` — Herbal active definitions
  - `ingredient-expansion.ts` — Extended ingredient data
  - `ingredient-expansion-2.ts` — Additional expanded data
- `data/formulations.ts` — Preset formulation templates

---

### 3️⃣ VITALITY EDITION (Port 3002)
**Tagline:** "Understand Your Body's Deepest Rhythms"

#### Primary Navigation Links
- Home
- Encyclopedia (Evidence-tiered knowledge base)
- Circadian Atlas (24-hour personalized protocols)
- Fasting Protocol (Intermittent fasting tracker)
- PRAL Calculator (Acid-alkaline meal analysis)
- Evidence Framework (Research methodologies)
- Collections (Personal data collections)
- Disclaimer
- Contribute
- Pro (Premium billing)

#### Key Features & Pages

**Encyclopedia** (`/encyclopedia`)
- Evidence-graded knowledge base
- Filter by "Pillar":
  - 💧 Water (Hydration science)
  - pH (Acid-alkaline balance)
  - 🔄 Autophagy (Cellular renewal)
  - ⏱️ Fasting (Intermittent fasting)
  - 🕐 Circadian (Circadian biology)
- Evidence tiers:
  - ✅ Tier A — Established (high-confidence research)
  - 🟡 Tier B — Emerging (promising early research)
  - 🔵 Tier C — Theoretical (speculative/in-vitro)
- Individual entry pages (`/encyclopedia/[slug]`)
- Search functionality across all entries
- Advanced mode toggle (for professional users)
- Pillar-specific visualization icons

**Circadian Atlas** (`/circadian-atlas`)
- Personalized 24-hour circadian protocol generator
- Inputs:
  - Chronotype (Early Bird/Intermediate/Night Owl)
  - MCTQ questionnaire (Munich Chronotype Questionnaire)
  - Sleep timing parameters
- Outputs:
  - Interactive circadian clock visualization (D3.js SVG)
  - Concentric rings showing:
    - Hormonal rhythms (cortisol, melatonin, etc.)
    - Metabolic windows
    - Neural activity phases
    - Digestive capacity windows
    - Behavioral optimization periods
  - Optimal eating window
  - Sleep/wake recommendations
  - Activity timing protocols
- Real-time event hovering for detailed information
- Color-coded event categories

**Fasting Protocol** (`/fasting-protocol`)
- Interactive fasting session tracker
- Features:
  - Real-time countdown timer
  - BHB (beta-hydroxybutyrate) estimation
  - Autophagy stage detection
  - Session history tracking
  - Electrolyte recommendations by fasting duration
  - Water & salt intake guidance
  - Fasting goal presets (16:8, 20:4, OMAD, extended)
- Client-side state management with local persistence
- Visual progress indicators

**PRAL Calculator** (`/pral-calculator`)
- Meal-by-meal acid-alkaline balance calculator
- Features:
  - Add foods to meal
  - Calculate Potential Renal Acid Load (PRAL)
  - Track daily acid-alkaline balance
  - Food database with pre-calculated PRAL values
  - Recommendations for alkalizing foods
  - Visual balance indicator (acidic ↔ alkaline)
- Supports custom food entry
- Historical tracking

**Evidence Framework** (`/evidence-framework`)
- Documentation of research methodologies
- Explanation of evidence tiers
- Citation and source tracking
- Methodology for knowledge grading

#### Shared Components
- Minimal app-specific components (simpler UI than other editions)
- `active-edition-navigation` — Cross-edition navigation

#### Lib Functions
- `circadian-engine.ts` — Main circadian calculation:
  - `generatePhaseMap()` — Calculate 24-hour phases
  - `CHRONOTYPE_PRESETS` — Preset chronotype profiles
  - `MCTQInput` — Munich Chronotype data structures
- PRAL and fasting algorithms

#### Data Structure
- `data/encyclopedia.ts` — Encyclopedia entries with pillar classification
- `data/encyclopedia-expansion.ts` — Extended encyclopedia content
- `data/fasting-protocols.ts` — Preset fasting protocols
- `data/pral-foods.ts` — PRAL value database for foods
- `data/pral-expansion.ts` — Extended PRAL data

---

## 🎨 Shared Design System

### UI Package (`packages/ui`)
**Location:** `packages/ui/src/components/`

#### Core Components (30+)
- **Structural**: `badge`, `breadcrumbs`, `card`, `content-rail-layout`, `navigation`, `sheet`, `tabs`, `dialog`, `scroll-area`
- **Input**: `input`, `button`
- **Display**: `skeleton`, `skeletons`, `tooltip`, `motion-page`, `page-transition`
- **Search**: `unified-search-bar`, `nav-search`
- **Navigation**: `active-edition-navigation`, `nav-theme-toggle`, `view-mode`, `scroll-progress`
- **Custom**: `branch-path`, `category-icons`, `cross-edition-badge`, `cross-edition-banner`, `cross-edition-spotlight`, `disclaimer-banner`, `discovery-lane`, `intent-card`, `leaf-shape`, `recently-viewed-section`, `theme-toggle`, `track-recently-viewed`

#### Reusable Hooks
- `useLocalStorage` — Client-side persistence
- `useViewMode` — Advanced/Standard mode toggle

#### Global Styles
- `globals.css` — Tailwind + custom CSS variables

### Design Tokens (`packages/design-tokens`)
- **Colors** — Edition-specific palettes:
  - Herbal: Herbal-green primary
  - Cosmetology: Plum/rose primary
  - Vitality: Navy/blue primary
- **Typography**:
  - Logo: Pacifico (serif script)
  - Headings: Outfit (modern geometric sans)
  - Body: Inter (clean sans-serif)
- **Spacing**, **Shadows**, **Borders** — Consistent across editions
- **Layout tokens** — Max-widths, padding scales

---

## 🔐 Authentication & User Features

### Auth Package (`packages/auth`)
- **Provider**: Supabase Auth (SSR-compatible)
- **Features**:
  - Server-side authentication middleware
  - Browser session management
  - OAuth integration support
  - Protected route handling

### Features Requiring Authentication
- **Collections** — Save personal ingredient/recipe collections
- **Billing/Pro** — Subscription management
- **Submissions** — Contribute new content
- **API Keys** — Manage personal API access

### Billing System (`packages/payments`)
- **Provider**: Stripe
- **Plan Tiers** (across all editions):
  - **Free** — Full access to encyclopedic data
  - **Pro** — Advanced tools (Formulator, Synthesizer, Circadian Atlas)
  - **Practitioner** — Professional-level features
- **Billing Pages** (`/billing`):
  - Plan comparison
  - Monthly/yearly toggle
  - Checkout via Stripe
  - Portal management (upgrade/downgrade)

---

## 🤖 AI Integration

### AI Package (`packages/ai`)
**Purpose:** Claude API integration for intelligent synthesis

**Modules:**
- `synthesizer.ts` — Multi-ingredient remedy/combination analysis
- `combinations.ts` — Ingredient compatibility checking
- `orchestrator.ts` — Multi-step AI workflows
- `cache.ts` — Response caching (avoid redundant API calls)
- `pregen.ts` — Pre-generated common responses
- `tag-match.ts` — Intelligent tagging suggestions
- `local.ts` — Local model fallbacks

**Features:**
- **Herbal Synthesizer** — Analyze synergy between 2–6 herbal ingredients
- **Recipe Recommendation** — Suggest preparations based on combos
- **Remedy Protocol** — Generate healing instructions
- **Formulation Analysis** (Cosmetology) — Provide formulation insights
- **Circadian Recommendations** (Vitality) — Personalized 24-hour protocols

---

## 🔍 Search & Discovery

### Search Package (`packages/search`)
- **Current MVP**: Fuse.js (client-side fuzzy search)
- **Planned V2**: Algolia (faster, scalable server-side)

### Search Features
- **Unified Search Bar** (`unified-search-bar`) — Cross-app search
- **Ingredient Search** — By name, INCI, botanical name, properties
- **Advanced Filtering** — Categories, concerns, benefits, traditions
- **Recently Viewed** — Track browsing history

### Discovery Features
- **Discovery Lanes** — "Featured ingredients", "trending", "seasonal"
- **Intent Cards** — Show primary use cases/purposes
- **Featured Sections** — Curated collections on home pages
- **Recently Viewed Section** — Personalized browsing history

---

## 📊 Data & Analytics

### Analytics Package (`packages/analytics`)
- **Provider**: Plausible (cookieless, privacy-focused)
- **Tracked Events**:
  - Page views (implicit)
  - Form submissions (Contribute, Collections)
  - Button clicks (Synthesizer, Formulator, Fasting tracker)
  - Search queries
  - Collection management actions
  - Subscription events (trial signup, upgrade)

### Database Package (`packages/database`)
- **Provider**: Supabase (PostgreSQL)
- **Structure**: Hub-and-spoke model:
  - **Hub**: Shared `ingredients` table (core ingredient data)
  - **Spokes**: Edition-specific extension tables:
    - `herbal_ingredient_data` — pH, alkalinity, traditions
    - `cosmetology_ingredient_data` — INCI, comedogenic, safety
    - `vitality_compounds` — Bioactive compounds, interactions
- **Key Tables**:
  - `ingredients` — Master ingredient registry
  - `collections` — User-created ingredient collections
  - `collection_items` — Items in collections
  - `submissions` — User contributions
  - `recipes` (Herbal) — Recipe definitions
  - `what_if_articles` (Herbal) — Exploratory content
  - `encyclopedia_entries` (Vitality) — Knowledge base

---

## 🛠️ Utilities & Types

### Utils Package (`packages/utils`)
- **Slug Generation** — URL-friendly names
- **Hashing** — Checksum/identity functions
- **PRAL Calculation** — Acid-alkaline math
- **Measurements** — Conversion utilities
- **Formatting** — Display-friendly value formatting

### Types Package (`packages/types`)
- **Edition Types** — `"herbal" | "cosmetology" | "vitality"`
- **Ingredient Types** — `HerbalIngredient`, `CosmetologyIngredient`, `VitalityCompound`
- **User Types** — `User`, `Collection`, `Submission`
- **Enums** — Safety tiers, evidence levels, chronotypes

---

## 🏠 Shared Features Across Editions

### Navigation & Layout
1. **Active Edition Navigation** — Switch between editions (top/side nav)
2. **Breadcrumbs** — Contextual navigation
3. **Theme Toggle** — Light/dark mode (per edition color palette)
4. **Disclaimer Banner** — Evidence/legal disclaimers
5. **Scroll Progress** — Visual reading progress indicator

### Content Pages
- **Home** — Hero section + intent cards + featured content + discovery lanes
- **Ingredients** — Master database browser
- **Collections** (`/collections`) — Manage personal collections
- **Auth** (`/(auth)/`) — Login/signup/protected routes
- **Billing** (`/billing`) — Subscription management
- **Contribute** (`/contribute`) — Submit new content
- **Submissions** (`/submissions`) — View submitted content
- **API Keys** (`/api-keys`) — Manage API access for developers

### Error Handling
- `error.tsx` — Global error boundary
- `not-found.tsx` — 404 page
- `loading.tsx` — Suspense fallback

---

## 🎯 Key Architectural Patterns

### 1. **Next.js App Router Structure**
- File-based routing
- Server Components by default
- Dynamic routes with `[slug]` parameters
- Parallel routes with `(auth)` groups for protected pages
- Metadata for SEO via `generateMetadata`

### 2. **Cross-Edition Navigation**
- Consistent navigation structure across all editions
- URL environment variables for inter-edition links:
  - `NEXT_PUBLIC_HERBAL_URL`
  - `NEXT_PUBLIC_COSMETOLOGY_URL`
  - `NEXT_PUBLIC_VITALITY_URL`
- Cross-edition badges/banners for related content

### 3. **Client/Server Boundary**
- Server Components for data fetching & rendering
- `"use client"` for interactive features:
  - Forms (Formulator, Synthesizer)
  - Collections management
  - Real-time trackers (Fasting, PRAL)
  - Search & filtering
  - Theme toggling

### 4. **Data Persistence**
- **Browser**: `useLocalStorage` hook for:
  - Selected ingredients (Formulator, Synthesizer)
  - Output preferences
  - View mode (Advanced/Standard)
  - Theme preference
- **Server**: Supabase for:
  - User accounts
  - Collections
  - Submissions
  - Analytics

### 5. **Dynamic Imports**
- Heavy components lazy-loaded:
  - Synthesizer Workbench
  - Fasting Protocol tracker
  - Circadian Atlas
  - PRAL Calculator
- Reduces initial bundle size

---

## 📈 Content Statistics

### Ingredient Coverage
- **Herbal**: 900+ botanicals
- **Cosmetology**: 200+ cosmetic ingredients
- **Vitality**: Compounds (vitamins, minerals, bioactives)

### Educational Content
- **Recipes** (Herbal): 50+ alkaline recipes
- **What If Articles** (Herbal): Exploratory content library
- **Encyclopedia Entries** (Vitality): 100+ evidence-graded entries
- **Rituals** (Cosmetology): 200+ cultural beauty traditions

---

## 🚀 Development Commands

```bash
# Install & setup
pnpm install
pnpm dev              # Start all 3 editions

# Single edition
pnpm dev:herbal
pnpm dev:cosmetology
pnpm dev:vitality

# Database
pnpm supabase:start
pnpm db:reset
pnpm db:seed
pnpm db:types       # Generate TS types from schema

# Testing & QA
pnpm test           # Unit tests (Vitest)
pnpm test:run       # Single run
pnpm e2e            # Playwright E2E tests
pnpm e2e:headed     # With browser visible
pnpm e2e:ui         # Interactive UI mode

# Quality checks
pnpm lint
pnpm type-check
pnpm format
```

---

## 🎨 Design Highlights

### Visual Hierarchy
- **Edition-Specific Color Palettes**:
  - Herbal: Warm greens & earth tones
  - Cosmetology: Plum, rose, elegant botanicals
  - Vitality: Cool navy, ocean blues
- **Typography Scale**: Pacifico (logo) → Outfit (headings) → Inter (body)

### Interaction Patterns
- **Animated Transitions**: Framer Motion for page/card animations
- **Hover States**: Cards lift on hover, colors shift on focus
- **Skeleton Loading**: Branded skeleton screens during data loads
- **Toast/Dialog Feedback**: Confirmations for destructive actions

### Accessibility
- **Semantic HTML**: Proper heading hierarchy, ARIA labels
- **Keyboard Navigation**: Full keyboard support
- **Color Contrast**: WCAG AA compliant
- **Screen Reader Support**: Breadcrumbs, button labels, form descriptions

---

## 🔑 Key Differentiators

### Herbal Edition
- **AI Synthesizer** — Only edition with multi-ingredient AI analysis
- **Cultural Traditions** — Global beauty rituals embedded in ingredient data
- **Recipe Library** — Curated alkaline recipes with dual filtering

### Cosmetology Edition  
- **Formulation Engine** — INCI labeling, HLB calculations, batch scaling
- **Concern Database** — Safety-tiered ingredient lookup
- **Cross-Edition Integration** — Links to Herbal for shared ingredients

### Vitality Edition
- **Circadian Visualization** — Custom D3.js clock showing 24-hour rhythms
- **Compound Calculators** — PRAL, BHB, autophagy estimations
- **Evidence Framework** — Transparent, tier-based knowledge grading

---

## 🔮 Platform Potential

### Current MVP Features
✅ Static encyclopedia data  
✅ User authentication & collections  
✅ AI synthesis (Herbal, Cosmetology analysis possible)  
✅ Formulation builder  
✅ Circadian protocol generator  
✅ Subscription tiers  
✅ Cross-edition navigation  

### Planned/Extensible Features
⏳ Algolia search integration  
⏳ Mobile app (React Native)  
⏳ API for developers  
⏳ Community forums  
⏳ Expert consultation bookings  
⏳ Product recommendation engine  
⏳ Batch order management (for formulators)  
⏳ Digital cookbook/ritual sharing  
⏳ Wearable device integrations (for Vitality)  
⏳ Video tutorials per edition  

---

## 📝 Summary

FNP is a sophisticated **ingredient intelligence platform** with three deeply specialized editions serving distinct user needs:
- **Herbalists & wellness practitioners** (Herbal)
- **Cosmetic formulators & skin enthusiasts** (Cosmetology)
- **Biohackers & personalized medicine practitioners** (Vitality)

The architecture emphasizes **shared infrastructure** (Supabase, Auth, AI) while allowing **edition-specific customization** in UI, data models, and features. The use of Turborepo + pnpm enables efficient code sharing, while Next.js 14's App Router provides modern, performant page routing.

The platform's strength lies in its **integrated knowledge graph** — the same botanical ingredient surfaces across editions with role-specific contextual information, enabling cross-pollination of knowledge and seamless edition switching.

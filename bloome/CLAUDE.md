# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at localhost:3000
npm run build      # Production build
npm run generate   # Static site generation (SSG)
npm run preview    # Preview production build
```

No test runner is configured yet.

### Node version caveat

This project requires Node ≥20.19.0. Running on 20.18.3 works with a workaround — three darwin-arm64 native bindings are pinned in `dependencies` to satisfy Nuxt 4.4.x:
```
@oxc-parser/binding-darwin-arm64
@oxc-transform/binding-darwin-arm64
@oxc-minify/binding-darwin-arm64
```
Remove these when upgrading to Node ≥20.19.0.

### Tailwind setup

**Do not add `@nuxtjs/tailwindcss` to `modules`** — it causes a fatal PostCSS `import.meta` error with this Nuxt 4 + SPA config. Tailwind is wired via raw PostCSS in `nuxt.config.ts`:
```ts
postcss: { plugins: { tailwindcss: {}, autoprefixer: {} } }
```
`tailwind.config.js` must stay as CommonJS (`module.exports = {}`), not TypeScript.

## Architecture

### Overview

Nuxt 4 SPA (`ssr: false`, `compatibilityVersion: 4`). No server-side rendering yet — all pages run client-side. All source lives under `app/` (Nuxt 4 convention).

### State — Pinia stores (`app/stores/`)

| Store | Purpose |
|-------|---------|
| `products.ts` | Hardcoded `CAKES` array (8 products), `COLLECTIONS`, `PRESS`. **All product data is static here** — not from the DB. Replace with API calls before production. |
| `cart.ts` | Cart items with qty. Persists to `localStorage` under key `bloome:cart`. Auto-opens drawer on add (closes after 2.4s). |
| `auth.ts` | Auth state. Stub Google/email login (1s fake delay, demo user). Persists to `localStorage` under key `bloome:user`. Replace with real OAuth before production. |

### Routing — pages (`app/pages/`)

| Route | Notes |
|-------|-------|
| `/` | Home — hero, press strip, featured cakes, process section |
| `/shop` | Filter by collection + sort. Grid/list toggle. |
| `/shop/[id]` | Product detail. `id` matches `Cake.id` slug (e.g. `peony-dome`). |
| `/checkout` | 3-step form: Contact → Fulfillment → Payment. `layout: false` (no nav/footer). |
| `/confirmation` | Post-purchase. Order number from `?order=` query param. `layout: false`. |
| `/login` | Google OAuth button + email form. `layout: false`. Mode toggles login↔signup. |
| `/account` | Auth-guarded — redirects to `/login` if not logged in. |
| `/about`, `/journal`, `/contact` | Static editorial pages. |

### Layout (`app/layouts/default.vue`)

Wraps every page (except those with `layout: false`) with: `AppNav` → `<slot>` → `AppFooter` → `CartDrawer` (teleported to body).

### Components (`app/components/`)

- **`AppNav`** — Sticky glassmorphism header. Scroll-aware: transparent at top, blurred warm-white after 8px scroll.
- **`CartDrawer`** — Slide-in aside, teleported to `<body>`. Controlled by `cart.isOpen`.
- **`JellyDome`** — CSS-only 3D jelly cake visualization (no canvas/WebGL). Props: `cake` (Cake object), `size` (px), `showLabel`, `floating` (enables `.jelly-float` animation).
- **`ProductCard`** — NuxtLink card wrapping JellyDome with hover quick-add button.
- **`CheckoutField`** — Reusable form input/textarea with label and `v-model`.
- **`AppIcon`** — Icon component (check what icons are available before adding new ones).

### SEO (`app/composables/useSeo.ts`)

Every page calls `useSeo({ title, description, canonicalPath?, image?, robots?, ogType? })`. It sets all OG/Twitter meta and the canonical link. Title is auto-suffixed with ` — Bloomé`. Private/transactional pages use `robots: 'noindex, nofollow'`.

Global JSON-LD (Bakery schema) is in `app/app.vue`. Product JSON-LD is in `app/pages/shop/[id].vue`.

### Design tokens

All colours are CSS custom properties defined in `app/assets/css/main.css`. Never use raw hex for brand colours in components — use the vars:

| Variable | Use |
|----------|-----|
| `--bg` | Page background (off-white) |
| `--bg-warm` | Warm tint (footer, cards) |
| `--rose` | Brand accent / CTAs |
| `--sage` | Green accent |
| `--ink` | Primary text |
| `--ink-soft` | Secondary text |
| `--ink-mute` | Tertiary / labels |
| `--line` | Borders |
| `--line-soft` | Subtle dividers |

Fonts: `font-serif` (Cormorant Garamond), `font-sans` (DM Sans, default), `font-mono` (JetBrains Mono). There is also a `font-mono-design` utility class for the small-caps tracking label style used throughout the UI.

### Database (Prisma)

Schema at `prisma/schema.prisma` — PostgreSQL. Models: `User`, `Collection`, `Product`, `ProductImage`, `CartItem`, `Order`, `OrderItem`, `Review`. The DB schema is complete but **no API routes exist yet** — the frontend reads from the hardcoded store, not Prisma.

```bash
docker compose up -d          # Start local Postgres (bloome:bloome@localhost:5432/bloome)
npm run db:migrate            # Create and apply a new migration
npm run db:seed               # Seed all collections + products from prisma/seed.ts
npm run db:studio             # Open Prisma Studio in browser
```

Requires `DATABASE_URL` in `.env` (see `.env.example`). The seed script uses `upsert` so it's safe to re-run.

## What's stubbed / not real yet

- **Auth** — `loginWithGoogle()` and `loginWithEmail()` are fake 1-second delays. No real OAuth.
- **Products** — Loaded from the static `CAKES` array in `stores/products.ts`, not the DB.
- **Cart** — Client-side localStorage only. No server-side cart persistence.
- **Checkout** — Form submits but calls no API. No payment processing.
- **Contact form** — `handleSend()` sets `sent = true` with no actual email sent.
- **Newsletter** — Subscribe button does nothing.
- **`/account` orders** — Hardcoded sample order array.

See `PRODUCTION_TODO.md` for the full pre-launch checklist.

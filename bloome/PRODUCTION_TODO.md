# Bloomé — Production Readiness Checklist

> Last updated: April 2026
> Status: **Pre-production** — SPA scaffold complete, all items below must be resolved before launch.
> Items marked `[DECISION NEEDED]` require your input before implementation can begin.

---

## Legend
- `[ ]` Not started
- `[~]` In progress
- `[x]` Complete
- `⚠️` Security-critical
- `🔑` Requires API key / external credential
- `❓` Decision needed from you

---

## 0. Open Decisions (Block Everything Else)

Answer these first — they affect architecture across multiple sections.

| # | Question | Options | Your Answer |
|---|----------|---------|-------------|
| 1 | **Payment gateway** | Stripe, Square, Paddle | ❓ TBD |
| 2 | **Deployment platform** | Vercel, Railway, Render, Fly.io, AWS | ❓ TBD |
| 3 | **Database host** | Supabase, Neon, Railway Postgres, AWS RDS | ❓ TBD |
| 4 | **Auth approach** | `nuxt-auth-utils` (DIY), Clerk, Auth0 | ❓ TBD |
| 5 | **Transactional email** | Resend, SendGrid, Postmark | ❓ TBD |
| 6 | **Newsletter provider** | Mailchimp, Loops, Resend, internal DB | ❓ TBD |
| 7 | **Image storage** | Cloudinary, Supabase Storage, S3, Vercel Blob | ❓ TBD |
| 8 | **Admin panel** | Custom page in this app, Directus, Sanity | ❓ TBD |
| 9 | **Git hosting** | GitHub, GitLab | ❓ TBD |
| 10 | **Is delivery live at launch?** | Pickup-only or both | ❓ TBD |
| 11 | **Capacity enforcement** | System blocks at 12/day, or manual | ❓ TBD |
| 12 | **Gift cards at launch?** | Yes / Cut for now | ❓ TBD |
| 13 | **US sales tax** | Collect tax / Not applicable | ❓ TBD |
| 14 | **Mobile nav priority** | Launch / Post-launch | ❓ TBD |

---

## 1. Infrastructure & Hosting

### 1.1 Database
- [ ] `[DECISION NEEDED]` Provision managed PostgreSQL (Supabase / Neon / Railway / RDS)
- [ ] Create `.env` from `.env.example`, fill in `DATABASE_URL`
- [ ] Run `npx prisma migrate dev --name init` to apply schema
- [ ] Run `npx prisma db seed` to seed initial product catalog
- [ ] Set up automated daily database backups
- [ ] Enable connection pooling (PgBouncer / Supabase built-in)

### 1.2 Deployment Platform
- [ ] `[DECISION NEEDED]` Choose platform
- [ ] Connect Git repository to platform
- [ ] Set all required environment variables in platform dashboard
- [ ] Configure build command: `npm run build`
- [ ] Configure output directory: `.output/`
- [ ] Set up preview deployments for pull requests
- [ ] Set up production domain (`bloome.studio`)
- [ ] Configure `NUXT_PUBLIC_SITE_URL=https://bloome.studio` in production env
- [ ] Enable HTTPS / SSL certificate (most platforms do this automatically)

### 1.3 Domain
- [ ] Verify ownership of `bloome.studio`
- [ ] Point DNS to hosting platform
- [ ] Set up `www` redirect → apex domain
- [ ] Verify sitemap accessible at `https://bloome.studio/sitemap.xml`
- [ ] Verify robots.txt at `https://bloome.studio/robots.txt`
- [ ] Submit sitemap to Google Search Console

### 1.4 CDN & Performance
- [ ] Enable CDN for static assets (built-in on Vercel / Cloudflare)
- [ ] `[DECISION NEEDED]` Self-host Google Fonts or keep CDN (GDPR concern for EU visitors)
- [ ] Set cache headers for `public/` assets
- [ ] Run Lighthouse audit, target ≥ 90 Performance

---

## 2. Authentication

### 2.1 Google OAuth `🔑`
- [ ] Create project in [Google Cloud Console](https://console.cloud.google.com)
- [ ] Enable Google OAuth 2.0
- [ ] Add authorised redirect URI: `https://bloome.studio/auth/google/callback`
- [ ] Add authorised JavaScript origin: `https://bloome.studio`
- [ ] Copy `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to `.env`
- [ ] `[DECISION NEEDED]` Choose auth library:
  - **`nuxt-auth-utils`** — lightweight, DIY session management (recommended for simplicity)
  - **Clerk** — managed, includes UI components, magic links, MFA
  - **Auth0** — enterprise-grade, more setup
- [ ] Replace stub `loginWithGoogle()` in `stores/auth.ts` with real OAuth redirect
- [ ] Implement OAuth callback handler (`server/routes/auth/google.get.ts`)
- [ ] Store user in `User` table on first login (`provider: 'google'`, `providerId`)

### 2.2 Email / Password Auth ⚠️
- [ ] Install `bcrypt` or `argon2` for password hashing on server
- [ ] Create `POST /api/auth/register` — validate, hash password, insert `User`
- [ ] Create `POST /api/auth/login` — validate credentials, return session token
- [ ] Create `POST /api/auth/logout` — invalidate session
- [ ] Create `POST /api/auth/forgot-password` — send reset email
- [ ] Create `GET /api/auth/reset-password?token=` — validate token, update password
- [ ] Add email verification on signup (send verification link)
- [ ] Rate-limit login endpoint (max 5 attempts / 15 min per IP) ⚠️

### 2.3 Session Management ⚠️
- [ ] Use **HTTP-only secure cookies** for session tokens (not localStorage)
- [ ] Remove user data from `localStorage` in `stores/auth.ts`
- [ ] Implement token refresh logic
- [ ] Set session expiry (e.g., 30 days with sliding window)
- [ ] Implement middleware to protect `/account`, `/checkout` routes

---

## 3. Backend API Routes (Nuxt Server Routes)

> All routes go in `server/api/` — Nuxt auto-handles them.

### 3.1 Products
- [ ] `GET /api/products` — fetch all active products from DB
- [ ] `GET /api/products/:id` — fetch single product
- [ ] `GET /api/collections` — fetch collections
- [ ] Remove hardcoded `CAKES` array from `stores/products.ts`
- [ ] Replace with `useFetch('/api/products')` in shop pages
- [ ] Add `isActive` filter (don't expose discontinued products)

### 3.2 Pickup Slots
- [ ] `GET /api/pickup-slots` — return available dates/times (next 14 days, weekends only)
- [ ] Logic: exclude dates with `>= 12 confirmed orders` (if capacity enforcement enabled)
- [ ] Replace hardcoded dates in `shop/[id].vue` and `checkout.vue`

### 3.3 Orders
- [ ] `POST /api/orders` — create order, return order number
  - Validate all form fields (zod schema)
  - Verify items in cart still exist and are active
  - Verify pickup slot still available
  - Create `Order` + `OrderItem` records with status `PENDING`
  - Trigger payment (see Payment section)
  - Send confirmation email (see Email section)
  - Return `{ orderNumber, pickupDate, pickupWindow }`
- [ ] `GET /api/orders` — fetch orders for authenticated user
- [ ] `GET /api/orders/:id` — fetch single order (auth check: only owner)
- [ ] `PATCH /api/orders/:id/cancel` — cancel order (with business rules)
- [ ] Remove hardcoded sample orders from `pages/account.vue`

### 3.4 Cart (Optional — currently client-side only)
- [ ] Decide: keep cart client-side only, or sync to `CartItem` table in DB
  - Client-side (current): simpler, works without login, data lost on clear
  - DB-synced: persists across devices, required if you implement saved carts

### 3.5 Auth Endpoints
- [ ] `POST /api/auth/register`
- [ ] `POST /api/auth/login`
- [ ] `POST /api/auth/logout`
- [ ] `GET /api/auth/me` — return current user from session
- [ ] `POST /api/auth/forgot-password`
- [ ] `POST /api/auth/reset-password`

### 3.6 Contact & Newsletter
- [ ] `POST /api/contact` — validate form, send email to admin (`hello@bloome.studio`)
- [ ] `POST /api/newsletter/subscribe` — validate email, store or forward to email provider
- [ ] Add honeypot field + rate limiting to both endpoints ⚠️

### 3.7 Favorites (Wishlist)
- [ ] `POST /api/favorites` — add product to wishlist (requires auth)
- [ ] `DELETE /api/favorites/:productId` — remove from wishlist
- [ ] `GET /api/favorites` — fetch user's wishlist
- [ ] Wire up heart button in `shop/[id].vue`

---

## 4. Payment Gateway `🔑`

> `[DECISION NEEDED]` — Stripe recommended for custom storefronts. Square if you have in-person POS.

### 4.1 Stripe Setup (if chosen)
- [ ] Create Stripe account
- [ ] Copy `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` to `.env`
- [ ] Copy `STRIPE_WEBHOOK_SECRET` to `.env`
- [ ] Install `stripe` npm package on server, `@stripe/stripe-js` on client

### 4.2 Payment Flow
- [ ] Create `POST /api/payments/create-intent` — server creates PaymentIntent, returns `clientSecret`
- [ ] Replace raw card fields in `checkout.vue` with **Stripe Elements** (never handle raw card numbers) ⚠️
- [ ] On frontend: use `stripe.confirmPayment()` with the `clientSecret`
- [ ] On success: call `POST /api/orders` to create DB record
- [ ] Handle payment failure gracefully (show error, don't clear cart)

### 4.3 Webhooks ⚠️
- [ ] Create `POST /api/webhooks/stripe` endpoint
- [ ] Verify webhook signature with `STRIPE_WEBHOOK_SECRET` ⚠️
- [ ] Handle events:
  - `payment_intent.succeeded` → update `Order.status` to `CONFIRMED`
  - `payment_intent.payment_failed` → mark order `CANCELLED`, notify user
  - `charge.refunded` → update order accordingly
- [ ] Register webhook URL in Stripe Dashboard

### 4.4 Refunds
- [ ] Implement refund policy in code (when can orders be cancelled?)
- [ ] `POST /api/orders/:id/refund` → calls Stripe refund API

### 4.5 Tax `[DECISION NEEDED]`
- [ ] If applicable: use Stripe Tax (automatic tax calculation) or manual rates
- [ ] Add tax line to order summary in checkout and confirmation

---

## 5. Email Notifications `🔑`

> `[DECISION NEEDED]` — Resend recommended (simple, Nuxt-friendly, generous free tier).

### 5.1 Provider Setup
- [ ] Create account with chosen provider
- [ ] Verify sending domain (`@bloome.studio`)
- [ ] Copy API key to `.env` as `EMAIL_API_KEY`
- [ ] Set `EMAIL_FROM=orders@bloome.studio`

### 5.2 Transactional Emails
- [ ] **Order confirmation** — triggered on `payment_intent.succeeded`
  - Order number, items, subtotal, total
  - Pickup date, time window, address
  - Gift note (if applicable)
- [ ] **Order ready for pickup** — triggered manually or by admin status update
  - Friendly reminder of pickup window
  - Studio address + directions
- [ ] **48h reminder** — sent 48h before pickup window
- [ ] **Order cancelled** — triggered on cancellation
  - Refund timeline
- [ ] **Password reset** — see Auth section
- [ ] **Email verification** — on signup

### 5.3 Email Templates
- [ ] Create HTML email templates matching Bloomé brand (serif fonts, rose/sage palette)
- [ ] Test rendering in Gmail, Apple Mail, Outlook

### 5.4 Newsletter
- [ ] Wire up footer Subscribe button
- [ ] `[DECISION NEEDED]` Provider: Mailchimp / Loops / Resend Broadcasts / internal DB
- [ ] Add double opt-in confirmation email
- [ ] Add unsubscribe link to all marketing emails (legal requirement)

---

## 6. Product Management

### 6.1 Database Seeding
- [ ] Create `prisma/seed.ts` with all 8 current products
- [ ] Seed `Collection` records (Signature, Petite, Seasonal)
- [ ] Run `npx prisma db seed` on first deploy

### 6.2 Product Images
- [ ] `[DECISION NEEDED]` Choose image host (Cloudinary recommended for auto-resize/WebP)
- [ ] Photograph all 8 cakes professionally
- [ ] Upload images, fill `ProductImage` table
- [ ] Replace `JellyDome` CSS gradients with real `<img>` in product card and detail page
- [ ] Remove `showLabel` / "photo · {cake.id}" placeholder text from `JellyDome`
- [ ] Install `@nuxt/image` module for image optimisation

### 6.3 Admin Panel `[DECISION NEEDED]`
**Option A — Custom admin page**
- [ ] Create `/admin` layout with auth guard (admin role only)
- [ ] Product CRUD UI (create, edit, deactivate)
- [ ] Order management UI (view, update status, mark ready)
- [ ] Add `role` field to `User` model (`CUSTOMER` | `ADMIN`)

**Option B — Headless CMS (Directus / Sanity)**
- [ ] Set up CMS instance
- [ ] Connect product/order models
- [ ] Fetch content via CMS API

### 6.4 Inventory / Capacity
- [ ] `[DECISION NEEDED]` Enforce 12 cakes/day limit in code?
  - If yes: `GET /api/pickup-slots` returns only dates with `< 12 confirmed orders`
  - If no: manage manually
- [ ] Add `maxCapacity` config field to DB settings table
- [ ] Block checkout if selected slot is full

---

## 7. Security ⚠️

### 7.1 Environment Variables
- [ ] Never commit `.env` to git (already in `.gitignore`)
- [ ] Rotate all keys before launch
- [ ] Use platform secret manager for production (Vercel Env Vars / Railway Secrets)
- [ ] Audit all places where `process.env` is used — none should expose secrets client-side
- [ ] Secrets required before launch:
  - `DATABASE_URL`
  - `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`
  - `STRIPE_SECRET_KEY` + `STRIPE_PUBLISHABLE_KEY` + `STRIPE_WEBHOOK_SECRET`
  - `EMAIL_API_KEY`
  - `NUXT_SESSION_SECRET` (for nuxt-auth-utils session encryption)
  - `NUXT_PUBLIC_SITE_URL`

### 7.2 HTTP Security Headers
- [ ] Add `nuxt-security` module or configure manually:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Content-Security-Policy` (whitelist scripts, fonts, images)

### 7.3 Input Validation ⚠️
- [ ] Install `zod` for schema validation
- [ ] Validate all API route inputs server-side (never trust client)
- [ ] Add email format validation on login/register forms
- [ ] Add phone format validation in checkout
- [ ] Add address validation if delivery is live

### 7.4 Rate Limiting ⚠️
- [ ] Rate limit `/api/auth/login` — max 5 attempts / 15 min / IP
- [ ] Rate limit `/api/auth/register` — max 3 / hour / IP
- [ ] Rate limit `/api/contact` — max 3 / hour / IP
- [ ] Rate limit `/api/newsletter/subscribe` — max 2 / hour / IP

### 7.5 Payment Security ⚠️
- [ ] **Never** handle raw card numbers in your app — use Stripe Elements / tokenisation only
- [ ] Validate Stripe webhook signatures on every webhook request
- [ ] Store only `paymentIntentId` in DB, never card details

### 7.6 Authentication Security ⚠️
- [ ] Move auth tokens from `localStorage` → HTTP-only secure cookies
- [ ] Implement CSRF protection on state-changing endpoints
- [ ] Hash passwords with `bcrypt` (cost factor ≥ 12) or `argon2id`
- [ ] Implement account lockout after N failed logins

### 7.7 Dependency Audit
- [ ] Run `npm audit` before launch
- [ ] Enable GitHub Dependabot or Snyk for ongoing monitoring
- [ ] Remove `console.log` statements from production builds

---

## 8. CI/CD Pipeline `[DECISION NEEDED: GitHub vs GitLab]`

### 8.1 Repository Setup
- [ ] Initialise git repo: `git init` in `/bloome`
- [ ] Push to GitHub / GitLab
- [ ] Set up branch protection on `main` (require PR review + CI pass)
- [ ] Set up `develop` branch for staging

### 8.2 GitHub Actions Pipeline (if GitHub)

Create `.github/workflows/ci.yml`:

```yaml
# Triggers on: push to any branch, PRs to main
jobs:
  lint:       # ESLint + TypeScript check
  test:       # Unit tests (when added)
  security:   # npm audit, CodeQL scan
  build:      # nuxt build (validates compilation)
  deploy:     # only on main → production
```

- [ ] **Lint job**: ESLint (`@nuxt/eslint`), TypeScript `tsc --noEmit`
- [ ] **Security scan**: `npm audit --audit-level=high`
- [ ] **CodeQL analysis**: GitHub Advanced Security (free for public repos, paid for private)
- [ ] **Dependency scan**: Dependabot alerts enabled
- [ ] **Secret scan**: GitHub Secret Scanning (blocks accidental key commits)
- [ ] **Build job**: `npm ci && npm run build` — fails on compile errors
- [ ] **Preview deploy**: auto-deploy PRs to preview URL (Vercel / Railway handle this)
- [ ] **Production deploy**: auto-deploy `main` branch after CI passes

### 8.3 Code Quality Gates
- [ ] Install `@nuxt/eslint` + configure for Vue 3 / TypeScript
- [ ] Install `prettier` + format check in CI
- [ ] Configure TypeScript strict mode in `tsconfig.json`
- [ ] Add pre-commit hook with `husky` + `lint-staged`

### 8.4 Database Migrations in CI
- [ ] Run `npx prisma migrate deploy` (not `dev`) in production deploy step
- [ ] Never run `migrate dev` in production
- [ ] Test migrations against staging DB before production

---

## 9. Hardcoded Values to Replace

All of these must be replaced before launch.

### 9.1 Remove from Code (Move to Database)
| Location | Hardcoded Value | Fix |
|----------|----------------|-----|
| `stores/products.ts` L21-110 | All 8 product records | Fetch from `GET /api/products` |
| `stores/products.ts` L112-117 | Collections | Fetch from `GET /api/collections` |
| `stores/products.ts` L119-123 | Press quotes | DB table or fetch from API |
| `pages/about.vue` L66-69 | Team members | DB `TeamMember` table |
| `pages/journal/index.vue` L8-15 | Blog posts | DB `BlogPost` table |
| `pages/account.vue` L23-26 | Fake order history | Fetch from `GET /api/orders` |
| `pages/shop/[id].vue` L133-137 | Pickup dates | Fetch from `GET /api/pickup-slots` |
| `pages/checkout.vue` L113-124 | Pickup dates | Same as above |
| `pages/confirmation.vue` L42-43 | Pickup date/time | From order record returned by API |

### 9.2 Move to Environment / Config
| Location | Hardcoded Value | Fix |
|----------|----------------|-----|
| `app.vue` L12 | `https://bloome.studio` | `useRuntimeConfig().public.siteUrl` |
| `app.vue` L25 | `@bloome_studio` Instagram | Runtime config or DB settings |
| `components/CartDrawer.vue` L137 | Delivery fee `$12` | DB settings table |
| `pages/checkout.vue` L18 | Delivery fee `$18` | Same (unify — currently inconsistent!) |
| `components/AppFooter.vue` L82 | `© 2026` | `new Date().getFullYear()` |

### 9.3 Remove Placeholder UI
| Location | Placeholder | Fix |
|----------|------------|-----|
| `pages/index.vue` L159-171 | Process photo gradient | Real photo via `<NuxtImg>` |
| `pages/about.vue` L29-40 | Studio photo gradient | Real photo |
| `pages/about.vue` L71-74 | Team photo gradients | Real headshots |
| `pages/shop/[id].vue` L82-91 | Thumbnail circles | Real product photos |
| `components/JellyDome.vue` L81 | "photo · {cake.id}" label | Remove in production |

---

## 10. Frontend Fixes

### 10.1 Broken / Stub UI
- [ ] Fix delivery fee inconsistency: CartDrawer shows `$12`, Checkout uses `$18` — pick one
- [ ] Footer "Subscribe" button: wire up newsletter API call + loading state
- [ ] Heart (wishlist) button in product page: implement or hide until auth + wishlist API ready
- [ ] "Edit profile" button in account page: implement profile edit form or hide
- [ ] Footer links: "Press" → `/about#press` anchor doesn't exist — add press section or fix link
- [ ] "Stockists" → placeholder page or remove link
- [ ] "Gift cards" → implement or remove until ready
- [ ] Checkout confirmation page: show real order data from API response, not hardcoded dates

### 10.2 Form Validation (Missing)
- [ ] **Login/Signup**: email format, password min length (8 chars), required fields
- [ ] **Checkout Step 1**: required name, valid email, phone format
- [ ] **Checkout Step 2 (delivery)**: required address, city, zip format
- [ ] **Contact**: required name, valid email, message min length
- [ ] **Newsletter**: valid email format before submit
- [ ] Show inline error messages (not just browser native validation)

### 10.3 Error States (Missing)
- [ ] Cart: show error if product becomes unavailable
- [ ] Checkout: show payment error, don't lose form data
- [ ] Login: show "Invalid credentials" or "Account not found" errors
- [ ] API failures: global error toast / notification component

### 10.4 Mobile Navigation
- [ ] `[DECISION NEEDED]` Priority: launch or post-launch?
- [ ] Add hamburger menu button (visible on `md:` breakpoint and below)
- [ ] Create slide-in mobile nav drawer
- [ ] Ensure cart drawer doesn't overflow on mobile

### 10.5 Accessibility Remaining
- [ ] Add `skip to content` link at top of page
- [ ] Ensure all interactive elements have `:focus-visible` styles
- [ ] Test with keyboard navigation (tab order on checkout steps)
- [ ] Test with VoiceOver / NVDA screen reader

---

## 11. Legal & Compliance

### 11.1 Required Pages
- [ ] **Privacy Policy** (`/privacy`) — required by GDPR, CCPA, and Google OAuth
  - What data you collect, how it's used, third parties
  - Must mention: Google OAuth, Stripe, analytics provider
- [ ] **Terms of Service** (`/terms`) — order terms, cancellation policy, refund policy
- [ ] **Cookie Policy** / Cookie consent banner (if using Google Analytics or any tracking cookies)
- [ ] **Allergen disclaimer** — legally required for food businesses (UK/EU law, FDA guidance in US)
  - Currently shows "Contains tree nuts" hardcoded — make this accurate and comprehensive

### 11.2 Payment Compliance
- [ ] PCI DSS compliance — achieved by using Stripe Elements (never handle raw card data) ⚠️
- [ ] Display accepted payment methods clearly at checkout
- [ ] Show order total (including tax/fees) before final "Place order" button

### 11.3 Food Business
- [ ] Food handler certification / local health department requirements (Brooklyn)
- [ ] Allergen labelling compliance (if shipping across state lines, FDA rules apply)
- [ ] Pickup confirmation process (customer ID check policy?)

### 11.4 Email Marketing
- [ ] CAN-SPAM compliance: physical address in all marketing emails, unsubscribe link
- [ ] GDPR: if any EU visitors — cookie consent, data subject rights, DPA with email provider
- [ ] Double opt-in for newsletter

---

## 12. Analytics & Monitoring

### 12.1 Error Monitoring `🔑`
- [ ] `[DECISION NEEDED]` Sentry vs Bugsnag vs Axiom
- [ ] Install chosen provider (`@sentry/nuxt` for Sentry)
- [ ] Add `SENTRY_DSN` to environment
- [ ] Configure source maps upload in build
- [ ] Set up alerts for error rate spikes

### 12.2 Analytics `🔑`
- [ ] `[DECISION NEEDED]` Google Analytics 4 vs Plausible vs Posthog
  - **GA4**: free, powerful, GDPR requires cookie consent
  - **Plausible**: privacy-friendly, no cookies, EU-hosted, ~$9/mo
  - **Posthog**: open-source, product analytics + session replay, self-hostable
- [ ] Install chosen provider
- [ ] Track key events: `add_to_cart`, `begin_checkout`, `purchase`, `view_item`
- [ ] Set up conversion funnel (shop → product → cart → checkout → confirmation)

### 12.3 Uptime Monitoring
- [ ] `[DECISION NEEDED]` BetterUptime, Pagerduty, UptimeRobot (free)
- [ ] Monitor homepage + `/api/products` endpoint
- [ ] Set up email/Slack alert on downtime

### 12.4 Performance Monitoring
- [ ] Submit to Google Search Console
- [ ] Run Core Web Vitals audit (Lighthouse CI in GitHub Actions)
- [ ] Target: LCP < 2.5s, CLS < 0.1, FID < 100ms

---

## 13. Content & Assets

### 13.1 Photography (Blocking launch)
- [ ] Professional photos of all 8 jelly cakes (top-down, on dark ceramic plate)
- [ ] 4 angles per product (for product page thumbnail strip)
- [ ] Process/studio photos (hands piping, jelly setting, finished cakes)
- [ ] Team headshots (3 people)
- [ ] Hero/OG image (1200×630px) for social sharing
- [ ] Favicon (already exists, verify quality)

### 13.2 Copy
- [ ] Write real "About" story text (current text is placeholder-quality)
- [ ] Write real journal articles (current 6 posts are stubs with excerpts only)
- [ ] Write privacy policy and terms of service
- [ ] Review and finalise allergen information for each product
- [ ] Confirm studio address, hours, pickup instructions

### 13.3 SEO Content
- [ ] Write unique meta descriptions for each product (SEO + social sharing)
- [ ] Create `og-default.jpg` (1200×630) — currently referenced but file doesn't exist
- [ ] Create product-specific OG images (one per cake)
- [ ] Add `alt` text to all real product images when added

---

## 14. Pre-Launch Checklist

Run through this list the week before going live.

### Code
- [ ] `npm run build` succeeds with zero errors
- [ ] `npm audit` returns no high/critical vulnerabilities
- [ ] TypeScript `tsc --noEmit` passes
- [ ] ESLint passes with zero errors
- [ ] All `console.log` statements removed from production code
- [ ] All TODO/FIXME comments addressed or tracked in issues
- [ ] `"Payment is a mock"` notice removed from checkout
- [ ] All hardcoded dates replaced with dynamic values

### Infrastructure
- [ ] All environment variables set in production
- [ ] Database migrated and seeded
- [ ] Backups enabled and tested (can you restore?)
- [ ] All API endpoints tested manually in production
- [ ] Stripe webhooks registered and verified

### Security
- [ ] HTTPS working, HTTP redirects to HTTPS
- [ ] Security headers present (test at [securityheaders.com](https://securityheaders.com))
- [ ] No sensitive data in client-side JS bundle
- [ ] Auth flow tested end-to-end (signup, login, logout, Google OAuth)
- [ ] Payment flow tested with Stripe test card `4242 4242 4242 4242`

### Content & Legal
- [ ] Privacy Policy live
- [ ] Terms of Service live
- [ ] Cookie consent working (if using cookies)
- [ ] All 8 product photos uploaded
- [ ] All placeholder text replaced
- [ ] Allergen info verified with food safety advisor

### Testing
- [ ] Full order flow tested end-to-end (browse → cart → checkout → confirmation → email received)
- [ ] Mobile tested on real device (iPhone + Android)
- [ ] Tested in Chrome, Safari, Firefox
- [ ] Tested with slow network (Chrome DevTools 3G throttle)
- [ ] Screen reader test (VoiceOver on macOS)

### Go-live
- [ ] DNS propagation verified
- [ ] Google Search Console property verified
- [ ] Sitemap submitted to Google
- [ ] Analytics firing correctly (check real-time view)
- [ ] Error monitoring active (trigger a test error)
- [ ] Uptime monitor configured
- [ ] Team briefed on order fulfilment process

---

## Appendix: Environment Variables Reference

```bash
# .env.example (copy to .env, never commit .env)

# App
NUXT_PUBLIC_SITE_URL=https://bloome.studio
NUXT_SESSION_SECRET=                    # 32+ random chars for session encryption

# Database
DATABASE_URL=postgresql://USER:PASS@HOST:5432/bloome

# Google OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Payment (Stripe)
STRIPE_SECRET_KEY=                      # sk_live_... (use sk_test_... in dev)
STRIPE_PUBLISHABLE_KEY=                 # pk_live_... (use pk_test_... in dev)
STRIPE_WEBHOOK_SECRET=                  # whsec_...

# Email
EMAIL_API_KEY=                          # Resend / SendGrid key
EMAIL_FROM=orders@bloome.studio

# Analytics (optional)
# SENTRY_DSN=
# GA_MEASUREMENT_ID=
# POSTHOG_KEY=
```

---

## Appendix: Prisma Schema Gaps

The current schema needs these additions before production:

```prisma
// Add to schema.prisma

model TeamMember {
  id       String @id @default(cuid())
  name     String
  role     String
  bio      String @db.Text
  imageUrl String?
  sortOrder Int   @default(0)
}

model BlogPost {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  excerpt     String   @db.Text
  body        String   @db.Text
  tag         String
  readTimeMin Int
  publishedAt DateTime
  isPublished Boolean  @default(false)
}

model PressQuote {
  id        String @id @default(cuid())
  source    String
  quote     String
  sortOrder Int    @default(0)
}

model SiteSettings {
  id          String @id @default(cuid())
  key         String @unique  // e.g. "delivery_fee", "max_daily_capacity", "pickup_hours"
  value       String
  updatedAt   DateTime @updatedAt
}
```

Also update `User` model:
```prisma
// Add to User model
role      UserRole @default(CUSTOMER)

enum UserRole {
  CUSTOMER
  ADMIN
}
```

---

*This document should be treated as a living checklist. Update status as items are completed. Link to GitHub Issues for each section.*

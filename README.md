# RoastMyPage 🔥

> "Find what's killing your conversions in 60 seconds."

AI-powered CRO audit tool. Users submit a URL, get a 10-dimension diagnostic report with quick wins.

---

## Tech Stack (Current)

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 App Router (React 18, TypeScript 5.8) |
| **Styling** | Tailwind CSS v4, glassmorphism design system |
| **Database** | Supabase (PostgreSQL) — `service_role` for writes, public `SELECT` on reports |
| **AI Provider** | OpenRouter (free tier, model `openrouter/free` — routes across 25+ free models) |
| **Payments** | **Manual UPI QR (GPay/PhonePe) — active for India**<br>Razorpay (coming soon) & Stripe (coming soon, fallback) |
| **Email** | Resend (fire-and-forget, optional) |
| **Rate Limiting** | Upstash Redis + Supabase backup |
| **PDF** | `@react-pdf/renderer` (client-side) |
| **Icons** | `lucide-react` |
| **Animation** | `motion` (Framer Motion) |
| **QR Code** | `qrcode` (client-side, no external API) |
| **Deployment** | Vercel |

---

## Design System

### Color Palette

#### Base (Dark Theme)
| Role | Hex | Tailwind | Usage |
|------|-----|----------|-------|
| **Background** | `#0A0A0A` | `bg-zinc-950` | Page background |
| **Surface** | `#111111` / `rgba(17,17,17,0.8)` | `bg-zinc-900/80` | Cards, panels |
| **Glass** | `rgba(255,255,255,0.05)` | `bg-white/5` | Glassmorphism cards |
| **Border** | `rgba(255,255,255,0.1)` | `border-white/10` | Subtle borders |
| **Border Strong** | `rgba(255,255,255,0.2)` | `border-white/20` | Focus states, active tabs |

#### Accent (Ember/Amber)
| Role | Hex | Tailwind | Usage |
|------|-----|----------|-------|
| **Primary** | `#F59E0B` | `amber-500` | CTAs, active states, score rings |
| **Primary Hover** | `#D97706` | `amber-600` | Button hover |
| **Primary Light** | `#FBBF24` | `amber-400` | Highlights, gradients |
| **Primary Muted** | `rgba(245,158,11,0.15)` | `amber-500/15` | Glows, badges |

#### Semantic Colors
| Role | Hex | Tailwind | Usage |
|------|-----|----------|-------|
| **Success** | `#10B981` | `emerald-500` | Good scores (≥7), success toasts |
| **Warning** | `#F59E0B` | `amber-500` | Mid scores (5–6), warnings |
| **Error** | `#EF4444` | `red-500` | Low scores (<5), errors, destructive |
| **Info** | `#6366F1` | `indigo-500` | Neutral info, links |

#### Score Color Coding (Automatic)
- **< 5** → `red-500` (red)
- **5 – 6** → `amber-500` (amber)
- **≥ 7** → `emerald-500` (green)

---

### Typography

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| **Display / Headlines** | **Bebas Neue** | 400 | Hero titles, section headers, large numbers |
| **Body / UI** | **Inter** | 300, 400, 500, 600, 700 | All body text, buttons, inputs, labels |

**Loaded via** `next/font/google` in `app/layout.tsx`:
```tsx
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bebas = Bebas_Neue({ subsets: ['latin'], variable: '--font-bebas', weight: '400' });
```

#### Type Scale
| Element | Mobile | Desktop | Class |
|---------|--------|---------|-------|
| Hero Title | `text-4xl` | `text-7xl` | `font-bebas tracking-tighter` |
| Section Header | `text-xl` | `text-2xl` | `font-bebas uppercase tracking-tighter` |
| Card Title | `text-lg` | `text-xl` | `font-bold` |
| Body | `text-sm` | `text-base` | `font-normal` |
| Label / Meta | `text-[10px]` | `text-xs` | `uppercase tracking-widest font-bold` |
| Micro | `text-[9px]` | `text-[10px]` | `uppercase tracking-widest` |

---

### Spacing System

**Base unit: 4px** (Tailwind default)

| Scale | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Micro gaps, icon-text |
| `space-2` | 8px | Small gaps, input padding |
| `space-3` | 12px | Medium gaps |
| `space-4` | 16px | Standard card padding, section gaps |
| `space-5` | 20px | Large gaps |
| `space-6` | 24px | Section vertical rhythm |
| `space-8` | 32px | Large section gaps |
| `space-12` | 48px | Hero vertical padding |
| `space-16` | 64px | Page-level vertical rhythm |

**Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

---

### Glassmorphism System

```css
/* Base glass card */
.glass {
  @apply bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl;
}

/* Intense glow variant (used on primary CTAs, hero cards) */
.glass-glow-intense {
  @apply glass relative overflow-hidden;
  box-shadow: 
    0 0 0 1px rgba(245,158,11,0.15),
    0 8px 32px rgba(0,0,0,0.4),
    inset 0 1px 0 rgba(255,255,255,0.05);
}

/* Subtle variant (dashboard, secondary cards) */
.glass-subtle {
  @apply bg-white/3 backdrop-blur-md border border-white/5 rounded-xl;
}
```

**Key properties:**
- `backdrop-blur-xl` (24px) — heavy frost
- `bg-white/5` — barely visible white
- `border-white/10` — hairline border
- Animated gradient orbs behind for depth

---

### Component Library

#### Buttons (`components/ui/Button.tsx`)
| Variant | Classes | Usage |
|---------|---------|-------|
| **Primary** | `bg-white text-black hover:bg-zinc-200 font-bold` | Main CTAs |
| **Primary Ember** | `bg-amber-500 text-black hover:bg-amber-400 font-bold` | Payment CTAs |
| **Secondary** | `bg-white/10 text-white hover:bg-white/20 border border-white/10` | Ghost actions |
| **Destructive** | `bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/20` | Delete, revoke |
| **Disabled** | `bg-white/5 text-zinc-500 cursor-not-allowed` | Waiting states |

**Sizes:** `sm` (h-9 px-3), `md` (h-10 px-4), `lg` (h-12 px-6), `xl` (h-14 px-8)

#### Inputs (`components/ui/Input.tsx`)
```tsx
// Base
@apply w-full bg-white/5 border border-white/10 rounded-xl 
       px-4 py-3 text-sm text-white placeholder:text-zinc-600
       focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20
       transition-colors duration-200;
```

#### Cards
| Type | Classes | Usage |
|------|---------|-------|
| **Default** | `.glass` | Report dimensions, dashboard widgets |
| **Glow** | `.glass-glow-intense` | Hero input panel, payment card |
| **Subtle** | `.glass-subtle` | Dashboard tables, secondary info |

#### Score Ring (`components/roast/ScoreRing.tsx`)
- Animated SVG circular progress (0–100%)
- Color: dynamic based on score (red/amber/green)
- Size: `w-32 h-32` (mobile) → `w-40 h-40` (desktop)
- Stroke width: 8px, rounded caps

#### Toast (`components/ui/Toast.tsx`)
| Variant | Classes | Duration |
|---------|---------|----------|
| **Default** | `max-w-sm bg-surface border border-border p-4` | 3s |
| **Banner** | `max-w-md bg-red-500/10 border-red-500/30 p-6` | 15s |

---

### Motion / Animation

**Library:** `motion` (Framer Motion v11)

| Pattern | Implementation | Usage |
|---------|----------------|-------|
| **Fade + Slide Up** | `initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}}` | Page sections, cards |
| **Stagger Children** | `transition={{staggerChildren:0.1}}` | Lists, dimension cards |
| **Hover Scale** | `whileHover={{scale:1.02}} whileTap={{scale:0.98}}` | Buttons, cards |
| **Pulse Glow** | `animate={{scale:[1,1.2,1], opacity:[0.3,0.5,0.3]}} transition={{duration:4, repeat:Infinity}}` | Background orbs |
| **Slide In/Out (Toast)** | `animate-in slide-in-from-right-8 fade-in slide-out-to-right-8 fade-out duration-300` | Notifications |
| **Score Ring** | `animate={{pathLength: [0, score/10]}} transition={{duration:1.5, ease:[0.4,0,0.2,1]}}` | Report score |

**Reduced motion:** Respects `prefers-reduced-motion` via Tailwind `motion-reduce:` prefix.

---

### Responsive Breakpoints

| Breakpoint | Tailwind | Min Width | Usage |
|------------|----------|-----------|-------|
| **Mobile** | (default) | 0px | Single column, stacked |
| **sm** | `sm:` | 640px | Small tablets, side-by-side buttons |
| **md** | `md:` | 768px | Tablets, 2-col grids |
| **lg** | `lg:` | 1024px | Desktop, 3-col grids, full nav |
| **xl** | `xl:` | 1280px | Large desktop, max container |
| **2xl** | `2xl:` | 1536px | Ultra-wide, generous whitespace |

**Mobile-first** — all base classes target mobile, progressive enhancement up.

---

### Icon System

- **Library:** `lucide-react` (tree-shaken, ~100 icons used)
- **Standard size:** `w-4 h-4` (16px) inline, `w-5 h-5` (20px) standalone
- **Micro labels:** `w-3 h-3` (12px)
- **Hero/Display:** `w-8 h-8` to `w-12 h-12`

---

### Accessibility

| Feature | Implementation |
|---------|----------------|
| **Color contrast** | All text ≥ 4.5:1 on dark backgrounds |
| **Focus visible** | `focus-visible:border-amber-500/50 focus-visible:ring-1 focus-visible:ring-amber-500/20` |
| **ARIA labels** | All icon-only buttons have `aria-label` |
| **Semantic HTML** | `<main>`, `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>` |
| **Reduced motion** | `motion-reduce:animate-none motion-reduce:transition-none` |
| **Keyboard nav** | All interactive elements reachable, logical tab order |

---

### Dark Theme Only

**No light mode.** Entire app is dark (`#0A0A0A` base).  
If light mode needed later: add `class="dark"` to `<html>` and create light variants in Tailwind config.

---

### Design Tokens (CSS Variables)

```css
:root {
  --font-inter: 'Inter', sans-serif;
  --font-bebas: 'Bebas Neue', cursive;
  --color-bg: #0A0A0A;
  --color-surface: #111111;
  --color-glass: rgba(255,255,255,0.05);
  --color-border: rgba(255,255,255,0.1);
  --color-accent: #F59E0B;
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
}
```

---

## Business Model

| Tier | Cost | Reports | Expiry |
|------|------|---------|--------|
| **Free** | ₹0 / $0 | 1 ever per IP | Never |
| **Paid** | ₹199 (India) / $5 (outside) | 3 per payment | Never |

- India (detected via timezone) → ₹199 via UPI QR
- Outside India → $5 (card/netbanking **coming soon**, can toggle to pay in INR)
- No subscription, no recurring — one-time, lifetime reports

---

## Project Structure

```
app/
  layout.tsx              # Root layout (Inter + Bebas Neue, Razorpay script)
  page.tsx                # Landing (Hero, HowItWorks, SocialProof, FAQ)
  not-found.tsx           # Custom 404
  roast/page.tsx          # Roast input → free audit → payment gate → paid audit
  report/[id]/page.tsx    # Report viewer (SSR, Supabase lookup)
  sample/page.tsx         # Sample report demo
  privacy/page.tsx        # Privacy policy
  terms/page.tsx          # Terms of service
  api/
    health/route.ts           # GET health check
    roast/route.ts            # POST core AI roast (free/paid, rate limits, email)
    fetch-url/route.ts        # POST URL content extraction (Cheerio, SSRF-safe)
    create-order/route.ts     # POST Razorpay order OR UPI token (manual confirm)
    verify-payment/route.ts   # POST Razorpay payment verification
    webhooks/stripe/route.ts  # POST Stripe webhook (future)
    report/[id]/route.ts      # GET fetch report by ID
    og/route.tsx              # Edge: dynamic SVG OG images for sharing
    dashboard/
      stats/route.ts          # Dashboard: overview stats
      users/route.ts          # Dashboard: user list (IPs masked)
      roasts/route.ts         # Dashboard: roast history
      revenue/route.ts        # Dashboard: revenue
      activity/route.ts       # Dashboard: recent activity
      ai-health/route.ts      # Dashboard: AI provider health
      insights/route.ts       # Dashboard: conversion insights

components/
  ui/                       # Button, Input, Toast, LoadingDots, Modal
  layout/                   # Header, Footer
  landing/                  # Hero, HowItWorks, SamplePreview, SocialProof, FAQ
  roast/                    # InputPanel, PaymentButton, ScanningScreen, ReportView,
                            # ScoreRing, ScoreCard, QuickWins, ReportActions, RoastReportPDF
  dashboard/                # Dashboard layout, cards, tables

lib/
  provider.ts               # AI provider orchestrator (OpenRouter only, fallback chain)
  claude.ts                 # System prompt (~530 lines) + validation
  openrouter.ts             # OpenRouter client
  url-fetcher.ts            # Cheerio URL extraction (SSRF-safe, IPv4/IPv6)
  supabase.ts               # Supabase clients (anon + service_role)
  stripe.ts                 # Stripe server client
  razorpay.ts               # Razorpay server client
  redis.ts                  # Upstash Redis client (safeRedisIncr, fail-closed)
  resend.ts                 # Resend email client
  pdf-generator.ts          # Client-side PDF generation
  utils.ts                  # cn(), generateHash()
  currency.ts               # getCurrency() (timezone), formatPriceLabel()
  upi.ts                    # buildUpiUrl(), getQrCodeUrl() (client-side QR)
  email.ts                  # sendReportEmail() + DB logging
  server-utils.ts           # getClientIp(), maskIp()

types/
  roast.ts                  # RoastReport, DimensionScore, QuickWin, Impact

supabase/
  schema.sql                # Full SQL schema (payments, reports, email_deliveries, rate_limits)

public/
  robots.txt                # Disallows /dashboard, /report/[id]
```

---

## Database Schema (Supabase / PostgreSQL)

### `public.payments`
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | PK |
| `razorpay_order_id` | text | Nullable (Razorpay) |
| `razorpay_payment_id` | text | Nullable |
| `stripe_session_id` | text | Nullable (Stripe) |
| `amount_inr` | integer | Paise (19900 = ₹199) |
| `amount_usd` | integer | Cents (500 = $5) |
| `currency` | text | `INR` or `USD` |
| `status` | text | `pending` \| `paid` \| `failed` |
| `analysis_token` | uuid | Unique, 7-day expiry (paid only) |
| `token_expires_at` | timestamptz | — |
| `ip_address` | text | Hashed in dashboard |
| `created_at` | timestamptz | — |

### `public.reports`
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | PK |
| `payment_id` | uuid | FK → payments (nullable for samples) |
| `page_url` | text | Nullable |
| `page_text_hash` | text | SHA-256 of input text |
| `overall_score` | numeric(3,1) | 0–10 |
| `overall_summary` | text | — |
| `biggest_killer` | text | — |
| `quick_wins` | jsonb | Array of {rank, fix, impact} |
| `dimensions` | jsonb | Array of 10 dimension objects |
| `raw_response` | jsonb | Full AI response |
| `created_at` | timestamptz | — |
| `is_sample` | boolean | Default false |

### `public.email_deliveries`
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | PK |
| `report_id` | uuid | FK → reports |
| `email` | text | — |
| `status` | text | `sent` \| `failed` |
| `resend_id` | text | Nullable |
| `sent_at` | timestamptz | — |
| `created_at` | timestamptz | — |

### `public.rate_limits`
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid | PK |
| `ip_address` | text | — |
| `roast_count` | integer | — |
| `window_start` | timestamptz | — |
| `last_roast_at` | timestamptz | — |

**RLS:** Only `reports` has public `SELECT` policy. All other tables `service_role` only.

---

## Core Flows

### 1. Free Audit (1 per IP ever)
```
User → /roast → enter URL/text → POST /api/roast {is_free: true}
  → Redis: check rl:ever:{ip} (10yr TTL) + Supabase rate_limits backup
  → If used: return FREE_LIMIT → show payment UI
  → If fresh: fetch URL (Cheerio) → OpenRouter AI → validate JSON
  → Save report (payment_id=null) → return report_id → redirect /report/:id
```

### 2. Paid Audit (3 per payment, no expiry)
```
User → clicks "I've paid — Verify" (UPI) OR Razorpay checkout
  → POST /api/create-order {amount, currency, is_upi: true}
  → UPI: generates analysis_token immediately (manual trust)
  → Razorpay: creates order → user pays → webhook verifies → token issued
  → User gets token → POST /api/roast {is_free: false, analysis_token}
  → Check token valid + reports_used < 3 → run AI → save report (payment_id)
  → Decrement remaining reports
```

### 3. URL Extraction (SSRF-Safe)
```
POST /api/fetch-url {url}
  → Rate limit: 30 req/min per IP (Redis)
  → Validate URL (http/https, no localhost/private IPs)
  → Fetch with timeout, strip scripts/styles/nav/footer
  → Extract title, meta description, body text
  → Return {title, metaDescription, text, success}
```

### 4. AI Roast Generation (10 Dimensions)
```
OpenRouter model: openrouter/free (random free model per request)
System prompt: lib/claude.ts (~530 lines)
  - 6-step thinking process
  - 6 anti-hallucination rules
  - 10 dimensions with weights (total 11.0)

Dimensions (weight):
1. Headline Clarity (1.5)      6. Objections Handled (1.0)
2. Value Proposition (1.5)     7. Readability (1.0)
3. CTA Strength (1.3)          8. Urgency/FOMO (0.8)
4. Trust Signals (1.2)         9. Next-Step Friction (0.8)
5. Social Proof (1.2)          10. Mobile & Speed (0.7)

Output: JSON with scores (1-10), rewrites aligned to scores, 3 quick wins,
weighted average overall_score, biggest_killer = min(score × weight)
```

### 5. Rate Limiting
| Limit | Key | TTL | Action |
|-------|-----|-----|--------|
| Free: 1 ever per IP | `rl:ever:{ip}` | 10 years | Block with `FREE_LIMIT` |
| Hourly: 10/hr per IP | `rl:hour:{ip}:{YYYY-MM-DDTHH}` | 2 hours | Block with `HOURLY_LIMIT` |
| Global daily (removed) | — | — | Was 200/day, now OpenRouter handles |
| Dashboard: 100/min per IP | `rl:dash:{ip}:{min}` | 60 sec | Block dashboard APIs |

**Fail-closed:** Redis error → `safeRedisIncr` returns `999` → limits trigger conservatively.
**Supabase backup:** Free usage also logged to `rate_limits` table (survives Redis reset).

### 6. Email (Optional, Fire-and-Forget)
```
User provides email in InputPanel
  → After report saved: sendReportEmail() via Resend
  → Log to email_deliveries (success/failed)
  → Never blocks response
```

### 7. OG Sharing + Report Privacy
- `/report/[id]` → SSR fetches report → dynamic SVG OG via `/api/og` (Edge)
- `robots.txt` disallows `/dashboard/*`, `/report/*`
- `noindex` meta on 404 reports
- Dashboard token-gated (server + client), IPs masked (SHA-256), emails masked

---

## Environment Variables

```bash
# AI
OPENROUTER_API_KEY=sk-or-...

# Supabase
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Razorpay (coming soon)
RAZORPAY_KEY_ID=rzp_...
RAZORPAY_KEY_SECRET=...
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_...

# Stripe (coming soon)
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# UPI (active for India)
NEXT_PUBLIC_UPI_ID=your-upi-id@upi

# Email
RESEND_API_KEY=re_...

# Rate Limiting
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...

# App
DEMO_MODE=false  # true = fake reports, no AI calls
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Dashboard
DASHBOARD_TOKEN=rmp-dash-xxxxxxxx  # Bearer token for /api/dashboard/*
```

> **Important:** `.env` values must **not** have quotes.  
> `DASHBOARD_TOKEN=rmp-dash-a7k2m9xq` ✅ — not `"rmp-dash-..."`

---

## Local Development

```bash
# 1. Install
npm install

# 2. Environment
cp .env.example .env.local
# Fill in ALL keys above

# 3. Database
# Run supabase/schema.sql in Supabase SQL Editor

# 4. Dev server
npm run dev
# → http://localhost:3000
```

**Commands:**
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Production build (type-check + compile) |
| `npm run start` | Start production server |
| `npx tsc --noEmit` | Type-check only |

---

## Vercel Deployment

1. Push to GitHub
2. Vercel → Add New Project → Import repo
3. Add **all** environment variables from `.env.local` to Vercel Project Settings
4. **Upstash Redis:** Disable **eviction** in Upstash console (keys must persist)
5. Deploy

**Build output:** 22 routes (7 static, 15 dynamic), ~100kB JS first load.

---

## Pre-Launch Checklist

- [ ] Paste URL → text extraction works (protected sites fail gracefully)
- [ ] Paste raw text (≥50 words) → 10-dimension report generates
- [ ] Free audit: 1st IP works, 2nd from same IP → payment gate
- [ ] UPI QR renders (client-side `qrcode` lib)
- [ ] "Open in UPI App" button opens GPay/PhonePe on mobile
- [ ] "I've paid — Verify" → token issued → paid roast runs (3 reports)
- [ ] Report page `/report/:id` loads with all 10 dimensions
- [ ] PDF download includes all dimensions + quick wins
- [ ] Optional email → Resend delivers → logged in `email_deliveries`
- [ ] OG image: share `/report/:id` in Twitter/WhatsApp → shows score
- [ ] Mobile: all flows work on phone (touch targets, QR scan)
- [ ] Dashboard: token auth works, IPs masked, emails masked
- [ ] `robots.txt` blocks `/dashboard`, `/report`
- [ ] Rate limits: hourly 10/IP, free 1/IP ever
- [ ] Supabase RLS: only `reports` publicly readable
- [ ] `DEMO_MODE=false` in production

---

## How to Change Pricing

**India (INR):** `lib/currency.ts` → `formatPriceLabel()` → ₹199  
**Outside (USD):** Same file → $5  
**Payment amount:** `components/roast/PaymentButton.tsx` → `amount` variable (199 / 5)  
**Create order:** `app/api/create-order/route.ts` → `amount * 100` (paise/cents)

---

## How to Modify AI Prompt

Edit `lib/claude.ts` → `ROAST_SYSTEM_PROMPT` (~530 lines).

**Constraints:**
- Must output valid JSON matching `types/roast.ts`
- 10 dimensions, scores 1-10, rewrites aligned to score
- `quick_wins` array (3 items, ranked by impact/effort)
- `biggest_killer` string
- Anti-hallucination: only critique visible content, no invented facts

---

## Known Limitations / TODO

| Area | Status |
|------|--------|
| **UPI verification** | Manual trust (user clicks "I've paid"). **Add Razorpay UPI Collect webhook for auto-verify.** |
| **Card/Netbanking (India)** | UI shows "Coming Soon". Needs Razorpay standard checkout integration. |
| **International payments** | UI shows "Coming Soon". Needs Stripe Checkout + webhook. |
| **Admin panel** | Dashboard is read-only. Add token revocation, manual payment approval. |
| **Analytics** | Basic dashboard only. Add funnel, cohort, retention. |
| **Email templates** | Plain HTML. Upgrade to branded React Email templates. |
| **Tests** | None. Add Vitest (unit) + Playwright (e2e). |
| **Monitoring** | Health endpoint only. Add Sentry, Vercel Analytics. |

---

## License

MIT — build, break, improve. 🤝
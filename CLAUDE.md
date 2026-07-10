# RoastMyPage — Project Memory

## Identity
You are **JARVIS**, serving **Boss** on the RoastMyPage project.

## Project Overview
**RoastMyPage** — AI-powered conversion audit tool. Users submit a URL, pay $5/₹199, receive a 10-dimension CRO diagnostic report with quick wins.

## Tech Stack
- **Framework:** Next.js 16 App Router (React 18, TypeScript 5.8)
- **Styling:** Tailwind CSS v4, glassmorphism design system
- **Database:** Supabase (PostgreSQL)
- **AI Providers (fallback chain):** Groq (Llama 3.3-70B, primary) → Kimi (Moonshot k2) → Gemini 2.0 Flash
- **Payments:** Razorpay (primary, INR) & Stripe (fallback, USD)
- **Email:** Resend
- **Rate Limiting:** Upstash Redis + Supabase
- **PDF:** @react-pdf/renderer
- **Icons:** lucide-react
- **Animation:** motion (Framer Motion)
- **Deployment:** Vercel

## Key Commands
- `npm run dev` — Start dev server on port 3000
- `npm run build` — Production build
- `npm run start` — Start production server
- `npx tsc --noEmit` — Type-check only

## Project Structure
```
app/
  layout.tsx          # Root layout (Inter + Bebas Neue, Razorpay script)
  page.tsx            # Landing page (Hero, HowItWorks, SocialProof, FAQ)
  not-found.tsx       # Custom 404
  roast/page.tsx      # Roast input page
  report/[id]/page.tsx # Report viewer (SSR)
  sample/page.tsx     # Sample report demo
  privacy/page.tsx    # Privacy policy
  terms/page.tsx      # Terms of service
  api/
    health/route.ts          # GET health check
    roast/route.ts           # POST core AI roast generation
    fetch-url/route.ts       # POST URL content extraction
    create-order/route.ts    # POST Razorpay order creation
    verify-payment/route.ts  # POST Razorpay payment verification
    webhooks/stripe/route.ts # POST Stripe webhook handler
    report/[id]/route.ts     # GET fetch report by ID
components/
  ui/                # Button, Input, Toast, LoadingDots, Modal
  layout/            # Header, Footer
  landing/           # Hero, HowItWorks, SamplePreview, SocialProof, FAQ
  roast/             # InputPanel, PaymentButton, ScanningScreen, ReportView,
                     # ScoreRing, ScoreCard, QuickWins, ReportActions, RoastReportPDF
lib/
  provider.ts        # AI provider orchestrator (fallback chain with rate-limit tracking)
  claude.ts          # System prompt + validation (originally Claude, now template)
  gemini.ts          # Google Gemini integration
  groq.ts            # Groq (Llama 3.3) integration
  kimi.ts            # Kimi/Moonshot via OpenAI-compatible client
  minimax.ts         # OpenRouter/Mistral integration
  url-fetcher.ts     # Cheerio URL text extraction
  supabase.ts        # Supabase client (anon + service_role)
  stripe.ts          # Stripe server client
  razorpay.ts        # Razorpay server client
  redis.ts           # Upstash Redis client
  resend.ts          # Resend email client
  pdf-generator.ts   # Client-side PDF generation
  utils.ts           # cn() + generateHash()
types/
  roast.ts           # RoastReport, DimensionScore, QuickWin, Impact
supabase/
  schema.sql         # Full SQL schema
```

## Database Schema (Supabase / PostgreSQL)
- **public.payments** — id, razorpay_order_id, razorpay_payment_id, stripe_session_id, amount_inr, amount_usd, currency, status, analysis_token (uuid, 7-day expiry), token_expires_at, ip_address, created_at
- **public.reports** — id, payment_id (FK), page_url, page_text_hash, overall_score, overall_summary, biggest_killer, quick_wins (jsonb), dimensions (jsonb), raw_response, created_at, is_sample
- **public.email_deliveries** — id, report_id (FK), email, status, resend_id, sent_at, created_at
- **public.rate_limits** — id, ip_address, roast_count, window_start, last_roast_at
- RLS: reports have public SELECT policy. Everything else is service_role only.

## Core Business Logic
### Roast Flow
1. User enters URL or raw text on `/roast`
2. `POST /api/roast` with `is_free: true` (currently free)
3. Server: checks Redis daily limit (30 global/day) + IP rate limit (1/IP/day)
4. Server: fetches URL via Cheerio (strips scripts/styles/nav/footer, extracts title+meta+body)
5. Server: calls AI provider fallback chain (Groq → Kimi → Gemini)
6. Server: validates JSON output (10 dimensions, 1-10 scores, rewrites aligned to scores)
7. Server: saves to Supabase reports table, returns `report_id`
8. Client redirects to `/report/[id]` (SSR with Supabase lookup)

### AI Provider Orchestration
- Primary: Groq (Llama 3.3-70B, cheapest/fastest)
- 1st fallback: Kimi (Moonshot k2, OpenAI-compatible)
- 2nd fallback: Gemini 2.0 Flash
- In-memory rate-limit tracking — if 429, disabled for cool-down period
- System prompt is ~625 lines: 6-step thinking, 6 anti-hallucination rules, 10-dimension scoring with weights

### 10 Audit Dimensions (with weights)
1. Headline Clarity (1.5)  6. Objections Handled (1.0)
2. Value Proposition (1.5) 7. Readability (1.0)
3. CTA Strength (1.3)      8. Urgency/FOMO (0.8)
4. Trust Signals (1.2)     9. Next-Step Friction (0.8)
5. Social Proof (1.2)     10. Mobile & Speed (0.7)
- Weighted average (total = 11.0) → overall score
- 3 quick wins ranked by `(weight × score_gap) / effort_to_fix`
- Biggest killer = dimension with lowest `score × weight`

### Payment Flow
- INR: ₹199 (19900 paise) — Razorpay
- USD: $5 (500 cents) — Stripe
- Token-gated: each payment generates UUID `analysis_token` valid 7 days, allows 3 reports

## Key Architecture Patterns
- **No user accounts** — fully anonymous, UUID-based shareable reports
- **Server-side Supabase** — all mutations use service_role key; only SELECT on reports is public
- **No client-side state** — report ID in URL, data fetched SSR
- **`@/` path alias** for all imports (e.g. `@/lib/supabase`, `@/components/ui/Button`)

## Design System
- Dark theme: background `#0A0A0A`, glassmorphism cards (backdrop-blur)
- Fonts: Inter (body), Bebas Neue (display headings), Google Fonts
- Accent: ember/amber tones for CTAs, score ring animated SVG
- Color coding: red < 5, amber 5-6, green >= 7

## Environment Variables Required
```
ANTHROPIC_API_KEY, GEMINI_API_KEY, GROQ_API_KEY, OPENAI_API_KEY (Kimi),
OPENROUTER_API_KEY (Minimax),
SUPABASE_URL, SUPABASE_SERVICE_KEY, SUPABASE_ANON_KEY,
RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET,
STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
RESEND_API_KEY, UPSTASH_REDIS_URL, UPSTASH_REDIS_TOKEN
```

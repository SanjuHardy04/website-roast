# RoastMyPage 🔥

"Find what's killing your conversions in 60 seconds."
An AI-powered landing page audit tool built with Next.js App Router.

## Tech Stack
- Frontend & Backend: Next.js 14 App Router
- Styling: Tailwind CSS
- Database: Supabase (PostgreSQL)
- AI: Anthropic Claude (claude-3-5-sonnet-20241022) via @anthropic-ai/sdk
- Payments: Razorpay (Primary) & Stripe (Fallback)
- Email: Resend
- Rate Limiting: Upstash Redis
- Deployment: Vercel

## API Keys Required
- **Anthropic:** https://console.anthropic.com/
- **Supabase:** https://supabase.com/
- **Razorpay:** https://razorpay.com/
- **Stripe:** https://stripe.com/
- **Resend:** https://resend.com/
- **Upstash Redis:** https://upstash.com/

## Local Setup

1. \`npm install\`
2. Copy \`.env.example\` to \`.env.local\` and fill in all your API keys.
3. Run SQL from \`supabase/schema.sql\` in your Supabase SQL editor.
4. \`npm run dev\`
5. Open \`http://localhost:3000\`

## Deployment to Vercel

1. Push to a GitHub repository.
2. Go to Vercel > Add New Project > Select your repo.
3. Add ALL environment variables from \`.env.local\` to the Vercel dashboard.
4. Deploy!

## Pre-Launch Checklist

- [ ] Paste a URL — verify text extraction works
- [ ] Paste raw text — verify 10-point report generates
- [ ] Make a test payment (Razorpay test mode)
- [ ] Verify payment record in Supabase
- [ ] Verify report saved in Supabase
- [ ] Check /report/[id] loads the report
- [ ] Download PDF — verify all 10 dimensions appear
- [ ] Send email — verify received in Gmail
- [ ] Check Open Graph preview (paste URL in Twitter/WhatsApp)
- [ ] Test on mobile — all flows must work on phone
- [ ] Test rate limiting — 4th roast from same IP should block
- [ ] Test with empty input — must block before payment
- [ ] Verify Stripe webhook processes correctly

## How to change pricing
In \`components/roast/PaymentButton.tsx\`, look for the \`amountStr\` variable logic (default 19900 paise / 500 cents). Change this value to adjust the price.

## How to modify the AI Prompt
Edit the \`ROAST_SYSTEM_PROMPT\` inside \`lib/claude.ts\`. The system strictly expects a specific JSON schema returned. Ensure any changes still output valid JSON matching \`types/roast.ts\`.

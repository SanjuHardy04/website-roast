# RoastMyPage — Dashboard Blueprint

> **Goal:** A `/dashboard` route inside RoastMyPage that shows every metric that matters — payments, roasts, user behaviour, AI health — with live data from your actual Supabase tables.

---

## 1. DATA MAP — What We Have In The DB

### Actual Tables (from `supabase/schema.sql`)

| Table | Key Fields | What It Tells Us |
|-------|-----------|-----------------|
| `payments` | id, amount_inr, amount_usd, currency, status, razorpay_order_id, stripe_session_id, analysis_token, token_expires_at, ip_address, created_at | Who paid, how much, which provider, when, if token expired |
| `reports` | id, payment_id (FK), page_url, page_text_hash, overall_score, overall_summary, biggest_killer, quick_wins (jsonb), dimensions (jsonb), raw_response, created_at, is_sample | Every roast result — scores, what was analysed, when |
| `email_deliveries` | id, report_id (FK), email, status, resend_id, sent_at, created_at | Email delivery success/failure |
| `rate_limits` | id, ip_address, roast_count, window_start, last_roast_at | Unique users (by IP), how many roasts each did |

### What We Can Derive

- **Revenue**: SUM of amount_inr + amount_usd WHERE status = 'verified'
- **Paying users**: COUNT DISTINCT ip_address FROM payments WHERE status = 'verified'
- **Total roasts**: COUNT FROM reports WHERE is_sample = false
- **Free users**: COUNT DISTINCT ip_address FROM reports LEFT JOIN payments ON reports.payment_id = payments.id WHERE payments.id IS NULL
- **Conversion rate**: (paying users) / (total unique IPs who visited /roast)
- **Average scores**: AVG of overall_score, per-dimension averages from dimensions jsonb
- **Repeat usage**: IPs with multiple reports
- **Most common killer**: Parse biggest_killer field across all reports
- **AI errors**: Reports with raw_response = null or error states
- **Email delivery rate**: COUNT WHERE status = 'delivered' / total

---

## 2. PAGE STRUCTURE

```
/dashboard
│
├── Stats Bar (top-level KPI row, always visible)
│   ├── Total Revenue (live INR+USD combined)
│   ├── Total Roasts
│   ├── Paying Users
│   └── Avg. Score
│
├── Revenue Panel
│   ├── Revenue Chart (last 30 days, line chart)
│   ├── Revenue by Provider (Razorpay vs Stripe — pie chart)
│   ├── Monthly Revenue
│   └── Failed Payments (count + amount)
│
├── Roast Volume Panel
│   ├── Roasts Chart (last 30 days, bar chart)
│   ├── Roasts Today / This Week / This Month
│   ├── Free vs Paid split
│   └── Score Distribution (how many 1-3, 4-6, 7-10)
│
├── Dimension Insights Panel
│   ├── Average Score Per Dimension (bar chart — all 10)
│   ├── Biggest Killers Leaderboard (most common biggest_killer)
│   ├── Most Common Quick Wins
│   └── Score Trend Over Time
│
├── User Behaviour Panel
│   ├── Unique Users (by IP) — total, this month, today
│   ├── Repeat Users (roasted >1 time)
│   ├── Top Users by roast count
│   ├── Conversion Funnel: Visited → Roasted → Paid → Emailed
│   └── Daily Active Users chart
│
├── AI Health Panel
│   ├── AI Call Success Rate (%)
│   ├── Average Generation Time
│   ├── Provider Usage Split (Groq vs Kimi vs Gemini)
│   ├── Errors in last 24h
│   └── Rate Limit Hits
│
└── Activity Feed (right rail or bottom)
    ├── Latest roasts (real-time-ish)
    ├── Latest payments
    └── Latest email deliveries
```

---

## 3. API ROUTES (Backend)

### `GET /api/dashboard/stats`
Returns the top-level KPI numbers:
```json
{
  "total_revenue": 12450.00,
  "total_revenue_inr": 99500,
  "total_revenue_usd": 250.00,
  "total_roasts": 342,
  "paying_users": 89,
  "free_users": 253,
  "avg_score": 5.4,
  "total_unique_ips": 412,
  "repeat_users": 23
}
```
**SQL:**
```sql
-- Total revenue (USD)
SELECT COALESCE(SUM(amount_usd), 0) FROM payments WHERE status = 'verified';
-- Total revenue (INR)
SELECT COALESCE(SUM(amount_inr), 0) FROM payments WHERE status = 'verified';
-- Total roasts (excluding samples)
SELECT COUNT(*) FROM reports WHERE is_sample = false;
-- Paying users
SELECT COUNT(DISTINCT ip_address) FROM payments WHERE status = 'verified';
-- Free users
SELECT COUNT(DISTINCT r.ip_address) FROM rate_limits r
  LEFT JOIN payments p ON ... (approximate via rate_limits table);
-- Avg score
SELECT AVG(overall_score) FROM reports WHERE is_sample = false;
```

### `GET /api/dashboard/revenue`
Returns revenue breakdown:
```json
{
  "daily": [
    { "date": "2026-07-01", "total": 250.00, "inr": 19900, "usd": 5.00, "count": 3 },
    ...
  ],
  "by_provider": [
    { "provider": "razorpay", "total": 9500.00, "count": 78 },
    { "provider": "stripe", "total": 250.00, "count": 11 }
  ],
  "monthly": 3450.00,
  "failed_payments": { "count": 5, "total_amount": 995.00 }
}
```

### `GET /api/dashboard/roasts`
Returns roast volume metrics:
```json
{
  "daily": [
    { "date": "2026-07-01", "total": 12, "free": 8, "paid": 4, "avg_score": 5.2 },
    ...
  ],
  "today": 5,
  "this_week": 28,
  "this_month": 94,
  "total": 342,
  "score_distribution": {
    "1-3": 45,
    "4-6": 182,
    "7-10": 115
  },
  "dimension_averages": [
    { "name": "Headline Clarity", "avg": 4.2 },
    { "name": "Value Proposition", "avg": 3.8 },
    ...
  ]
}
```

### `GET /api/dashboard/insights`
Returns aggregated intelligence:
```json
{
  "biggest_killers": [
    { "killer": "No clear value proposition", "count": 87, "pct": 25.4 },
    { "killer": "Weak CTA", "count": 64, "pct": 18.7 },
    ...
  ],
  "top_quick_wins": [
    { "fix": "Add customer testimonials", "count": 142, "avg_impact": "high" },
    ...
  ],
  "dimension_trends": [
    { "dimension": "Headline Clarity", "scores_over_time": [...] },
    ...
  ]
}
```

### `GET /api/dashboard/users`
Returns user behaviour data:
```json
{
  "total_unique_ips": 412,
  "this_month_ips": 98,
  "today_ips": 7,
  "repeat_users": 23,
  "top_users": [
    { "ip": "xxx.xxx.xxx.1", "roast_count": 5, "total_spent": 995.00 },
    ...
  ],
  "funnel": {
    "page_views": 1200,
    "roasts_started": 412,
    "roasts_completed": 342,
    "payments_made": 89,
    "reports_viewed": 78,
    "emails_sent": 45
  }
}
```

### `GET /api/dashboard/ai-health`
Returns AI system health:
```json
{
  "success_rate": 94.5,
  "avg_generation_time_ms": 8200,
  "provider_split": {
    "groq": { "calls": 245, "success_rate": 97.1 },
    "kimi": { "calls": 67, "success_rate": 91.0 },
    "gemini": { "calls": 30, "success_rate": 85.0 }
  },
  "errors_24h": 8,
  "rate_limit_hits_24h": 12,
  "daily_calls": [
    { "date": "2026-07-01", "total": 15, "errors": 1 },
    ...
  ]
}
```

### `GET /api/dashboard/activity`
Returns recent activity feed (last 50 events):
```json
{
  "activities": [
    { "type": "roast_completed", "time": "2026-07-10T13:45:00Z", "detail": "example.com — score 4.2" },
    { "type": "payment_received", "time": "2026-07-10T13:40:00Z", "detail": "₹199 — Razorpay" },
    { "type": "email_delivered", "time": "2026-07-10T13:35:00Z", "detail": "report@example.com" },
    ...
  ]
}
```

---

## 4. COMPONENT TREE

```
app/dashboard/
  page.tsx               # Server component — fetches data, renders dashboard
  loading.tsx            # Loading skeleton (Next.js built-in)
  error.tsx              # Error boundary

components/dashboard/
  DashboardLayout.tsx    # Grid layout wrapper, responsive columns
  StatsBar.tsx           # Top 4 KPI cards (revenue, roasts, users, score)
  StatCard.tsx           # Single KPI card with icon, value, trend arrow

  RevenuePanel.tsx       # Revenue section wrapper
  RevenueChart.tsx       # Line chart — last 30 days revenue
  RevenueByProvider.tsx  # Pie chart — Razorpay vs Stripe
  MonthlyRevenueCard.tsx # Current month revenue number
  FailedPayments.tsx     # Failed transactions list/count

  RoastVolumePanel.tsx   # Roast volume section wrapper
  RoastChart.tsx         # Bar chart — roasts per day
  FreeVsPaid.tsx         # Split donut chart
  ScoreDistribution.tsx  # Histogram of scores (1-3 / 4-6 / 7-10)

  DimensionInsights.tsx  # Dimension analysis section
  DimensionBarChart.tsx  # Horizontal bar — avg per dimension
  BiggestKillers.tsx     # Leaderboard table
  CommonQuickWins.tsx    # Top recommended fixes

  UserPanel.tsx          # User behaviour section
  ConversionFunnel.tsx   # Funnel visualization
  RepeatUsers.tsx        # Repeat rate card + list
  TopUsers.tsx           # Leaderboard table

  AIHealthPanel.tsx      # AI system section
  ProviderSplit.tsx      # Provider usage breakdown
  SuccessRateRing.tsx    # ScoreRing-style circle for success %
  ErrorLog.tsx           # Recent errors table

  ActivityFeed.tsx       # Real-time activity stream
  ActivityItem.tsx       # Single activity row

  DateRangePicker.tsx    # Filter by date range
  RefreshButton.tsx      # Manual refresh
```

---

## 5. DATA FLOW

```
Browser                          Server (Next.js API)            Supabase
──────                          ─────────────────────            ────────
                                    │
[dashboard/page.tsx]               │
  │                                │
  ├─ GET /api/dashboard/stats ────→│─ SELECT SUM, COUNT, AVG ──→ payments, reports
  │                                │← JSON stats ───────────────
  │                                │
  ├─ GET /api/dashboard/revenue ──→│─ SELECT group by date ────→ payments
  │                                │← JSON revenue data ────────
  │                                │
  ├─ GET /api/dashboard/roasts ───→│─ SELECT group by date ────→ reports
  │                                │← JSON roast data ──────────
  │                                │
  ├─ GET /api/dashboard/insights ─→│─ Parse JSONB dimensions ──→ reports
  │                                │← JSON insights ────────────
  │                                │
  ├─ GET /api/dashboard/users ────→│─ SELECT DISTINCT IP ──────→ rate_limits
  │                                │← JSON user data ───────────
  │                                │
  ├─ GET /api/dashboard/ai-health →│─ Aggregate provider data ──→ reports
  │                                │← JSON AI health ───────────
  │                                │
  └─ GET /api/dashboard/activity ─→│─ SELECT last 50 rows ─────→ reports, payments
                                   │← JSON feed ────────────────
```

**Caching Strategy:**
- Stats bar: refresh every 60s (or on manual click)
- Charts: refresh every 5 minutes (heavy queries)
- Activity feed: refresh every 30s (needs to feel live)
- All others: refresh on page load or manual refresh

---

## 6. CHARTS LIBRARY

Use `lucide-react` icons (already installed) for static visuals.
For actual charts, add **recharts** (lightweight, React-native, no Canvas dependency):

```bash
npm install recharts
```

Chart types needed:
| Chart | Package | Component |
|-------|---------|-----------|
| Line chart (revenue, roasts over time) | recharts | `<LineChart>` |
| Bar chart (dimensions, daily roasts) | recharts | `<BarChart>` |
| Pie chart (provider split) | recharts | `<PieChart>` |
| Donut chart (free vs paid) | recharts | `<PieChart innerRadius>` |
| Funnel | recharts | custom stacked bar |
| Progress bars (inside StatCard) | inline CSS | glass-style bar |

---

## 7. AUTH / ACCESS CONTROL

Since RoastMyPage has no user accounts:
- The dashboard is **admin-only** via a simple token
- Add env var: `DASHBOARD_TOKEN=your-secret-token`
- Dashboard page checks `localStorage.getItem('dashboard_token')` on mount
- If no token → show a simple password input modal
- The token is stored in localStorage, checked on every API call as `Authorization: Bearer <token>`
- API routes validate token server-side via `process.env.DASHBOARD_TOKEN`

**Alternatively (simpler):** If this is just for you, password-protect the single `/dashboard` page with a `.env` variable and a simple session cookie.

---

## 8. BUILD ORDER

```
DAY 1 — Backend API + DB
  [ ] Create GET /api/dashboard/stats
  [ ] Create GET /api/dashboard/revenue
  [ ] Create GET /api/dashboard/roasts
  [ ] Create GET /api/dashboard/insights (JSONB parsing)
  [ ] Create GET /api/dashboard/users
  [ ] Create GET /api/dashboard/ai-health
  [ ] Create GET /api/dashboard/activity

DAY 2 — Dashboard Layout + Stats Bar
  [ ] Create /dashboard/page.tsx (server component shell)
  [ ] Create DashboardLayout.tsx (responsive CSS grid)
  [ ] Create StatsBar.tsx + StatCard.tsx
  [ ] Install recharts
  [ ] Wire up stats bar to live API

DAY 3 — Revenue + Roast Panels
  [ ] RevenuePanel + RevenueChart (line chart)
  [ ] RevenueByProvider (pie chart)
  [ ] MonthlyRevenueCard + FailedPayments
  [ ] RoastVolumePanel + RoastChart (bar chart)
  [ ] FreeVsPaid (donut chart)
  [ ] ScoreDistribution (histogram)

DAY 4 — Insights + User + AI Panels
  [ ] DimensionInsights + DimensionBarChart
  [ ] BiggestKillers leaderboard
  [ ] CommonQuickWins
  [ ] UserPanel + ConversionFunnel
  [ ] RepeatUsers + TopUsers
  [ ] AIHealthPanel + ProviderSplit
  [ ] SuccessRateRing + ErrorLog
  [ ] ActivityFeed

DAY 5 — Auth + Polish
  [ ] Dashboard access control (password gate)
  [ ] DateRangePicker filter
  [ ] Responsive mobile layout
  [ ] Loading states (skeletons)
  [ ] Error boundaries
  [ ] Auto-refresh intervals
```

---

## 9. SCORING DASHBOARD COMPLETENESS

| Metric | Data Source | Priority |
|--------|-------------|----------|
| Total Revenue | payments.amount_inr + amount_usd | P0 — must have |
| Revenue by Provider | payments.razorpay_order_id vs stripe_session_id | P0 |
| Revenue Chart (30d) | payments.created_at grouped by date | P0 |
| Total Roasts | reports COUNT | P0 |
| Roasts Chart (30d) | reports.created_at grouped by date | P0 |
| Free vs Paid Roasts | reports.payment_id IS NULL check | P0 |
| Avg Overall Score | reports.overall_score AVG | P0 |
| Score Distribution | reports.overall_score bucketed | P1 — important |
| Avg Per Dimension | reports.dimensions JSONB parse | P1 |
| Biggest Killers | reports.biggest_killer GROUP BY | P1 |
| Top Quick Wins | reports.quick_wins JSONB parse | P2 — nice to have |
| Unique Users | rate_limits / reports.ip (via x-forwarded-for) | P0 |
| Repeat Users | rate_limits.roast_count > 1 | P1 |
| Conversion Funnel | Page view → roast → pay → view report | P1 |
| AI Success Rate | reports.raw_response not null | P0 |
| Provider Usage | From provider orchestration logs | P1 |
| Activity Feed | reports + payments + email_deliveries UNION | P2 |
| Email Delivery Rate | email_deliveries.status | P2 |

**P0 = Core KPIs (build first). P1 = Important insights. P2 = Polish.**

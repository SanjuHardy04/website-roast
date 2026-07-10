# 🔥 RoastMyPage — Dashboard + AethOS Connection Plan

> **Goal:** Build a dashboard for RoastMyPage that feeds data to AethOS so 38 AI agents can analyze, optimize, and grow your business.

---

## 📊 WHAT DATA DOES ROASTMYPAGE ALREADY GENERATE?

Based on your tech stack (Next.js + Supabase + Razorpay/Stripe + Resend), your database already has:

| Table | What It Stores | Key Fields |
|-------|---------------|------------|
| `roast_sessions` | Every time someone submits a URL | id, url, status, ip, created_at |
| `reports` | AI audit results | id, session_id, 10 dimension scores, full JSON report |
| `payments` | Razorpay + Stripe transactions | id, amount, status, provider, user_email, created_at |
| `users` | People who submitted roasts | id, email, total_roasts, total_spent |

The dashboard shows this data visually. AethOS agents analyze the data and act.

---

## 🔴 PHASE 1: CONNECTION (Build Inside AethOS)

These go into the **AethOS** project — they let RoastMyPage talk to your AI agents.

### 1.1 #53 Universal App Contract — Webhook Receiver

**What:** A single HTTP endpoint in AethOS that RoastMyPage sends events to.

```
POST /api/v1/app-events
{
  "app": "roastmypage",
  "event": "payment.succeeded",
  "data": {
    "amount": 19900,
    "currency": "INR",
    "user_email": "user@example.com",
    "roast_url": "https://example.com",
    "report_id": "abc-123",
    "report_scores": {
      "conversion": 4.2,
      "clarity": 7.1,
      "speed": 6.5,
      "trust": 3.8,
      "mobile": 8.0,
      "content": 5.5,
      "design": 6.0,
      "seo": 4.5,
      "accessibility": 3.0,
      "brand": 7.2
    },
    "timestamp": "2026-07-10T12:00:00Z"
  }
}
```

**Events RoastMyPage sends:**
| Event | When |
|-------|------|
| `roast.requested` | User pastes a URL and hits "Roast Me" |
| `roast.completed` | AI finishes generating the report |
| `payment.succeeded` | User pays for the report |
| `payment.failed` | Payment declined/error |
| `report.viewed` | User opens the report page |

**AethOS stores** these events in its Event System (#7) and makes them available to all agents.

**Build time:** 2 days

---

### 1.2 Dashboard API — Read Data from Supabase

**What:** AethOS needs to read RoastMyPage's Supabase data directly (for historical data) OR receive all events via webhooks (for real-time data).

**Option A — Direct DB Read (Recommended):** AethOS connects to RoastMyPage's Supabase with a read-only API key and queries:
- Total roasts, revenue, users
- Recent reports with scores
- Payment history

**Option B — Pure Webhooks:** RoastMyPage sends all past data as a batch on first connection, then streams new events.

**Build time:** 1 day

---

### 1.3 RoastMyPage Webhook Sender

**What:** A small module in RoastMyPage that fires events to AethOS on every key action.

```typescript
// lib/aethos-webhook.ts
const AETHOS_URL = process.env.AETHOS_WEBHOOK_URL;
const AETHOS_API_KEY = process.env.AETHOS_API_KEY;

export async function sendAethosEvent(event: string, data: object) {
  await fetch(`${AETHOS_URL}/api/v1/app-events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': AETHOS_API_KEY },
    body: JSON.stringify({ app: 'roastmypage', event, data, timestamp: new Date().toISOString() }),
  });
}
```

Called at key points:
```typescript
// After payment succeeds
await sendAethosEvent('payment.succeeded', { amount, currency, user_email, roast_url, report_id, report_scores });

// After a report is generated
await sendAethosEvent('roast.completed', { url, scores, report_id });

// When a user views their report
await sendAethosEvent('report.viewed', { report_id, user_email });
```

**Build time:** 1 day

---

## 🟡 PHASE 2: DASHBOARD (Build Inside RoastMyPage OR as Standalone)

The RoastMyPage dashboard. You can build it as:
- **A new page inside RoastMyPage** (`/dashboard` route) — keeps everything in one app
- **A standalone React app** — decoupled from RoastMyPage
- **Inside AethOS** — shows as additional widgets in the existing AethOS dashboard (14 widgets already exist)

**Recommended:** A `/dashboard` route inside RoastMyPage for RoastMyPage-specific metrics + AethOS dashboard for agent-facing analytics.

### 2.1 Revenue Panel 💰

| Widget | What It Shows | SQL Query |
|--------|--------------|-----------|
| **Total Revenue** | Lifetime revenue from all payments | `SELECT SUM(amount) FROM payments WHERE status = 'succeeded'` |
| **Monthly Revenue** | Revenue this month | `SELECT SUM(amount) FROM payments WHERE status = 'succeeded' AND created_at >= date_trunc('month', now())` |
| **Revenue by Provider** | Pie chart: Razorpay vs Stripe | `SELECT provider, SUM(amount) FROM payments GROUP BY provider` |
| **Daily Revenue Chart** | Line chart: last 30 days | `SELECT date_trunc('day', created_at), SUM(amount) FROM payments GROUP BY 1 ORDER BY 1` |
| **Failed Payments** | Count + amount of failed txns | `SELECT COUNT(*), SUM(amount) FROM payments WHERE status = 'failed'` |

### 2.2 Roast Volume Panel 🔥

| Widget | What It Shows |
|--------|--------------|
| **Total Roasts** | Lifetime count |
| **Roasts Today/This Week** | Recent activity |
| **Roasts by Day** | Line chart — which days are busiest? |
| **Average Report Score** | Average across all 10 dimensions |
| **Score by Dimension** | Bar chart — weakest dimensions across ALL roasts |

**Killer feature:** Aggregate all reports to find the #1 conversion killer ACROSS all websites roasted. "67% of all audited sites have poor trust signals. 54% have slow loading. 41% have unclear CTAs." This is INSIGHT data no other tool has.

### 2.3 User Panel 👤

| Widget | What It Shows |
|--------|--------------|
| **Total Users** | Unique users who paid |
| **Repeat Roasters** | Users who roasted more than once |
| **Top Users** | Users by total spend |
| **New Users (30d)** | New user signups chart |
| **Conversion Funnel** | Visit → Roast → Pay → View Report |

### 2.4 AI Performance Panel 🤖

| Widget | What It Shows |
|--------|--------------|
| **Avg Report Generation Time** | How fast is Claude? |
| **AI Error Rate** | Failed reports / total |
| **AI Cost Per Roast** | Anthropic API cost |
| **Total AI Spend** | Lifetime AI costs |
| **Profit Per Roast** | Revenue - AI cost |

---

## 🟢 PHASE 3: AETHOS AGENTS WATCH THE DATA

Once data flows from RoastMyPage → AethOS, the 38 AI agents start working:

### Marketing AI 📢
- Detects: "Roast volume dropped 40% this week"
- Action: Suggests running a Twitter campaign
- Sends: "Post a thread showing the top 3 conversion killers found by RoastMyPage — viral content that drives roasts"

### Product AI 🧠
- Detects: "Average trust score across all reports is 3.8/10 — that's the weakest dimension"
- Action: Suggests adding a "Trust Audit" feature to RoastMyPage
- Sends: "Users want to know how to improve trust on their sites. Add a dedicated Trust section to the report."

### Revenue AI 💰
- Detects: "Revenue dropped 30% this week"
- Action: Investigates — is it fewer roasts or lower conversion?
- Sends: "Roasts are down 20%, but conversion from roast→pay dropped from 35% to 22%. Something changed in the payment flow."

### Incident AI 🚨
- Detects: "AI error rate spiked to 15%"
- Action: Checks if Claude API is having issues
- Sends: "Alert: Claude API returned 503 errors for 15% of roasts in the last hour. Considering switch to fallback model."

---

## 📋 BUILD ORDER

```
PHASE 1: CONNECTION (4 days total)
  Day 1-2:  #53 App Contract in AethOS — webhook receiver endpoint
  Day 2:    AethOS dashboard widgets for RoastMyPage data
  Day 3:    Direct Supabase read in AethOS (historical data)
  Day 3-4:  Webhook sender in RoastMyPage project

PHASE 2: DASHBOARD (5 days total)
  Day 4-5:  Revenue widgets (total, monthly, by provider, chart)
  Day 5-6:  Roast volume widgets (total, daily, scores by dimension)
  Day 6-7:  User analytics (users, funnel, repeat rate)
  Day 7-8:  AI performance panel (cost, speed, error rate)
  Day 8:    Connect dashboard to AethOS (see Phase 3 data)

PHASE 3: AGENT ACTIVATION (2 days)
  Day 9:    Marketing AI configured to watch RoastMyPage data
  Day 9:    Revenue AI configured for payment analytics
  Day 10:   Product AI configured for aggregated insights
  Day 10:   Incident AI configured for error alerts

TOTAL: ~10 days build → Then 30-day trial begins
```

---

## ✅ PROGRESS TRACKER

```
PHASE 1 — Connection
[ ] #53 App Contract — webhook receiver in AethOS
[ ] Supabase read connection in AethOS
[ ] Webhook sender module in RoastMyPage
[ ] AethOS dashboard widgets (RoastMyPage tab)

PHASE 2 — Dashboard
[ ] Revenue panel
[ ] Roast volume panel  
[ ] User analytics panel
[ ] AI performance panel
[ ] Aggregated insights (top conversion killers across ALL roasts)

PHASE 3 — Agent Activation
[ ] Marketing AI connected
[ ] Revenue AI connected
[ ] Product AI connected
[ ] Incident AI connected

Total: 0/14 — Not started
```

---

## 🎮 WHAT THIS LOOKS LIKE (15-Year-Old Explanation)

**Right now:** You have a roast machine. People put in their website URL, Claude roasts it, they pay $2-5, they get a report. You see: "some people paid, some didn't." That's it.

**After the dashboard:** You see EVERYTHING. A giant TV screen with:
- 💰 "You made $847 this week" (revenue)
- 🔥 "127 websites roasted this week" (volume)
- 📉 "Most websites have bad trust signals — 67% fail trust" (insight)
- 🤖 "Claude takes 12 seconds per roast, costs $0.08" (AI health)

**After AethOS connects:** 38 AI employees watch your dashboard. Marketing AI says "post a thread about trust signals — people care about that." Revenue AI says "3 payments failed today — check Stripe." Product AI says "add a trust audit feature — every user wants it." You just approve or reject. They do the work.

---

## 📊 REVENUE MATH

| Metric | Estimate | Calculation |
|--------|----------|------------|
| Price per roast | ₹199 / $2.39 | 19900 paise / 500 cents |
| AI cost per roast | ~$0.08 | Claude Sonnet, short prompt |
| Profit per roast | ~$2.31 | Before fees |
| At 10 roasts/day | $23/day, $700/month | Part-time |
| At 50 roasts/day | $115/day, $3,450/month | Full-time |
| At 200 roasts/day | $460/day, $13,800/month | Scaled |
| Breakeven (AethOS $340/mo) | ~148 roasts/month | ~5 roasts/day |

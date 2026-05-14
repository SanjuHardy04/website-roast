-- Enable pgcrypto for UUID generation if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. payments table
CREATE TABLE IF NOT EXISTS public.payments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    razorpay_order_id text UNIQUE,
    razorpay_payment_id text UNIQUE,
    stripe_session_id text UNIQUE,
    amount_inr integer,
    amount_usd numeric(10,2),
    currency text,
    status text DEFAULT 'pending',
    analysis_token uuid UNIQUE DEFAULT gen_random_uuid(),
    token_expires_at timestamptz,
    ip_address text,
    created_at timestamptz DEFAULT now()
);

-- 2. reports table
CREATE TABLE IF NOT EXISTS public.reports (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id uuid REFERENCES public.payments(id),
    page_url text,
    page_text_hash text,
    overall_score numeric(3,1),
    overall_summary text,
    biggest_killer text,
    quick_wins jsonb,
    dimensions jsonb,
    raw_response text,
    created_at timestamptz DEFAULT now(),
    is_sample boolean DEFAULT false
);

-- 3. email_deliveries table
CREATE TABLE IF NOT EXISTS public.email_deliveries (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id uuid REFERENCES public.reports(id),
    email text,
    status text DEFAULT 'pending',
    resend_id text,
    sent_at timestamptz,
    created_at timestamptz DEFAULT now()
);

-- 4. rate_limits table
CREATE TABLE IF NOT EXISTS public.rate_limits (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    ip_address text,
    roast_count integer DEFAULT 1,
    window_start timestamptz DEFAULT now(),
    last_roast_at timestamptz DEFAULT now()
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_deliveries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- Reports: public can SELECT by id (for shareable links)
CREATE POLICY "Enable read access for all users" ON public.reports
    FOR SELECT USING (true);

-- No public insert/update/delete policies. Everything else is service_role only.

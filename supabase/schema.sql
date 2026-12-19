-- MaruLakshya Supabase Database Schema & Row Level Security (Includes Phase 6 Payments, Coupons, Wallet & Commissions)
-- Run this SQL in your Supabase Project -> SQL Editor

-- 1. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL DEFAULT 'Jaipur',
  active_exam_id TEXT NOT NULL DEFAULT 'rpsc-ras',
  target_exam TEXT DEFAULT 'RAS',
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'single', 'bundle')),
  referral_code TEXT UNIQUE,
  referred_by_code TEXT,
  wallet_balance INTEGER NOT NULL DEFAULT 0 CHECK (wallet_balance >= 0),
  reward_points INTEGER NOT NULL DEFAULT 0 CHECK (reward_points >= 0),
  referral_clicks INTEGER NOT NULL DEFAULT 0 CHECK (referral_clicks >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe ALTER statements for existing installations upgrading to Phase 6
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referral_code TEXT UNIQUE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referred_by_code TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS wallet_balance INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS reward_points INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referral_clicks INTEGER NOT NULL DEFAULT 0;

-- 2. EXAMS TABLE
CREATE TABLE IF NOT EXISTS public.exams (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  title_hi TEXT NOT NULL DEFAULT '',
  board_category TEXT NOT NULL DEFAULT 'RPSC',
  conducting_body TEXT NOT NULL DEFAULT '',
  official_website_url TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  mode TEXT NOT NULL DEFAULT 'OMR' CHECK (mode IN ('OMR', 'CBT')),
  dates_summary TEXT NOT NULL DEFAULT 'TBA',
  form_release_date TEXT NOT NULL DEFAULT 'TBA',
  application_deadline TEXT NOT NULL DEFAULT 'TBA',
  vacancy_count TEXT NOT NULL DEFAULT 'TBA',
  pattern_summary TEXT NOT NULL DEFAULT 'TBA',
  total_marks TEXT NOT NULL DEFAULT 'TBA',
  negative_marking TEXT NOT NULL DEFAULT 'TBA',
  syllabus_summary TEXT NOT NULL DEFAULT '',
  syllabus_pdf_url TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'TBA' CHECK (status IN ('Upcoming', 'Completed', 'TBA')),
  status_detail TEXT NOT NULL DEFAULT 'TBA',
  last_verified_date TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL DEFAULT 150,
  pyq_years TEXT NOT NULL DEFAULT '',
  syllabus JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS title_hi TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS board_category TEXT NOT NULL DEFAULT 'RPSC';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS conducting_body TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS official_website_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS mode TEXT NOT NULL DEFAULT 'OMR';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS is_live BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS availability_status TEXT NOT NULL DEFAULT 'live';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS dates_summary TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS form_release_date TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS application_deadline TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS vacancy_count TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS pattern_summary TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS total_marks TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS negative_marking TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS syllabus_summary TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS syllabus_pdf_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS status_detail TEXT NOT NULL DEFAULT 'TBA';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS last_verified_date TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS duration_minutes INTEGER NOT NULL DEFAULT 150;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS pyq_years TEXT NOT NULL DEFAULT '';
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS syllabus JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- 3. CURRENT AFFAIRS TABLE
CREATE TABLE IF NOT EXISTS public.current_affairs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  title_hi TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'State Policy',
  date TEXT NOT NULL,
  read_time TEXT NOT NULL DEFAULT '3 min read',
  image_url TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  summary_hi TEXT NOT NULL DEFAULT '',
  full_content JSONB NOT NULL DEFAULT '[]'::jsonb,
  full_content_hi JSONB NOT NULL DEFAULT '[]'::jsonb,
  exam_relevance TEXT NOT NULL DEFAULT '',
  key_facts JSONB NOT NULL DEFAULT '[]'::jsonb,
  mcqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  ai_generated BOOLEAN NOT NULL DEFAULT FALSE,
  is_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.current_affairs ADD COLUMN IF NOT EXISTS mcqs JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.current_affairs ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'draft';
ALTER TABLE public.current_affairs ADD COLUMN IF NOT EXISTS ai_generated BOOLEAN NOT NULL DEFAULT FALSE;

-- 4. TEST ATTEMPTS TABLE
CREATE TABLE IF NOT EXISTS public.test_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL DEFAULT '',
  user_city TEXT NOT NULL DEFAULT 'Jaipur',
  test_id TEXT NOT NULL,
  exam_id TEXT NOT NULL,
  exam_code TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('OMR', 'CBT')),
  score_percent NUMERIC NOT NULL,
  correct INTEGER NOT NULL,
  total INTEGER NOT NULL,
  missed_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. WEBSITE SETTINGS TABLE (Single Global Row id = 1)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_name TEXT NOT NULL DEFAULT 'MaruLakshya',
  tagline TEXT NOT NULL DEFAULT 'Rajasthan ke Har Sarkari Exam ki Taiyari, Ek Hi Jagah',
  logo_url TEXT NOT NULL DEFAULT '',
  favicon_url TEXT NOT NULL DEFAULT '',
  hero_headline TEXT NOT NULL DEFAULT 'Rajasthan ke Har Sarkari Exam ki Taiyari, Ek Hi Jagah',
  hero_subheadline TEXT NOT NULL DEFAULT 'Verified RPSC & RSSB exam schedules, bilingual Hindi & English CBT mock tests, PYQ archives, daily state current affairs, and an AI Doubt Solver built for Rajasthan aspirants.',
  support_email TEXT NOT NULL DEFAULT 'support@marulakshya.in',
  support_phone TEXT NOT NULL DEFAULT '',
  whatsapp_number TEXT NOT NULL DEFAULT '',
  office_address TEXT NOT NULL DEFAULT 'Jaipur, Rajasthan',
  telegram_url TEXT NOT NULL DEFAULT '',
  youtube_url TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT '',
  social_x_url TEXT NOT NULL DEFAULT '',
  footer_about TEXT NOT NULL DEFAULT 'Dedicated Rajasthan competitive exam preparation portal for RPSC & RSSB / RSMSSB aspirants.',
  copyright_text TEXT NOT NULL DEFAULT '© 2026 MaruLakshya. All rights reserved.',
  privacy_policy_url TEXT NOT NULL DEFAULT '#privacy-policy',
  terms_url TEXT NOT NULL DEFAULT '#terms-and-conditions',
  refund_policy_url TEXT NOT NULL DEFAULT '#refund-policy',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.site_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 6. PLANS TABLE
CREATE TABLE IF NOT EXISTS public.plans (
  id TEXT PRIMARY KEY CHECK (id IN ('free', 'single', 'bundle')),
  name TEXT NOT NULL,
  audience TEXT NOT NULL DEFAULT '',
  price_inr INTEGER NOT NULL DEFAULT 0 CHECK (price_inr >= 0),
  cadence TEXT NOT NULL DEFAULT 'Free Forever',
  description TEXT NOT NULL DEFAULT '',
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  cta_label TEXT NOT NULL DEFAULT 'Select Plan',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe ALTER migrations for legacy plans table
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS audience TEXT NOT NULL DEFAULT '';
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS price_inr INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS cadence TEXT NOT NULL DEFAULT 'Free Forever';
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT '';
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS highlights JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS cta_label TEXT NOT NULL DEFAULT 'Select Plan';
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'plans' AND column_name = 'price'
  ) THEN
    ALTER TABLE public.plans ALTER COLUMN price DROP NOT NULL;
    ALTER TABLE public.plans ALTER COLUMN price SET DEFAULT 0;
    UPDATE public.plans
    SET price_inr = COALESCE(price::integer, 0)
    WHERE COALESCE(price_inr, 0) = 0 AND price IS NOT NULL;
  END IF;
END $$;

INSERT INTO public.plans (id, name, audience, price_inr, cadence, description, highlights, cta_label, featured)
VALUES
  (
    'free',
    'Free Tier',
    'For getting started with Rajasthan exams',
    0,
    'Free Forever',
    'Access sample bilingual mock tests, PYQ previews, and daily Rajasthan current affairs.',
    '["Free Bilingual Sample Mock Tests","Official PYQ Practice Previews","Daily Rajasthan Current Affairs Digest","Live CBT Score & Solution Review"]'::jsonb,
    'Start Free',
    FALSE
  ),
  (
    'single',
    'Single Exam Access',
    'For focused aspirants targeting 1 exam',
    499,
    'Editable in Admin',
    'Complete CBT test series, solved PYQ archive, syllabus tracker, and AI Doubt Solver for one target exam.',
    '["Full Bilingual Test Series for 1 Exam","Solved RPSC / RSSB PYQ Vault","AI Doubt Solver (Hindi & English)","Structured Syllabus & PDF Notes"]'::jsonb,
    'Choose Single Exam',
    FALSE
  ),
  (
    'bundle',
    'All Exams Bundle',
    'For multi-exam Rajasthan aspirants',
    999,
    'Editable in Admin',
    'Complete access across all RPSC and RSSB/RSMSSB exam categories, test series, and study archives.',
    '["All 15+ RPSC & RSSB Exam Categories","Complete Solved PYQ Vault","Bilingual AI Doubt Solver","All Syllabus Compendiums & Digests"]'::jsonb,
    'Unlock All Exams',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

-- 7. COUPONS & CREATOR PROMO CODES TABLE
CREATE TABLE IF NOT EXISTS public.coupons (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  discount_type TEXT NOT NULL DEFAULT 'percentage' CHECK (discount_type IN ('flat', 'percentage')),
  discount_value INTEGER NOT NULL DEFAULT 10 CHECK (discount_value >= 0),
  applicable_plan TEXT NOT NULL DEFAULT 'All Plans',
  creator_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  creator_name TEXT NOT NULL DEFAULT '',
  used_count INTEGER NOT NULL DEFAULT 0 CHECK (used_count >= 0),
  max_redemptions INTEGER NOT NULL DEFAULT 100 CHECK (max_redemptions >= 1),
  expires_at TIMESTAMPTZ,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  is_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safely rename legacy is_active -> active and migrate columns on existing coupons table
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'coupons' AND column_name = 'is_active'
  ) AND NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'coupons' AND column_name = 'active'
  ) THEN
    ALTER TABLE public.coupons RENAME COLUMN is_active TO active;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'coupons' AND column_name = 'is_active'
  ) AND EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'coupons' AND column_name = 'active'
  ) THEN
    ALTER TABLE public.coupons ALTER COLUMN is_active DROP NOT NULL;
    UPDATE public.coupons SET active = COALESCE(active, is_active, TRUE);
  END IF;
END $$;

ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS code TEXT;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS discount_type TEXT NOT NULL DEFAULT 'percentage';
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS discount_value INTEGER NOT NULL DEFAULT 10;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS applicable_plan TEXT NOT NULL DEFAULT 'All Plans';
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS creator_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS creator_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS used_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS max_redemptions INTEGER NOT NULL DEFAULT 100;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS active BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS is_sample BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

DO $$
DECLARE
  legacy_col TEXT;
BEGIN
  FOREACH legacy_col IN ARRAY ARRAY['discount_percent', 'uses', 'max_uses', 'expiry'] LOOP
    IF EXISTS (
      SELECT 1
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'coupons' AND column_name = legacy_col
    ) THEN
      EXECUTE format('ALTER TABLE public.coupons ALTER COLUMN %I DROP NOT NULL', legacy_col);
    END IF;
  END LOOP;
END $$;

-- 8. ORDERS TABLE (Razorpay Checkout & Fulfillment)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL DEFAULT '',
  user_email TEXT NOT NULL DEFAULT '',
  plan_id TEXT NOT NULL CHECK (plan_id IN ('free', 'single', 'bundle')),
  plan_name TEXT NOT NULL,
  idempotency_key TEXT NOT NULL UNIQUE,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  original_amount INTEGER NOT NULL DEFAULT 0 CHECK (original_amount >= 0),
  discount_amount INTEGER NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
  wallet_applied INTEGER NOT NULL DEFAULT 0 CHECK (wallet_applied >= 0),
  final_amount INTEGER NOT NULL DEFAULT 0 CHECK (final_amount >= 0),
  coupon_code TEXT,
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed', 'refunded')),
  payment_method TEXT NOT NULL DEFAULT 'razorpay',
  receipt_number TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);

-- Safe ALTER migrations for existing orders table
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS user_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS user_email TEXT NOT NULL DEFAULT '';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS plan_id TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS plan_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS idempotency_key TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS razorpay_order_id TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS razorpay_payment_id TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS original_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS discount_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS wallet_applied INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS final_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS coupon_code TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'created';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_method TEXT NOT NULL DEFAULT 'razorpay';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS receipt_number TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS paid_at TIMESTAMPTZ;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'orders' AND column_name = 'amount'
  ) THEN
    ALTER TABLE public.orders ALTER COLUMN amount DROP NOT NULL;
    ALTER TABLE public.orders ALTER COLUMN amount SET DEFAULT 0;
  END IF;
END $$;

-- 9. WALLET TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.wallet_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('credit', 'debit')),
  amount INTEGER NOT NULL DEFAULT 0 CHECK (amount >= 0),
  points INTEGER NOT NULL DEFAULT 0,
  reason TEXT NOT NULL,
  reference_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe ALTER migrations for existing wallet_transactions table
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS type TEXT NOT NULL DEFAULT 'credit';
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS points INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS reason TEXT NOT NULL DEFAULT '';
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS reference_id TEXT;
ALTER TABLE public.wallet_transactions ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- 10. CREATOR COMMISSIONS LEDGER TABLE
CREATE TABLE IF NOT EXISTS public.creator_commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  creator_name TEXT NOT NULL DEFAULT '',
  coupon_code TEXT NOT NULL,
  order_id UUID NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE CASCADE,
  buyer_user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  buyer_name TEXT NOT NULL DEFAULT '',
  order_amount INTEGER NOT NULL CHECK (order_amount >= 0),
  commission_rate NUMERIC NOT NULL DEFAULT 0.15,
  commission_amount INTEGER NOT NULL CHECK (commission_amount >= 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'void')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe ALTER migrations for existing creator_commissions table
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS creator_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS creator_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS coupon_code TEXT NOT NULL DEFAULT '';
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE;
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS buyer_user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS buyer_name TEXT NOT NULL DEFAULT '';
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS order_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS commission_rate NUMERIC NOT NULL DEFAULT 0.15;
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS commission_amount INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE public.creator_commissions ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Helper function to check admin role safely
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Safe helper to increment referral link click count from ?ref=CODE visits
CREATE OR REPLACE FUNCTION public.increment_referral_click(ref_code TEXT)
RETURNS VOID AS $$
  UPDATE public.profiles
  SET referral_clicks = COALESCE(referral_clicks, 0) + 1
  WHERE UPPER(referral_code) = UPPER(TRIM(ref_code));
$$ LANGUAGE sql SECURITY DEFINER;

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.current_affairs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_commissions ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
DROP POLICY IF EXISTS "Users read own profile or admin reads all" ON public.profiles;
CREATE POLICY "Users read own profile or admin reads all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Users insert own student profile" ON public.profiles;
CREATE POLICY "Users insert own student profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id AND role = 'student');

DROP POLICY IF EXISTS "Users update own profile without escalating role" ON public.profiles;
CREATE POLICY "Users update own profile without escalating role"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    public.is_admin()
    OR (auth.uid() = id AND role = 'student')
  );

-- Exams Policies
DROP POLICY IF EXISTS "Public read exams" ON public.exams;
CREATE POLICY "Public read exams"
  ON public.exams FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admin manage exams" ON public.exams;
CREATE POLICY "Admin manage exams"
  ON public.exams FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Current Affairs Policies
DROP POLICY IF EXISTS "Public read published current affairs or admin reads all" ON public.current_affairs;
CREATE POLICY "Public read published current affairs or admin reads all"
  ON public.current_affairs FOR SELECT
  USING (status = 'published' OR public.is_admin());

DROP POLICY IF EXISTS "Admin manage current affairs" ON public.current_affairs;
CREATE POLICY "Admin manage current affairs"
  ON public.current_affairs FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Test Attempts Policies
DROP POLICY IF EXISTS "Authenticated users read leaderboard attempts" ON public.test_attempts;
CREATE POLICY "Authenticated users read leaderboard attempts"
  ON public.test_attempts FOR SELECT
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Users insert own test attempts" ON public.test_attempts;
CREATE POLICY "Users insert own test attempts"
  ON public.test_attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Site Settings Policies
DROP POLICY IF EXISTS "Public read site settings" ON public.site_settings;
CREATE POLICY "Public read site settings"
  ON public.site_settings FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admin update site settings" ON public.site_settings;
CREATE POLICY "Admin update site settings"
  ON public.site_settings FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Plans Policies
DROP POLICY IF EXISTS "Public read plans" ON public.plans;
CREATE POLICY "Public read plans"
  ON public.plans FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admin manage plans" ON public.plans;
CREATE POLICY "Admin manage plans"
  ON public.plans FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Coupons Policies
DROP POLICY IF EXISTS "Authenticated users read active coupons or admin reads all" ON public.coupons;
CREATE POLICY "Authenticated users read active coupons or admin reads all"
  ON public.coupons FOR SELECT
  USING (active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admin manage coupons" ON public.coupons;
CREATE POLICY "Admin manage coupons"
  ON public.coupons FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Orders Policies
DROP POLICY IF EXISTS "Users read own orders or admin reads all" ON public.orders;
CREATE POLICY "Users read own orders or admin reads all"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users insert own orders" ON public.orders;
CREATE POLICY "Users insert own orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users update own zero-pay orders or admin manages all" ON public.orders;
CREATE POLICY "Users update own zero-pay orders or admin manages all"
  ON public.orders FOR UPDATE
  USING (public.is_admin() OR (auth.uid() = user_id AND status = 'created' AND final_amount = 0))
  WITH CHECK (public.is_admin() OR (auth.uid() = user_id AND final_amount = 0));

-- Wallet Transactions Policies
DROP POLICY IF EXISTS "Users read own wallet transactions or admin reads all" ON public.wallet_transactions;
CREATE POLICY "Users read own wallet transactions or admin reads all"
  ON public.wallet_transactions FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users insert own wallet debits or admin manages all" ON public.wallet_transactions;
CREATE POLICY "Users insert own wallet debits or admin manages all"
  ON public.wallet_transactions FOR INSERT
  WITH CHECK (public.is_admin() OR (auth.uid() = user_id AND type = 'debit'));

-- Creator Commissions Policies
DROP POLICY IF EXISTS "Creators read own commissions or admin reads all" ON public.creator_commissions;
CREATE POLICY "Creators read own commissions or admin reads all"
  ON public.creator_commissions FOR SELECT
  USING (auth.uid() = creator_user_id OR public.is_admin());

DROP POLICY IF EXISTS "Authenticated users insert valid commission or admin manages all" ON public.creator_commissions;
CREATE POLICY "Authenticated users insert valid commission or admin manages all"
  ON public.creator_commissions FOR INSERT
  WITH CHECK (
    public.is_admin()
    OR (auth.uid() = buyer_user_id AND creator_user_id IS DISTINCT FROM auth.uid() AND order_amount > 0 AND status = 'pending')
  );

DROP POLICY IF EXISTS "Admin update commissions" ON public.creator_commissions;
CREATE POLICY "Admin update commissions"
  ON public.creator_commissions FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- =============================================================================
-- Explicit PostgreSQL GRANTs (Fixes: "permission denied for table orders")
-- Ensures service_role (server API), authenticated, and anon roles have access
-- governed by Row Level Security (RLS) policies above.
-- =============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL PRIVILEGES ON TABLE
  public.profiles,
  public.exams,
  public.current_affairs,
  public.test_attempts,
  public.site_settings,
  public.plans,
  public.coupons,
  public.orders,
  public.wallet_transactions,
  public.creator_commissions
TO service_role;

GRANT SELECT ON TABLE
  public.exams,
  public.current_affairs,
  public.site_settings,
  public.plans
TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.profiles,
  public.exams,
  public.current_affairs,
  public.test_attempts,
  public.site_settings,
  public.plans,
  public.coupons,
  public.orders,
  public.wallet_transactions,
  public.creator_commissions
TO authenticated;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.increment_referral_click(TEXT) TO anon, authenticated, service_role;

-- Refresh PostgREST schema cache so newly added columns work immediately
NOTIFY pgrst, 'reload schema';


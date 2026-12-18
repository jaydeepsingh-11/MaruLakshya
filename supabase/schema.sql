-- MaruLakshya Supabase Database Schema & Row Level Security
-- Run this SQL once in your Supabase Project -> SQL Editor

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
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

-- Helper function to check admin role safely
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.current_affairs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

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

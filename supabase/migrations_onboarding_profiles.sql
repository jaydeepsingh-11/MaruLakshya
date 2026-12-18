-- =============================================================================
-- MaruLakshya — Onboarding Profile Fields & Live Exam Toggle Migration
-- Safe & Fully Idempotent (PostgreSQL / Supabase)
-- Run once in: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =============================================================================

-- 1. Extend public.profiles with new signup onboarding fields
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS gender TEXT CHECK (gender IN ('Male', 'Female', 'Other') OR gender IS NULL);
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS location TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS age INTEGER CHECK (age IS NULL OR (age >= 15 AND age <= 60));
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS target_exams TEXT[] NOT NULL DEFAULT '{}'::text[];
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS target_year INTEGER DEFAULT 2026;

-- Safe constraint enforcement: maximum 2 target exams per user
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'profiles_target_exams_max_2'
      AND conrelid = 'public.profiles'::regclass
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_target_exams_max_2
      CHECK (COALESCE(array_length(target_exams, 1), 0) <= 2);
  END IF;
END $$;

-- Backfill location from legacy city column if empty
UPDATE public.profiles
SET location = city
WHERE (location IS NULL OR TRIM(location) = '')
  AND city IS NOT NULL
  AND TRIM(city) <> '';

-- Backfill target_exams from active_exam_id if empty
UPDATE public.profiles
SET target_exams = ARRAY[active_exam_id]
WHERE COALESCE(array_length(target_exams, 1), 0) = 0
  AND active_exam_id IS NOT NULL
  AND TRIM(active_exam_id) <> '';

-- 2. Extend public.exams with admin live/active flags
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS is_live BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

-- Ensure CET Graduate 2026 is marked live & active if present
UPDATE public.exams
SET is_live = TRUE, is_active = TRUE
WHERE id = 'cet-graduate-2026';

-- 3. Ensure RLS policies allow new users to insert & update their own profile cleanly
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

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

-- 4. Explicit GRANTs so signup & admin updates never hit "permission denied"
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON TABLE public.exams TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.profiles TO authenticated;
GRANT ALL PRIVILEGES ON TABLE public.profiles, public.exams TO service_role;

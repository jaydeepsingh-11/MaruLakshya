-- =============================================================================
-- MaruLakshya — #1 Priority Exam Seed: Rajasthan CET (Graduate Level) 2026
-- Strictly Supabase (PostgreSQL) • Safe & Completely Idempotent
-- Run once in: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. EXAMS TABLE (Safe extension of existing public.exams)
-- -----------------------------------------------------------------------------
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

-- Add CET 2026 & Priority Exam metadata columns safely if missing
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS slug TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS name_en TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS name_hi TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS advt_no TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS advt_date DATE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS latest_notice_date DATE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS last_verified_at DATE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS status_badge TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS qualification TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS score_validity TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS official_portal TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS sso_portal TEXT;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS is_priority BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS countdown_target TIMESTAMPTZ;
ALTER TABLE public.exams ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Ensure unique slug when populated
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE schemaname = 'public' AND indexname = 'idx_exams_slug_unique'
  ) THEN
    CREATE UNIQUE INDEX idx_exams_slug_unique
      ON public.exams (slug)
      WHERE slug IS NOT NULL;
  END IF;
END $$;

-- Upsert #1 Priority Exam: Rajasthan CET (Graduate Level) 2026
INSERT INTO public.exams (
  id,
  slug,
  code,
  title,
  title_hi,
  name_en,
  name_hi,
  board_category,
  conducting_body,
  category,
  mode,
  advt_no,
  advt_date,
  latest_notice_date,
  last_verified_at,
  last_verified_date,
  status,
  status_badge,
  status_detail,
  qualification,
  score_validity,
  official_website_url,
  official_portal,
  sso_portal,
  is_priority,
  countdown_target,
  dates_summary,
  form_release_date,
  application_deadline,
  vacancy_count,
  pattern_summary,
  total_marks,
  negative_marking,
  syllabus_summary,
  duration_minutes,
  pyq_years,
  syllabus,
  updated_at
)
VALUES (
  'cet-graduate-2026',
  'rajasthan-cet-graduate-2026',
  'CET-Grad',
  'Rajasthan CET (Graduate Level) 2026',
  'समान पात्रता परीक्षा (CET - स्नातक स्तर) 2026',
  'Rajasthan CET (Graduate Level) 2026',
  'समान पात्रता परीक्षा (CET - स्नातक स्तर) 2026',
  'RSSB / RSMSSB',
  'RSSB',
  'graduation',
  'OMR',
  '09/2026',
  '2026-07-01',
  '2026-12-16',
  '2026-12-18',
  '18 Dec 2026',
  'Upcoming',
  'Exam Scheduled',
  'Exam Scheduled',
  'Graduation (Snatak) or equivalent',
  '1 Year',
  'https://rssb.rajasthan.gov.in',
  'https://rssb.rajasthan.gov.in',
  'https://recruitment.rajasthan.gov.in',
  TRUE,
  '2027-01-16T09:00:00+05:30',
  'Exam: 16, 17 & 18 Jan 2027 (5 Shifts) | Admit Card: ~7 days before (Jan 2027)',
  '01 Jul 2026 (Advt 09/2026)',
  'Closed (Refer RSSB Notice)',
  'Common Eligibility for 6+ Posts',
  'Offline OMR MCQ • 150 Qs | 300 Marks (2/Q) | 180 min + 10 min Option E | 1/3 Negative',
  '300 Marks (150 Qs × 2)',
  '1/3 Negative (0.333 / Q) • 5th Option (E) Mandatory',
  '9 Modules: India & Rajasthan History/Art & Culture, Geography, Polity & Admin, Economy, Science & Tech, Reasoning & Maths, Hindi & English (12th Level), Basic Computer, Current Affairs.',
  180,
  'CET Grad 2023, 2024 & 2025 Solved Archive',
  '[
    {"moduleCode":"CET-G-01","unitTitle":"India & Rajasthan History, Art & Culture","unitTitleHi":"भारत एवं राजस्थान का इतिहास, कला एवं संस्कृति","expectedQuestions":"25-30 Qs","weightage":"25-30 Qs","priority":"High","topics":["Indian National Movement & 1857 Revolt","Mewar, Marwar, Amer & Chauhan Dynasties","Forts, Palaces, Temples & Stepwells of Rajasthan","Folk Dances, Music, Paintings, Fairs & Festivals","Saints, Poets, Rajasthani Dialects & Literature","Integration of Rajasthan & Praja Mandal Movement"]},
    {"moduleCode":"CET-G-02","unitTitle":"India & Rajasthan Geography","unitTitleHi":"भारत एवं राजस्थान का भूगोल","expectedQuestions":"20-25 Qs","weightage":"20-25 Qs","priority":"High","topics":["Physical Divisions of India & Rajasthan (Aravalli, Thar, Plains)","Drainage System, Lakes, Dams & River Valley Projects","Climate, Monsoon, Soils & Natural Vegetation","Wildlife Sanctuaries, Tiger Reserves & National Parks","Minerals, Energy Resources (Solar/Wind) & Industries","Population, Census Trends & Transport Corridors"]},
    {"moduleCode":"CET-G-03","unitTitle":"Indian Polity & Rajasthan Administrative System","unitTitleHi":"भारतीय राजव्यवस्था एवं राजस्थान प्रशासनिक व्यवस्था","expectedQuestions":"15-20 Qs","weightage":"15-20 Qs","priority":"High","topics":["Constitutional Framework, Preamble, FRs & DPSPs","Union Executive, Parliament & Supreme Court","Governor, Chief Minister, Council of Ministers & Assembly","Rajasthan High Court, RPSC, State EC & Lokayukta","Panchayati Raj (73rd Amendment) & Urban Local Bodies","District Administration, Collector & Citizen Charters"]},
    {"moduleCode":"CET-G-04","unitTitle":"Economy of India & Rajasthan","unitTitleHi":"भारत एवं राजस्थान की अर्थव्यवस्था","expectedQuestions":"10-15 Qs","weightage":"10-15 Qs","priority":"Medium","topics":["National Income, Budget, Fiscal Policy & GST","Banking, RBI Monetary Policy & Financial Inclusion","Agriculture, Major Crops, Irrigation & Animal Husbandry","Rajasthan Economic Survey Highlights & Flagship Schemes","Industrial Development, RIICO, MSMEs & Tourism Economy","Poverty, Unemployment & Welfare Programmes"]},
    {"moduleCode":"CET-G-05","unitTitle":"Science & Technology","unitTitleHi":"विज्ञान एवं प्रौद्योगिकी","expectedQuestions":"10-15 Qs","weightage":"10-15 Qs","priority":"Medium","topics":["Physical & Chemical Changes, Acids/Bases & Metals","Light, Electricity, Human Body Systems & Nutrition","Communicable Diseases, Vaccines & Public Health","Space Technology (ISRO), Defence & IT Initiatives","Biotechnology, Environment, Biodiversity & Climate Change"]},
    {"moduleCode":"CET-G-06","unitTitle":"Reasoning & Mental Ability / Maths","unitTitleHi":"तर्कशक्ति, मानसिक योग्यता एवं गणित","expectedQuestions":"20-25 Qs","weightage":"20-25 Qs","priority":"High","topics":["Number Series, Coding-Decoding & Blood Relations","Direction Sense, Seating Arrangement & Syllogism","Data Interpretation, Venn Diagrams & Clock/Calendar","Percentage, Profit-Loss, SI/CI & Ratio-Proportion","Time-Work, Speed-Distance, Average & Mensuration (2D/3D)"]},
    {"moduleCode":"CET-G-07","unitTitle":"General Hindi & General English - 12th Level","unitTitleHi":"सामान्य हिंदी एवं सामान्य अंग्रेजी (12वीं स्तर)","expectedQuestions":"20-22 Qs","weightage":"20-22 Qs","priority":"Medium-High","topics":["संधि, समास, उपसर्ग, प्रत्यय, पर्यायवाची व विलोम शब्द","शब्द शुद्धि, वाक्य शुद्धि, मुहावरे, लोकोक्तियाँ व कार्यालयी पत्र","English Tenses, Voice, Narration & Articles/Determiners","Prepositions, Subject-Verb Agreement & Error Spotting","Synonyms, Antonyms, Idioms & Passage Comprehension"]},
    {"moduleCode":"CET-G-08","unitTitle":"Basic Computer Knowledge","unitTitleHi":"बुनियादी कंप्यूटर ज्ञान","expectedQuestions":"8-10 Qs","weightage":"8-10 Qs","priority":"Scoring","topics":["Computer Characteristics, Hardware, Input/Output & Memory","Operating Systems (Windows) & File Management","MS Office: Word, Excel (Formulas/Charts) & PowerPoint","Internet, Web Browsers, Email & Cyber Security Basics","Networking Concepts (LAN/WAN), Protocols & Digital India"]},
    {"moduleCode":"CET-G-09","unitTitle":"Current Affairs","unitTitleHi":"समसामयिक घटनाक्रम (राजस्थान, भारत एवं विश्व)","expectedQuestions":"10-15 Qs","weightage":"10-15 Qs","priority":"High","topics":["Major Rajasthan State Schemes, Bills & Cabinet Decisions","National & International Summits, Reports & Indices","Sports Events, Awards, Appointments & Books","Rajasthan Budget 2026-27 & Energy/Infra Projects","Science/Space Missions & Defence Exercises"]}
  ]'::jsonb,
  NOW()
)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  code = EXCLUDED.code,
  title = EXCLUDED.title,
  title_hi = EXCLUDED.title_hi,
  name_en = EXCLUDED.name_en,
  name_hi = EXCLUDED.name_hi,
  board_category = EXCLUDED.board_category,
  conducting_body = EXCLUDED.conducting_body,
  category = EXCLUDED.category,
  mode = EXCLUDED.mode,
  advt_no = EXCLUDED.advt_no,
  advt_date = EXCLUDED.advt_date,
  latest_notice_date = EXCLUDED.latest_notice_date,
  last_verified_at = EXCLUDED.last_verified_at,
  last_verified_date = EXCLUDED.last_verified_date,
  status = EXCLUDED.status,
  status_badge = EXCLUDED.status_badge,
  status_detail = EXCLUDED.status_detail,
  qualification = EXCLUDED.qualification,
  score_validity = EXCLUDED.score_validity,
  official_website_url = EXCLUDED.official_website_url,
  official_portal = EXCLUDED.official_portal,
  sso_portal = EXCLUDED.sso_portal,
  is_priority = EXCLUDED.is_priority,
  countdown_target = EXCLUDED.countdown_target,
  dates_summary = EXCLUDED.dates_summary,
  form_release_date = EXCLUDED.form_release_date,
  application_deadline = EXCLUDED.application_deadline,
  vacancy_count = EXCLUDED.vacancy_count,
  pattern_summary = EXCLUDED.pattern_summary,
  total_marks = EXCLUDED.total_marks,
  negative_marking = EXCLUDED.negative_marking,
  syllabus_summary = EXCLUDED.syllabus_summary,
  duration_minutes = EXCLUDED.duration_minutes,
  pyq_years = EXCLUDED.pyq_years,
  syllabus = EXCLUDED.syllabus,
  updated_at = NOW();

-- -----------------------------------------------------------------------------
-- 2. SYLLABUS MODULES TABLE (exam_modules / syllabus_modules)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.syllabus_modules (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  module_code TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL DEFAULT '',
  expected_questions TEXT NOT NULL DEFAULT '',
  priority TEXT NOT NULL DEFAULT 'Medium',
  sort_order INTEGER NOT NULL DEFAULT 1,
  sub_topics JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.syllabus_modules ADD COLUMN IF NOT EXISTS title_hi TEXT NOT NULL DEFAULT '';
ALTER TABLE public.syllabus_modules ADD COLUMN IF NOT EXISTS expected_questions TEXT NOT NULL DEFAULT '';
ALTER TABLE public.syllabus_modules ADD COLUMN IF NOT EXISTS priority TEXT NOT NULL DEFAULT 'Medium';
ALTER TABLE public.syllabus_modules ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 1;
ALTER TABLE public.syllabus_modules ADD COLUMN IF NOT EXISTS sub_topics JSONB NOT NULL DEFAULT '[]'::jsonb;

INSERT INTO public.syllabus_modules (
  id, exam_id, module_code, title_en, title_hi, expected_questions, priority, sort_order, sub_topics
)
VALUES
  ('cet-g-01', 'cet-graduate-2026', 'CET-G-01', 'India & Rajasthan History, Art & Culture', 'भारत एवं राजस्थान का इतिहास, कला एवं संस्कृति', '25-30 Qs', 'High', 1, '["Indian National Movement & 1857 Revolt","Mewar, Marwar, Amer & Chauhan Dynasties","Forts, Palaces, Temples & Stepwells of Rajasthan","Folk Dances, Music, Paintings, Fairs & Festivals","Saints, Poets, Rajasthani Dialects & Literature","Integration of Rajasthan & Praja Mandal Movement"]'::jsonb),
  ('cet-g-02', 'cet-graduate-2026', 'CET-G-02', 'India & Rajasthan Geography', 'भारत एवं राजस्थान का भूगोल', '20-25 Qs', 'High', 2, '["Physical Divisions of India & Rajasthan (Aravalli, Thar, Plains)","Drainage System, Lakes, Dams & River Valley Projects","Climate, Monsoon, Soils & Natural Vegetation","Wildlife Sanctuaries, Tiger Reserves & National Parks","Minerals, Energy Resources (Solar/Wind) & Industries","Population, Census Trends & Transport Corridors"]'::jsonb),
  ('cet-g-03', 'cet-graduate-2026', 'CET-G-03', 'Indian Polity & Rajasthan Administrative System', 'भारतीय राजव्यवस्था एवं राजस्थान प्रशासनिक व्यवस्था', '15-20 Qs', 'High', 3, '["Constitutional Framework, Preamble, FRs & DPSPs","Union Executive, Parliament & Supreme Court","Governor, Chief Minister, Council of Ministers & Assembly","Rajasthan High Court, RPSC, State EC & Lokayukta","Panchayati Raj (73rd Amendment) & Urban Local Bodies","District Administration, Collector & Citizen Charters"]'::jsonb),
  ('cet-g-04', 'cet-graduate-2026', 'CET-G-04', 'Economy of India & Rajasthan', 'भारत एवं राजस्थान की अर्थव्यवस्था', '10-15 Qs', 'Medium', 4, '["National Income, Budget, Fiscal Policy & GST","Banking, RBI Monetary Policy & Financial Inclusion","Agriculture, Major Crops, Irrigation & Animal Husbandry","Rajasthan Economic Survey Highlights & Flagship Schemes","Industrial Development, RIICO, MSMEs & Tourism Economy","Poverty, Unemployment & Welfare Programmes"]'::jsonb),
  ('cet-g-05', 'cet-graduate-2026', 'CET-G-05', 'Science & Technology', 'विज्ञान एवं प्रौद्योगिकी', '10-15 Qs', 'Medium', 5, '["Physical & Chemical Changes, Acids/Bases & Metals","Light, Electricity, Human Body Systems & Nutrition","Communicable Diseases, Vaccines & Public Health","Space Technology (ISRO), Defence & IT Initiatives","Biotechnology, Environment, Biodiversity & Climate Change"]'::jsonb),
  ('cet-g-06', 'cet-graduate-2026', 'CET-G-06', 'Reasoning & Mental Ability / Maths', 'तर्कशक्ति, मानसिक योग्यता एवं गणित', '20-25 Qs', 'High', 6, '["Number Series, Coding-Decoding & Blood Relations","Direction Sense, Seating Arrangement & Syllogism","Data Interpretation, Venn Diagrams & Clock/Calendar","Percentage, Profit-Loss, SI/CI & Ratio-Proportion","Time-Work, Speed-Distance, Average & Mensuration (2D/3D)"]'::jsonb),
  ('cet-g-07', 'cet-graduate-2026', 'CET-G-07', 'General Hindi & General English - 12th Level', 'सामान्य हिंदी एवं सामान्य अंग्रेजी (12वीं स्तर)', '20-22 Qs', 'Medium-High', 7, '["संधि, समास, उपसर्ग, प्रत्यय, पर्यायवाची व विलोम शब्द","शब्द शुद्धि, वाक्य शुद्धि, मुहावरे, लोकोक्तियाँ व कार्यालयी पत्र","English Tenses, Voice, Narration & Articles/Determiners","Prepositions, Subject-Verb Agreement & Error Spotting","Synonyms, Antonyms, Idioms & Passage Comprehension"]'::jsonb),
  ('cet-g-08', 'cet-graduate-2026', 'CET-G-08', 'Basic Computer Knowledge', 'बुनियादी कंप्यूटर ज्ञान', '8-10 Qs', 'Scoring', 8, '["Computer Characteristics, Hardware, Input/Output & Memory","Operating Systems (Windows) & File Management","MS Office: Word, Excel (Formulas/Charts) & PowerPoint","Internet, Web Browsers, Email & Cyber Security Basics","Networking Concepts (LAN/WAN), Protocols & Digital India"]'::jsonb),
  ('cet-g-09', 'cet-graduate-2026', 'CET-G-09', 'Current Affairs', 'समसामयिक घटनाक्रम (राजस्थान, भारत एवं विश्व)', '10-15 Qs', 'High', 9, '["Major Rajasthan State Schemes, Bills & Cabinet Decisions","National & International Summits, Reports & Indices","Sports Events, Awards, Appointments & Books","Rajasthan Budget 2026-27 & Energy/Infra Projects","Science/Space Missions & Defence Exercises"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  exam_id = EXCLUDED.exam_id,
  module_code = EXCLUDED.module_code,
  title_en = EXCLUDED.title_en,
  title_hi = EXCLUDED.title_hi,
  expected_questions = EXCLUDED.expected_questions,
  priority = EXCLUDED.priority,
  sort_order = EXCLUDED.sort_order,
  sub_topics = EXCLUDED.sub_topics,
  updated_at = NOW();

-- -----------------------------------------------------------------------------
-- 3. EXAM PATTERN TABLE (OMR 5th Option E Rule + Marking Scheme)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.exam_pattern (
  exam_id TEXT PRIMARY KEY REFERENCES public.exams(id) ON DELETE CASCADE,
  exam_mode TEXT NOT NULL DEFAULT 'Offline OMR-Based MCQ',
  total_questions INTEGER NOT NULL DEFAULT 150,
  total_marks INTEGER NOT NULL DEFAULT 300,
  marks_per_question NUMERIC(5,2) NOT NULL DEFAULT 2.00,
  duration_minutes INTEGER NOT NULL DEFAULT 180,
  negative_marking_ratio NUMERIC(6,4) NOT NULL DEFAULT 0.3333,
  negative_marking_label TEXT NOT NULL DEFAULT '1/3 negative marking (0.333)',
  fifth_option_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  fifth_option_extra_minutes INTEGER NOT NULL DEFAULT 10,
  blank_disqualification_percent INTEGER NOT NULL DEFAULT 10,
  notes TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.exam_pattern (
  exam_id, exam_mode, total_questions, total_marks, marks_per_question,
  duration_minutes, negative_marking_ratio, negative_marking_label,
  fifth_option_enabled, fifth_option_extra_minutes, blank_disqualification_percent, notes
)
VALUES (
  'cet-graduate-2026',
  'Offline OMR-Based MCQ',
  150,
  300,
  2.00,
  180,
  0.3333,
  '1/3 Negative Marking (0.333 per wrong answer)',
  TRUE,
  10,
  10,
  'Mandatory 5th Option (E): Candidates must darken one bubble (A–E) for every question. +10 extra minutes are granted to verify OMR sheets. Leaving more than 10% questions completely blank leads to disqualification.'
)
ON CONFLICT (exam_id) DO UPDATE SET
  exam_mode = EXCLUDED.exam_mode,
  total_questions = EXCLUDED.total_questions,
  total_marks = EXCLUDED.total_marks,
  marks_per_question = EXCLUDED.marks_per_question,
  duration_minutes = EXCLUDED.duration_minutes,
  negative_marking_ratio = EXCLUDED.negative_marking_ratio,
  negative_marking_label = EXCLUDED.negative_marking_label,
  fifth_option_enabled = EXCLUDED.fifth_option_enabled,
  fifth_option_extra_minutes = EXCLUDED.fifth_option_extra_minutes,
  blank_disqualification_percent = EXCLUDED.blank_disqualification_percent,
  notes = EXCLUDED.notes,
  updated_at = NOW();

-- -----------------------------------------------------------------------------
-- 4. EXAM SCHEDULE TABLE (5 Shifts + Admit Card + Answer Key / Result)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.exam_schedule (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL DEFAULT 'shift',
  exam_date DATE,
  date_label TEXT NOT NULL,
  shift_label TEXT NOT NULL,
  time_slot TEXT NOT NULL DEFAULT 'TBA',
  status TEXT NOT NULL DEFAULT 'Scheduled',
  notes TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.exam_schedule (
  id, exam_id, event_type, exam_date, date_label, shift_label, time_slot, status, notes, sort_order
)
VALUES
  ('cet-g-2026-s1', 'cet-graduate-2026', 'shift', '2027-01-16', '16 Jan 2027 (Saturday)', 'Shift 1 (Morning)', '09:00 AM – 12:10 PM', 'Scheduled', 'Includes +10 min for 5th Option (E) verification', 1),
  ('cet-g-2026-s2', 'cet-graduate-2026', 'shift', '2027-01-16', '16 Jan 2027 (Saturday)', 'Shift 2 (Evening)', '03:00 PM – 06:10 PM', 'Scheduled', 'Includes +10 min for 5th Option (E) verification', 2),
  ('cet-g-2026-s3', 'cet-graduate-2026', 'shift', '2027-01-17', '17 Jan 2027 (Sunday)', 'Shift 1 (Morning)', '09:00 AM – 12:10 PM', 'Scheduled', 'Includes +10 min for 5th Option (E) verification', 3),
  ('cet-g-2026-s4', 'cet-graduate-2026', 'shift', '2027-01-17', '17 Jan 2027 (Sunday)', 'Shift 2 (Evening)', '03:00 PM – 06:10 PM', 'Scheduled', 'Includes +10 min for 5th Option (E) verification', 4),
  ('cet-g-2026-s5', 'cet-graduate-2026', 'shift', '2027-01-18', '18 Jan 2027 (Monday)', 'Shift 1 (Morning Only)', '09:00 AM – 12:10 PM', 'Scheduled', 'Final Shift • Includes +10 min Option (E) time', 5),
  ('cet-g-2026-admit', 'cet-graduate-2026', 'milestone', '2027-01-09', 'Jan 2027 (~7 days before)', 'Admit Card Release', 'Via SSO Portal', 'Upcoming', 'Download using SSO ID at recruitment.rajasthan.gov.in', 6),
  ('cet-g-2026-key', 'cet-graduate-2026', 'milestone', NULL, 'TBA', 'Provisional Answer Key', 'rssb.rajasthan.gov.in', 'TBA', 'To be notified post-exam by RSSB', 7),
  ('cet-g-2026-result', 'cet-graduate-2026', 'milestone', NULL, 'TBA', 'CET Scorecard & Result', '1 Year Validity', 'TBA', 'Valid for 1 year from result declaration', 8)
ON CONFLICT (id) DO UPDATE SET
  exam_id = EXCLUDED.exam_id,
  event_type = EXCLUDED.event_type,
  exam_date = EXCLUDED.exam_date,
  date_label = EXCLUDED.date_label,
  shift_label = EXCLUDED.shift_label,
  time_slot = EXCLUDED.time_slot,
  status = EXCLUDED.status,
  notes = EXCLUDED.notes,
  sort_order = EXCLUDED.sort_order,
  updated_at = NOW();

-- -----------------------------------------------------------------------------
-- 5. LINKED RECRUITMENTS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.linked_recruitments (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  post_title TEXT NOT NULL,
  post_title_hi TEXT NOT NULL DEFAULT '',
  department TEXT NOT NULL DEFAULT 'Rajasthan State Services',
  qualification TEXT NOT NULL DEFAULT 'Graduation',
  notes TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.linked_recruitments (
  id, exam_id, post_title, post_title_hi, department, qualification, notes, sort_order
)
VALUES
  ('cet-g-post-patwari', 'cet-graduate-2026', 'Patwari', 'पटवारी', 'Revenue Board, Rajasthan', 'Graduation + Computer Course', 'Key revenue field recruitment under RSSB', 1),
  ('cet-g-post-vdo', 'cet-graduate-2026', 'Village Development Officer (VDO)', 'ग्राम विकास अधिकारी (VDO)', 'Rural Development & Panchayati Raj', 'Graduation + RSCIT/equivalent', 'High-demand district & panchayat cadre post', 2),
  ('cet-g-post-jr-acct', 'cet-graduate-2026', 'Junior Accountant & TRA', 'कनिष्ठ लेखाकार एवं तहसील राजस्व लेखाकार', 'Directorate of Treasuries & Accounts', 'Graduation + Computer Qualification', 'Premier finance & accounts recruitment', 3),
  ('cet-g-post-platoon', 'cet-graduate-2026', 'Platoon Commander', 'प्लाटून कमांडर', 'Home Guard & Civil Defence', 'Graduation + Physical Standards', 'Uniformed supervisory post via CET Graduate score', 4),
  ('cet-g-post-mahila', 'cet-graduate-2026', 'Mahila Supervisor', 'महिला पर्यवेक्षक (अधिकारिता)', 'Women & Child Development Dept.', 'Graduation (Specific streams)', 'State welfare & ICDS supervisory cadre', 5),
  ('cet-g-post-hostel', 'cet-graduate-2026', 'Hostel Superintendent Grade-II', 'छात्रावास अधीक्षक ग्रेड-II', 'Social Justice & Empowerment Dept.', 'Graduation + Computer Course', 'Direct state hostel administration post', 6)
ON CONFLICT (id) DO UPDATE SET
  exam_id = EXCLUDED.exam_id,
  post_title = EXCLUDED.post_title,
  post_title_hi = EXCLUDED.post_title_hi,
  department = EXCLUDED.department,
  qualification = EXCLUDED.qualification,
  notes = EXCLUDED.notes,
  sort_order = EXCLUDED.sort_order,
  updated_at = NOW();

-- -----------------------------------------------------------------------------
-- 6. MOCK TESTS BLUEPRINT TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.mock_tests (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES public.exams(id) ON DELETE CASCADE,
  exam_code TEXT NOT NULL,
  title TEXT NOT NULL,
  title_hi TEXT NOT NULL DEFAULT '',
  test_type TEXT NOT NULL DEFAULT 'mock' CHECK (test_type IN ('mock', 'pyq', 'sectional', 'remedial')),
  questions_count INTEGER NOT NULL DEFAULT 150,
  duration_minutes INTEGER NOT NULL DEFAULT 180,
  total_marks INTEGER NOT NULL DEFAULT 300,
  mode TEXT NOT NULL DEFAULT 'OMR' CHECK (mode IN ('OMR', 'CBT')),
  is_free BOOLEAN NOT NULL DEFAULT FALSE,
  difficulty TEXT NOT NULL DEFAULT 'Moderate',
  status TEXT NOT NULL DEFAULT 'Published',
  blueprint_notes TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.mock_tests (
  id, exam_id, exam_code, title, title_hi, test_type,
  questions_count, duration_minutes, total_marks, mode, is_free, difficulty, status, blueprint_notes
)
VALUES
  ('cet-g-mock-free-1', 'cet-graduate-2026', 'CET-Grad', 'Free Mock Test 1 (Full OMR Simulation)', 'निःशुल्क मॉक टेस्ट 1 (पूर्ण OMR सिमुलेशन)', 'mock', 150, 180, 300, 'OMR', TRUE, 'Moderate', 'Published', 'Free Lead Magnet • 5th Option (E) + 10 extra minutes enabled'),
  ('cet-g-mock-series-2-10', 'cet-graduate-2026', 'CET-Grad', 'Full-Length OMR Series (Tests 2–10)', 'पूर्ण-लंबाई OMR टेस्ट सीरीज़ (टेस्ट 2–10)', 'mock', 150, 180, 300, 'OMR', FALSE, 'Hard', 'Published', '9 full-length RSSB pattern OMR tests with bilingual solutions & rank'),
  ('cet-g-sectional-raj-gk', 'cet-graduate-2026', 'CET-Grad', 'Rajasthan GK Mega Test', 'राजस्थान सामान्य ज्ञान मेगा टेस्ट', 'sectional', 50, 50, 100, 'OMR', FALSE, 'Moderate', 'Published', 'Covers History, Art & Culture, Geography, Polity & Economy of Rajasthan'),
  ('cet-g-sectional-reasoning-maths', 'cet-graduate-2026', 'CET-Grad', 'Reasoning & Maths Sprint', 'तर्कशक्ति एवं गणित स्पीड स्प्रिंट', 'sectional', 30, 35, 60, 'OMR', FALSE, 'Moderate', 'Published', 'High-scoring CET-G-06 aptitude drill with time-per-question review'),
  ('cet-g-sectional-lang-comp', 'cet-graduate-2026', 'CET-Grad', 'Hindi + English + Computer Combo', 'हिंदी + अंग्रेजी + कंप्यूटर कॉम्बो टेस्ट', 'sectional', 30, 30, 60, 'OMR', FALSE, 'Easy', 'Published', 'Quick revision across CET-G-07 & CET-G-08 scoring modules'),
  ('cet-g-remedial-weak-spot', 'cet-graduate-2026', 'CET-Grad', 'Weak Spot Remedial Drill', 'कमज़ोर विषय सुधार अभ्यास ड्रिल', 'remedial', 15, 20, 30, 'OMR', TRUE, 'Moderate', 'Published', 'Targeted 15-question drill generated from missed Error Notebook topics')
ON CONFLICT (id) DO UPDATE SET
  exam_id = EXCLUDED.exam_id,
  exam_code = EXCLUDED.exam_code,
  title = EXCLUDED.title,
  title_hi = EXCLUDED.title_hi,
  test_type = EXCLUDED.test_type,
  questions_count = EXCLUDED.questions_count,
  duration_minutes = EXCLUDED.duration_minutes,
  total_marks = EXCLUDED.total_marks,
  mode = EXCLUDED.mode,
  is_free = EXCLUDED.is_free,
  difficulty = EXCLUDED.difficulty,
  status = EXCLUDED.status,
  blueprint_notes = EXCLUDED.blueprint_notes,
  updated_at = NOW();

-- -----------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (Public Read + Admin Write)
-- -----------------------------------------------------------------------------
ALTER TABLE public.syllabus_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_pattern ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.linked_recruitments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mock_tests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read syllabus_modules" ON public.syllabus_modules;
CREATE POLICY "Public read syllabus_modules" ON public.syllabus_modules FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Admin manage syllabus_modules" ON public.syllabus_modules;
CREATE POLICY "Admin manage syllabus_modules" ON public.syllabus_modules FOR ALL
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Public read exam_pattern" ON public.exam_pattern;
CREATE POLICY "Public read exam_pattern" ON public.exam_pattern FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Admin manage exam_pattern" ON public.exam_pattern;
CREATE POLICY "Admin manage exam_pattern" ON public.exam_pattern FOR ALL
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Public read exam_schedule" ON public.exam_schedule;
CREATE POLICY "Public read exam_schedule" ON public.exam_schedule FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Admin manage exam_schedule" ON public.exam_schedule;
CREATE POLICY "Admin manage exam_schedule" ON public.exam_schedule FOR ALL
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Public read linked_recruitments" ON public.linked_recruitments;
CREATE POLICY "Public read linked_recruitments" ON public.linked_recruitments FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Admin manage linked_recruitments" ON public.linked_recruitments;
CREATE POLICY "Admin manage linked_recruitments" ON public.linked_recruitments FOR ALL
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Public read mock_tests" ON public.mock_tests;
CREATE POLICY "Public read mock_tests" ON public.mock_tests FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Admin manage mock_tests" ON public.mock_tests;
CREATE POLICY "Admin manage mock_tests" ON public.mock_tests FOR ALL
  USING (public.is_admin()) WITH CHECK (public.is_admin());

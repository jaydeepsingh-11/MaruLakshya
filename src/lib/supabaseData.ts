import { supabase, isSupabaseConfigured } from './supabase.js';
import {
  CurrentAffairsArticle,
  CurrentAffairsMcq,
  ExamAttemptMode,
  ExamBoardCategory,
  ExamItem,
  ExamStatusBadge,
  LeaderboardEntry,
  SiteSettings,
  SyllabusUnit,
  TestAttemptRecord,
  UserProfile,
} from '../types';
import { DEFAULT_SITE_SETTINGS } from '../data/mockData';

// -------------------- MAPPERS --------------------

interface ProfileRow {
  id: string;
  full_name: string | null;
  email: string;
  city: string | null;
  active_exam_id: string | null;
  target_exam: string | null;
  role: string | null;
  plan: string | null;
  created_at?: string | null;
}

interface ExamRow {
  id: string;
  code: string;
  title: string;
  title_hi: string | null;
  board_category: string | null;
  conducting_body: string | null;
  official_website_url: string | null;
  category: string | null;
  mode: string | null;
  dates_summary: string | null;
  form_release_date: string | null;
  application_deadline: string | null;
  vacancy_count: string | null;
  pattern_summary: string | null;
  total_marks: string | null;
  negative_marking: string | null;
  syllabus_summary: string | null;
  syllabus_pdf_url: string | null;
  status: string | null;
  status_detail: string | null;
  last_verified_date: string | null;
  duration_minutes: number | null;
  pyq_years: string | null;
  syllabus: SyllabusUnit[] | null;
}

interface CurrentAffairsRow {
  id: string;
  title: string;
  title_hi: string | null;
  category: string | null;
  date: string;
  read_time: string | null;
  image_url: string | null;
  summary: string | null;
  summary_hi: string | null;
  full_content: string[] | null;
  full_content_hi: string[] | null;
  exam_relevance: string | null;
  key_facts: string[] | null;
  mcqs: CurrentAffairsMcq[] | null;
  status: string | null;
  ai_generated: boolean | null;
  is_sample: boolean | null;
  created_at?: string | null;
}

interface TestAttemptRow {
  id?: string;
  user_id: string | null;
  user_name: string | null;
  user_city: string | null;
  test_id: string;
  exam_id: string;
  exam_code: string;
  mode: string;
  score_percent: number;
  correct: number;
  total: number;
  missed_question_ids: string[] | null;
  completed_at: string;
}

interface SiteSettingsRow {
  id: number;
  site_name: string | null;
  tagline: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  hero_headline: string | null;
  hero_subheadline: string | null;
  support_email: string | null;
  support_phone: string | null;
  whatsapp_number: string | null;
  office_address: string | null;
  telegram_url: string | null;
  youtube_url: string | null;
  instagram_url: string | null;
  social_x_url: string | null;
  footer_about: string | null;
  copyright_text: string | null;
  privacy_policy_url: string | null;
  terms_url: string | null;
  refund_policy_url: string | null;
}

function mapProfileRow(row: ProfileRow): UserProfile {
  return {
    id: row.id,
    name: row.full_name || row.email.split('@')[0] || 'Aspirant',
    email: row.email,
    city: row.city || 'Jaipur',
    activeExamId: row.active_exam_id || 'rpsc-ras',
    targetExam: row.target_exam || 'RAS',
    role: row.role === 'admin' ? 'admin' : 'student',
    plan: row.plan === 'single' || row.plan === 'bundle' ? row.plan : 'free',
    testsAttempted: 0,
    averageScore: 0,
    rank: null,
    streakDays: 1,
    joinedAt: row.created_at
      ? new Date(row.created_at).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : 'Member',
  };
}

function mapExamRow(row: ExamRow): ExamItem {
  const board: ExamBoardCategory =
    row.board_category === 'RPSC' || row.board_category === 'RSSB / RSMSSB'
      ? row.board_category
      : 'Other';
  const status: ExamStatusBadge =
    row.status === 'Upcoming' || row.status === 'Completed' ? row.status : 'TBA';
  const mode: ExamAttemptMode = row.mode === 'CBT' ? 'CBT' : 'OMR';

  return {
    id: row.id,
    code: row.code,
    title: row.title,
    titleHi: row.title_hi || row.title,
    boardCategory: board,
    conductingBody: row.conducting_body || '',
    officialWebsiteUrl: row.official_website_url || 'https://rpsc.rajasthan.gov.in',
    category: row.category || board,
    mode,
    datesSummary: row.dates_summary || 'TBA',
    formReleaseDate: row.form_release_date || 'TBA',
    applicationDeadline: row.application_deadline || 'TBA',
    vacancyCount: row.vacancy_count || 'TBA',
    patternSummary: row.pattern_summary || 'TBA',
    totalMarks: row.total_marks || 'TBA',
    negativeMarking: row.negative_marking || 'TBA',
    syllabusSummary: row.syllabus_summary || '',
    syllabusPdfUrl: row.syllabus_pdf_url || '',
    status,
    statusDetail: row.status_detail || status,
    lastVerifiedDate: row.last_verified_date || 'Verified',
    durationMinutes: typeof row.duration_minutes === 'number' ? row.duration_minutes : 150,
    pyqYears: row.pyq_years || '',
    syllabus: Array.isArray(row.syllabus) ? row.syllabus : [],
  };
}

function toExamRow(exam: ExamItem): ExamRow {
  return {
    id: exam.id,
    code: exam.code,
    title: exam.title,
    title_hi: exam.titleHi,
    board_category: exam.boardCategory,
    conducting_body: exam.conductingBody,
    official_website_url: exam.officialWebsiteUrl,
    category: exam.category,
    mode: exam.mode,
    dates_summary: exam.datesSummary,
    form_release_date: exam.formReleaseDate,
    application_deadline: exam.applicationDeadline,
    vacancy_count: exam.vacancyCount,
    pattern_summary: exam.patternSummary,
    total_marks: exam.totalMarks,
    negative_marking: exam.negativeMarking,
    syllabus_summary: exam.syllabusSummary,
    syllabus_pdf_url: exam.syllabusPdfUrl,
    status: exam.status,
    status_detail: exam.statusDetail,
    last_verified_date: exam.lastVerifiedDate,
    duration_minutes: exam.durationMinutes,
    pyq_years: exam.pyqYears,
    syllabus: exam.syllabus,
  };
}

function mapCurrentAffairsRow(row: CurrentAffairsRow): CurrentAffairsArticle {
  return {
    id: row.id,
    title: row.title,
    titleHi: row.title_hi || row.title,
    category: row.category || 'State Policy',
    date: row.date,
    readTime: row.read_time || '3 min read',
    imageUrl: row.image_url || '/src/assets/images/ca_jaipur_metro_1797591835090.jpg',
    summary: row.summary || '',
    summaryHi: row.summary_hi || row.summary || '',
    fullContent: Array.isArray(row.full_content) ? row.full_content : [],
    fullContentHi: Array.isArray(row.full_content_hi) ? row.full_content_hi : [],
    examRelevance: row.exam_relevance || 'RPSC & RSSB',
    keyFacts: Array.isArray(row.key_facts) ? row.key_facts : [],
    mcqs: Array.isArray(row.mcqs) ? row.mcqs : [],
    status: row.status === 'published' ? 'published' : 'draft',
    aiGenerated: Boolean(row.ai_generated),
    isSample: Boolean(row.is_sample),
  };
}

function toCurrentAffairsRow(article: CurrentAffairsArticle): CurrentAffairsRow {
  return {
    id: article.id,
    title: article.title,
    title_hi: article.titleHi,
    category: article.category,
    date: article.date,
    read_time: article.readTime,
    image_url: article.imageUrl,
    summary: article.summary,
    summary_hi: article.summaryHi,
    full_content: article.fullContent,
    full_content_hi: article.fullContentHi,
    exam_relevance: article.examRelevance,
    key_facts: article.keyFacts,
    mcqs: article.mcqs,
    status: article.status,
    ai_generated: article.aiGenerated,
    is_sample: Boolean(article.isSample),
  };
}

function mapAttemptRow(row: TestAttemptRow): TestAttemptRecord {
  return {
    testId: row.test_id,
    examId: row.exam_id,
    examCode: row.exam_code,
    mode: row.mode === 'CBT' ? 'CBT' : 'OMR',
    scorePercent: Number(row.score_percent) || 0,
    correct: Number(row.correct) || 0,
    total: Number(row.total) || 0,
    missedQuestionIds: Array.isArray(row.missed_question_ids) ? row.missed_question_ids : [],
    completedAt: row.completed_at,
  };
}

function mapSiteSettingsRow(row: SiteSettingsRow): SiteSettings {
  return {
    siteName: row.site_name || DEFAULT_SITE_SETTINGS.siteName,
    tagline: row.tagline || DEFAULT_SITE_SETTINGS.tagline,
    logoUrl: row.logo_url || '',
    faviconUrl: row.favicon_url || '',
    heroHeadline: row.hero_headline || DEFAULT_SITE_SETTINGS.heroHeadline,
    heroSubheadline: row.hero_subheadline || DEFAULT_SITE_SETTINGS.heroSubheadline,
    supportEmail: row.support_email || DEFAULT_SITE_SETTINGS.supportEmail,
    supportPhone: row.support_phone || '',
    whatsappNumber: row.whatsapp_number || '',
    officeAddress: row.office_address || DEFAULT_SITE_SETTINGS.officeAddress,
    telegramUrl: row.telegram_url || '',
    youtubeUrl: row.youtube_url || '',
    instagramUrl: row.instagram_url || '',
    socialXUrl: row.social_x_url || '',
    footerAbout: row.footer_about || DEFAULT_SITE_SETTINGS.footerAbout,
    copyrightText: row.copyright_text || DEFAULT_SITE_SETTINGS.copyrightText,
    privacyPolicyUrl: row.privacy_policy_url || DEFAULT_SITE_SETTINGS.privacyPolicyUrl,
    termsUrl: row.terms_url || DEFAULT_SITE_SETTINGS.termsUrl,
    refundPolicyUrl: row.refund_policy_url || DEFAULT_SITE_SETTINGS.refundPolicyUrl,
  };
}

// -------------------- AUTH & PROFILES --------------------

export async function fetchProfileById(userId: string): Promise<UserProfile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) {
    console.warn('[Supabase] Error fetching profile:', error.message);
    return null;
  }
  return data ? mapProfileRow(data as ProfileRow) : null;
}

export async function fetchAllStudentProfiles(): Promise<UserProfile[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.warn('[Supabase] Error loading profiles:', error.message);
    return null;
  }
  return (data as ProfileRow[]).map(mapProfileRow);
}

export async function registerWithSupabase(params: {
  fullName: string;
  email: string;
  password: string;
  city: string;
  activeExamId: string;
  targetExam: string;
}): Promise<{ user: UserProfile | null; token: string | null; requiresEmailConfirm?: boolean; error?: string }> {
  if (!supabase || !isSupabaseConfigured) {
    return {
      user: null,
      token: null,
      error:
        'Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables.',
    };
  }

  const { data, error } = await supabase.auth.signUp({
    email: params.email,
    password: params.password,
    options: {
      data: {
        full_name: params.fullName,
        city: params.city,
        active_exam_id: params.activeExamId,
      },
    },
  });

  if (error) {
    return { user: null, token: null, error: error.message };
  }

  const authUser = data.user;
  if (!authUser) {
    return { user: null, token: null, error: 'Registration did not return a user account.' };
  }

  const profilePayload = {
    id: authUser.id,
    full_name: params.fullName,
    email: params.email,
    city: params.city,
    active_exam_id: params.activeExamId,
    target_exam: params.targetExam,
    role: 'student',
    plan: 'free',
  };

  const { error: insertError } = await supabase
    .from('profiles')
    .upsert(profilePayload, { onConflict: 'id' });

  if (insertError) {
    console.warn('[Supabase] Profile insert warning:', insertError.message);
  }

  if (!data.session) {
    return {
      user: null,
      token: null,
      requiresEmailConfirm: true,
      error:
        'Account created! Please check your email inbox to confirm your email, then log in.',
    };
  }

  const savedProfile = (await fetchProfileById(authUser.id)) || mapProfileRow(profilePayload);
  return { user: savedProfile, token: data.session.access_token };
}

export async function loginWithSupabase(params: {
  email: string;
  password: string;
}): Promise<{ user: UserProfile | null; token: string | null; error?: string }> {
  if (!supabase || !isSupabaseConfigured) {
    return {
      user: null,
      token: null,
      error:
        'Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables.',
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: params.email,
    password: params.password,
  });

  if (error || !data.user || !data.session) {
    return {
      user: null,
      token: null,
      error: error?.message || 'Invalid email or password.',
    };
  }

  let profile = await fetchProfileById(data.user.id);
  if (!profile) {
    const meta = (data.user.user_metadata || {}) as Record<string, string | undefined>;
    const fallbackRow = {
      id: data.user.id,
      full_name: meta.full_name || data.user.email?.split('@')[0] || 'Aspirant',
      email: data.user.email || params.email,
      city: meta.city || 'Jaipur',
      active_exam_id: meta.active_exam_id || 'rpsc-ras',
      target_exam: 'RAS',
      role: 'student',
      plan: 'free',
    };
    await supabase.from('profiles').upsert(fallbackRow, { onConflict: 'id' });
    profile = mapProfileRow(fallbackRow);
  }

  return { user: profile, token: data.session.access_token };
}

export async function updateProfileInSupabase(
  userId: string,
  updates: Partial<{ active_exam_id: string; target_exam: string; plan: UserProfile['plan'] }>
): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('profiles').update(updates).eq('id', userId);
  if (error) {
    console.warn('[Supabase] Error updating profile:', error.message);
  }
}

export async function signOutFromSupabase(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

// -------------------- EXAMS --------------------

export async function fetchExamsFromSupabase(): Promise<ExamItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('exams').select('*');
  if (error) {
    console.warn('[Supabase] Error loading exams:', error.message);
    return null;
  }
  return (data as ExamRow[]).map(mapExamRow);
}

export async function upsertExamInSupabase(exam: ExamItem): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const { error } = await supabase.from('exams').upsert(toExamRow(exam), { onConflict: 'id' });
  if (error) {
    console.warn('[Supabase] Error saving exam:', error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function seedExamsIfEmptyInSupabase(initialExams: ExamItem[]): Promise<void> {
  if (!supabase) return;
  const { count, error } = await supabase
    .from('exams')
    .select('id', { count: 'exact', head: true });
  if (error || (count !== null && count > 0)) return;
  await supabase.from('exams').upsert(initialExams.map(toExamRow), { onConflict: 'id' });
}

// -------------------- CURRENT AFFAIRS --------------------

export async function fetchCurrentAffairsFromSupabase(
  includeDrafts: boolean
): Promise<CurrentAffairsArticle[] | null> {
  if (!supabase) return null;
  let query = supabase
    .from('current_affairs')
    .select('*')
    .order('created_at', { ascending: false });

  if (!includeDrafts) {
    query = query.eq('status', 'published');
  }

  const { data, error } = await query;
  if (error) {
    console.warn('[Supabase] Error loading current_affairs:', error.message);
    return null;
  }
  return (data as CurrentAffairsRow[]).map(mapCurrentAffairsRow);
}

export async function upsertCurrentAffairsInSupabase(
  article: CurrentAffairsArticle
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const { error } = await supabase
    .from('current_affairs')
    .upsert(toCurrentAffairsRow(article), { onConflict: 'id' });
  if (error) {
    console.warn('[Supabase] Error saving current_affairs article:', error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function deleteCurrentAffairsInSupabase(id: string): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('current_affairs').delete().eq('id', id);
  if (error) {
    console.warn('[Supabase] Error deleting current_affairs article:', error.message);
  }
}

// -------------------- TEST ATTEMPTS & LEADERBOARD --------------------

export async function fetchUserAttemptsFromSupabase(
  userId: string
): Promise<TestAttemptRecord[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('test_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: true });
  if (error) {
    console.warn('[Supabase] Error loading user test_attempts:', error.message);
    return null;
  }
  return (data as TestAttemptRow[]).map(mapAttemptRow);
}

export async function saveTestAttemptToSupabase(params: {
  user: UserProfile;
  record: TestAttemptRecord;
}): Promise<void> {
  if (!supabase) return;
  const payload: TestAttemptRow = {
    user_id: params.user.id,
    user_name: params.user.name,
    user_city: params.user.city,
    test_id: params.record.testId,
    exam_id: params.record.examId,
    exam_code: params.record.examCode,
    mode: params.record.mode,
    score_percent: params.record.scorePercent,
    correct: params.record.correct,
    total: params.record.total,
    missed_question_ids: params.record.missedQuestionIds || [],
    completed_at: params.record.completedAt,
  };
  const { error } = await supabase.from('test_attempts').insert(payload);
  if (error) {
    console.warn('[Supabase] Error saving test_attempt:', error.message);
  }
}

export async function fetchLeaderboardFromSupabase(
  examCode: string,
  currentUserId?: string
): Promise<LeaderboardEntry[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('test_attempts')
    .select('user_id, user_name, user_city, exam_code, score_percent, correct, total')
    .eq('exam_code', examCode);

  if (error) {
    console.warn('[Supabase] Error loading leaderboard from test_attempts:', error.message);
    return null;
  }

  const rows = (data || []) as Array<{
    user_id: string | null;
    user_name: string | null;
    user_city: string | null;
    exam_code: string;
    score_percent: number;
  }>;

  if (rows.length === 0) return [];

  const grouped = new Map<
    string,
    { name: string; city: string; totalPct: number; count: number; isCurrentUser: boolean }
  >();

  for (const r of rows) {
    const key = r.user_id || r.user_name || 'aspirant';
    const existing = grouped.get(key);
    const pct = Number(r.score_percent) || 0;
    const isMe = Boolean(currentUserId && r.user_id === currentUserId);
    if (existing) {
      existing.totalPct += pct;
      existing.count += 1;
      if (isMe) existing.isCurrentUser = true;
    } else {
      grouped.set(key, {
        name: r.user_name || 'Aspirant',
        city: r.user_city || 'Rajasthan',
        totalPct: pct,
        count: 1,
        isCurrentUser: isMe,
      });
    }
  }

  const sorted = Array.from(grouped.values())
    .map((entry) => {
      const avg = Number((entry.totalPct / entry.count).toFixed(1));
      return {
        name: entry.isCurrentUser ? `${entry.name} (You)` : entry.name,
        city: entry.city,
        targetExam: examCode,
        score: Number((avg / 10).toFixed(1)),
        accuracy: avg,
        percentile: Math.min(99, Math.round(avg)),
        testsCompleted: entry.count,
        isCurrentUser: entry.isCurrentUser,
      };
    })
    .sort((a, b) => b.accuracy - a.accuracy || b.testsCompleted - a.testsCompleted);

  return sorted.map((item, idx) => ({
    rank: idx + 1,
    ...item,
  }));
}

// -------------------- SITE SETTINGS --------------------

export async function fetchSiteSettingsFromSupabase(): Promise<SiteSettings | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle();
  if (error) {
    console.warn('[Supabase] Error loading site_settings:', error.message);
    return null;
  }
  return data ? mapSiteSettingsRow(data as SiteSettingsRow) : null;
}

export async function saveSiteSettingsToSupabase(
  settings: SiteSettings
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const payload: SiteSettingsRow = {
    id: 1,
    site_name: settings.siteName,
    tagline: settings.tagline,
    logo_url: settings.logoUrl,
    favicon_url: settings.faviconUrl,
    hero_headline: settings.heroHeadline,
    hero_subheadline: settings.heroSubheadline,
    support_email: settings.supportEmail,
    support_phone: settings.supportPhone,
    whatsapp_number: settings.whatsappNumber,
    office_address: settings.officeAddress,
    telegram_url: settings.telegramUrl,
    youtube_url: settings.youtubeUrl,
    instagram_url: settings.instagramUrl,
    social_x_url: settings.socialXUrl,
    footer_about: settings.footerAbout,
    copyright_text: settings.copyrightText,
    privacy_policy_url: settings.privacyPolicyUrl,
    terms_url: settings.termsUrl,
    refund_policy_url: settings.refundPolicyUrl,
  };
  const { error } = await supabase
    .from('site_settings')
    .upsert(payload, { onConflict: 'id' });
  if (error) {
    console.warn('[Supabase] Error saving site_settings:', error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

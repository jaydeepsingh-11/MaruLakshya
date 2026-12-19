import { supabase, isSupabaseConfigured } from './supabase.js';
import {
  BannerItem,
  CouponItem,
  CreatorCommission,
  CurrentAffairsArticle,
  CurrentAffairsMcq,
  ExamAttemptMode,
  ExamAvailabilityStatus,
  ExamBoardCategory,
  ExamItem,
  ExamStatusBadge,
  ExamWatchlistRecord,
  LeaderboardEntry,
  MockTestItem,
  MockTestSection,
  OrderRecord,
  PaperLanguageMode,
  PricingPlan,
  QuestionItem,
  SiteSettings,
  SyllabusUnit,
  TestAttemptRecord,
  UserProfile,
  WalletTransaction,
} from '../types';
import { DEFAULT_SITE_SETTINGS } from '../data/mockData';
import { CET_GRADUATE_2026_EXAM, INITIAL_EXAMS } from '../data/examsData';

// -------------------- HELPERS --------------------

export function generateReferralCode(name: string, userId: string): string {
  const cleanAlpha = name.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4) || 'ASP';
  const suffix = userId.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4) || '2026';
  return `ML${cleanAlpha}${suffix}`;
}

// -------------------- MAPPERS --------------------

interface ProfileRow {
  id: string;
  full_name: string | null;
  email: string;
  city: string | null;
  phone?: string | null;
  gender?: string | null;
  location?: string | null;
  age?: number | null;
  target_exams?: string[] | null;
  target_year?: number | null;
  active_exam_id: string | null;
  target_exam: string | null;
  role: string | null;
  plan: string | null;
  referral_code?: string | null;
  referred_by_code?: string | null;
  wallet_balance?: number | null;
  reward_points?: number | null;
  referral_clicks?: number | null;
  created_at?: string | null;
}

interface ExamRow {
  id: string;
  slug?: string | null;
  code: string;
  title: string;
  title_hi: string | null;
  name_en?: string | null;
  name_hi?: string | null;
  board_category: string | null;
  conducting_body: string | null;
  official_website_url: string | null;
  official_portal?: string | null;
  sso_portal?: string | null;
  category: string | null;
  mode: string | null;
  advt_no?: string | null;
  advt_date?: string | null;
  latest_notice_date?: string | null;
  last_verified_at?: string | null;
  qualification?: string | null;
  score_validity?: string | null;
  is_priority?: boolean | null;
  is_live?: boolean | null;
  is_active?: boolean | null;
  availability_status?: string | null;
  countdown_target?: string | null;
  status_badge?: string | null;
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
  const resolvedName = row.full_name || row.email.split('@')[0] || 'Aspirant';
  const resolvedLocation = row.location || row.city || 'Jaipur';
  const resolvedGender =
    row.gender === 'Male' || row.gender === 'Female' || row.gender === 'Other'
      ? row.gender
      : undefined;
  return {
    id: row.id,
    name: resolvedName,
    email: row.email,
    city: resolvedLocation,
    phone: row.phone || undefined,
    gender: resolvedGender,
    location: resolvedLocation,
    age: typeof row.age === 'number' ? row.age : undefined,
    targetExams: Array.isArray(row.target_exams) ? row.target_exams.slice(0, 2) : undefined,
    targetYear: typeof row.target_year === 'number' ? row.target_year : undefined,
    activeExamId: row.active_exam_id || 'cet-graduate-2026',
    targetExam: row.target_exam || 'CET-Grad',
    role: row.role === 'admin' ? 'admin' : 'student',
    plan: row.plan === 'single' || row.plan === 'bundle' ? row.plan : 'free',
    testsAttempted: 0,
    averageScore: 0,
    rank: null,
    streakDays: 1,
    referralCode: row.referral_code || generateReferralCode(resolvedName, row.id),
    referredByCode: row.referred_by_code || undefined,
    walletBalance: Number(row.wallet_balance || 0),
    rewardPoints: Number(row.reward_points || 0),
    referralClicks: Number(row.referral_clicks || 0),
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
  const isCetGrad = row.id === 'cet-graduate-2026' || row.code === 'CET-Grad';
  const board: ExamBoardCategory =
    row.board_category === 'RPSC' || row.board_category === 'RSSB / RSMSSB'
      ? row.board_category
      : 'Other';
  const status: ExamStatusBadge =
    row.status === 'Upcoming' || row.status === 'Completed' ? row.status : 'TBA';
  const mode: ExamAttemptMode = row.mode === 'CBT' ? 'CBT' : 'OMR';

  const defaultExam = INITIAL_EXAMS.find(
    (def) => def.id === row.id || def.code.toLowerCase() === (row.code || '').toLowerCase()
  );
  const resolvedAvailability: ExamAvailabilityStatus =
    row.availability_status === 'live' ||
    row.availability_status === 'in_progress' ||
    row.availability_status === 'coming_soon'
      ? row.availability_status
      : row.is_live === false
        ? defaultExam?.availabilityStatus && defaultExam.availabilityStatus !== 'live'
          ? defaultExam.availabilityStatus
          : 'coming_soon'
        : row.is_live === true
          ? 'live'
          : defaultExam?.availabilityStatus || (isCetGrad ? 'live' : 'coming_soon');

  const base: ExamItem = {
    id: row.id,
    slug: row.slug || (isCetGrad ? CET_GRADUATE_2026_EXAM.slug : undefined),
    code: row.code,
    title: row.title || row.name_en || '',
    titleHi: row.title_hi || row.name_hi || row.title || '',
    boardCategory: board,
    conductingBody: row.conducting_body || '',
    officialWebsiteUrl:
      row.official_website_url || row.official_portal || 'https://rpsc.rajasthan.gov.in',
    ssoPortalUrl: row.sso_portal || (isCetGrad ? CET_GRADUATE_2026_EXAM.ssoPortalUrl : undefined),
    category: row.category || board,
    mode,
    advtNo: row.advt_no || (isCetGrad ? CET_GRADUATE_2026_EXAM.advtNo : undefined),
    advtDate: row.advt_date || (isCetGrad ? CET_GRADUATE_2026_EXAM.advtDate : undefined),
    latestNoticeDate:
      row.latest_notice_date || (isCetGrad ? CET_GRADUATE_2026_EXAM.latestNoticeDate : undefined),
    qualification:
      row.qualification || (isCetGrad ? CET_GRADUATE_2026_EXAM.qualification : undefined),
    scoreValidity:
      row.score_validity || (isCetGrad ? CET_GRADUATE_2026_EXAM.scoreValidity : undefined),
    isPriority: Boolean(row.is_priority) || isCetGrad,
    isLive: resolvedAvailability === 'live',
    isActive: row.is_active !== false,
    availabilityStatus: resolvedAvailability,
    countdownTargetDate:
      row.countdown_target ||
      (isCetGrad ? CET_GRADUATE_2026_EXAM.countdownTargetDate : undefined),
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
    statusDetail: row.status_detail || row.status_badge || status,
    lastVerifiedDate: row.last_verified_date || (isCetGrad ? '18 Dec 2026' : 'Verified'),
    durationMinutes: typeof row.duration_minutes === 'number' ? row.duration_minutes : 150,
    pyqYears: row.pyq_years || '',
    syllabus: Array.isArray(row.syllabus) ? row.syllabus : [],
  };

  if (isCetGrad) {
    return {
      ...CET_GRADUATE_2026_EXAM,
      ...base,
      syllabus: base.syllabus.length >= 9 ? base.syllabus : CET_GRADUATE_2026_EXAM.syllabus,
      patternDetails: CET_GRADUATE_2026_EXAM.patternDetails,
      scheduleShifts: CET_GRADUATE_2026_EXAM.scheduleShifts,
      admitCardNote: CET_GRADUATE_2026_EXAM.admitCardNote,
      answerKeyNote: CET_GRADUATE_2026_EXAM.answerKeyNote,
      resultNote: CET_GRADUATE_2026_EXAM.resultNote,
      linkedRecruitments: CET_GRADUATE_2026_EXAM.linkedRecruitments,
      sprintRoadmap: CET_GRADUATE_2026_EXAM.sprintRoadmap,
    };
  }

  return base;
}

function toExamRow(exam: ExamItem): ExamRow {
  const isLiveResolved =
    exam.availabilityStatus ? exam.availabilityStatus === 'live' : exam.isLive !== false;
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
    is_live: isLiveResolved,
    availability_status: exam.availabilityStatus || (isLiveResolved ? 'live' : 'coming_soon'),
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
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  location: string;
  city?: string;
  age: number;
  targetExams: string[];
  targetYear: number;
  activeExamId: string;
  targetExam: string;
  referredByCode?: string;
}): Promise<{ user: UserProfile | null; token: string | null; requiresEmailConfirm?: boolean; error?: string }> {
  if (!supabase || !isSupabaseConfigured) {
    return {
      user: null,
      token: null,
      error:
        'Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables.',
    };
  }

  const sanitizedExams = params.targetExams.slice(0, 2);
  const resolvedLocation = (params.location || params.city || '').trim() || 'Jaipur';

  const { data, error } = await supabase.auth.signUp({
    email: params.email,
    password: params.password,
    options: {
      data: {
        full_name: params.fullName,
        phone: params.phone,
        gender: params.gender,
        location: resolvedLocation,
        city: resolvedLocation,
        age: params.age,
        target_exams: sanitizedExams,
        target_year: params.targetYear,
        active_exam_id: params.activeExamId,
        referred_by_code: params.referredByCode || null,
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

  const referralCode = generateReferralCode(params.fullName, authUser.id);
  const cleanReferredBy =
    params.referredByCode && params.referredByCode.trim().toUpperCase() !== referralCode
      ? params.referredByCode.trim().toUpperCase()
      : null;

  const isAdminEmail = params.email.toLowerCase() === 'vayaraofficial@gmail.com';
  const profilePayload: ProfileRow = {
    id: authUser.id,
    full_name: params.fullName,
    email: params.email,
    city: resolvedLocation,
    location: resolvedLocation,
    phone: params.phone,
    gender: params.gender,
    age: params.age,
    target_exams: sanitizedExams,
    target_year: params.targetYear,
    active_exam_id: params.activeExamId,
    target_exam: params.targetExam,
    role: isAdminEmail ? 'admin' : 'student',
    plan: 'free',
    referral_code: referralCode,
    referred_by_code: cleanReferredBy,
    wallet_balance: 0,
    reward_points: 0,
    referral_clicks: 0,
  };

  let insertErrorMsg = '';
  const { error: insertError } = await supabase
    .from('profiles')
    .upsert(profilePayload, { onConflict: 'id' });

  if (insertError) {
    insertErrorMsg = insertError.message;
    console.warn('[Supabase] Profile insert warning:', insertError.code, insertError.message);

    // Graceful retry with core columns if new onboarding columns haven't been migrated yet
    if (
      insertError.code === 'PGRST204' ||
      insertError.message.toLowerCase().includes('column')
    ) {
      const legacyPayload = {
        id: authUser.id,
        full_name: params.fullName,
        email: params.email,
        city: resolvedLocation,
        active_exam_id: params.activeExamId,
        target_exam: params.targetExam,
        role: isAdminEmail ? 'admin' : 'student',
        plan: 'free',
        referral_code: referralCode,
        referred_by_code: cleanReferredBy,
        wallet_balance: 0,
        reward_points: 0,
        referral_clicks: 0,
      };
      const { error: retryErr } = await supabase
        .from('profiles')
        .upsert(legacyPayload, { onConflict: 'id' });
      if (!retryErr) {
        insertErrorMsg = '';
      } else {
        insertErrorMsg = retryErr.message;
      }
    }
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

  // Surface RLS or foreign key failures cleanly only when session is active
  if (
    insertErrorMsg &&
    (insertErrorMsg.toLowerCase().includes('foreign key') ||
      insertErrorMsg.toLowerCase().includes('row-level security') ||
      insertErrorMsg.toLowerCase().includes('permission denied'))
  ) {
    return {
      user: null,
      token: null,
      error: `Account created, but profile setup hit a database policy error: ${insertErrorMsg}. Please run supabase/migrations_onboarding_profiles.sql in Supabase SQL Editor.`,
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
  const userEmail = (data.user.email || params.email || '').toLowerCase();
  const isAdminEmail = userEmail === 'vayaraofficial@gmail.com';

  if (!profile) {
    const meta = (data.user.user_metadata || {}) as Record<string, string | undefined>;
    const fallbackName = meta.full_name || data.user.email?.split('@')[0] || 'Aspirant';
    const fallbackRow: ProfileRow = {
      id: data.user.id,
      full_name: fallbackName,
      email: data.user.email || params.email,
      city: meta.city || 'Jaipur',
      active_exam_id: meta.active_exam_id || 'rpsc-ras',
      target_exam: 'RAS',
      role: isAdminEmail ? 'admin' : 'student',
      plan: 'free',
      referral_code: generateReferralCode(fallbackName, data.user.id),
      referred_by_code: meta.referred_by_code || null,
      wallet_balance: 0,
      reward_points: 0,
      referral_clicks: 0,
    };
    await supabase.from('profiles').upsert(fallbackRow, { onConflict: 'id' });
    profile = mapProfileRow(fallbackRow);
  } else {
    if (isAdminEmail && profile.role !== 'admin') {
      await supabase.from('profiles').update({ role: 'admin' }).eq('id', profile.id);
      profile = { ...profile, role: 'admin' };
    }
    if (!profile.referralCode) {
      const nextCode = generateReferralCode(profile.name, profile.id);
      await supabase.from('profiles').update({ referral_code: nextCode }).eq('id', profile.id);
      profile = { ...profile, referralCode: nextCode };
    }
  }

  return { user: profile, token: data.session.access_token };
}

export async function updateProfileInSupabase(
  userId: string,
  updates: Partial<{ active_exam_id: string; target_exam: string; plan: UserProfile['plan'] }>
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase.from('profiles').update(updates).eq('id', userId);
  if (error) {
    console.warn('[Supabase] Error updating profile:', error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function signOutFromSupabase(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

// -------------------- EXAMS --------------------

export function mergeExamsWithDefaults(dbExams: ExamItem[]): ExamItem[] {
  const seenIds = new Set<string>();
  const seenCodes = new Set<string>();
  const merged: ExamItem[] = [];

  for (const exam of dbExams) {
    if (!exam?.id) continue;
    seenIds.add(exam.id);
    if (exam.code) seenCodes.add(exam.code.toLowerCase());
    merged.push(exam);
  }

  for (const def of INITIAL_EXAMS) {
    const codeKey = def.code ? def.code.toLowerCase() : '';
    if (seenIds.has(def.id) || (codeKey && seenCodes.has(codeKey))) {
      continue;
    }
    seenIds.add(def.id);
    if (codeKey) seenCodes.add(codeKey);
    merged.push({ ...def, mode: def.mode || 'OMR' });
  }

  return merged;
}

export async function fetchExamsFromSupabase(): Promise<ExamItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('exams').select('*');
  if (error) {
    console.warn('[Supabase] Error loading exams:', error.message);
    return null;
  }

  let mapped = mergeExamsWithDefaults((data as ExamRow[]).map(mapExamRow));

  // Optional hydration from normalized CET 2026 sub-tables (safe if seed SQL hasn't been run yet)
  try {
    const [modulesRes, patternRes, scheduleRes, recruitRes] = await Promise.all([
      supabase.from('syllabus_modules').select('*').order('sort_order', { ascending: true }),
      supabase.from('exam_pattern').select('*'),
      supabase.from('exam_schedule').select('*').order('sort_order', { ascending: true }),
      supabase.from('linked_recruitments').select('*').order('sort_order', { ascending: true }),
    ]);

    mapped = mapped.map((exam) => {
      let next = { ...exam };

      if (!modulesRes.error && Array.isArray(modulesRes.data)) {
        const examMods = modulesRes.data.filter(
          (m: Record<string, unknown>) => m.exam_id === exam.id
        );
        if (examMods.length > 0) {
          next.syllabus = examMods.map((m: Record<string, unknown>) => ({
            moduleCode: String(m.module_code || ''),
            unitTitle: String(m.title_en || ''),
            unitTitleHi: String(m.title_hi || m.title_en || ''),
            expectedQuestions: String(m.expected_questions || ''),
            weightage: String(m.expected_questions || ''),
            priority: String(m.priority || 'Medium'),
            topics: Array.isArray(m.sub_topics) ? (m.sub_topics as string[]) : [],
          }));
        }
      }

      if (!patternRes.error && Array.isArray(patternRes.data)) {
        const pat = patternRes.data.find(
          (p: Record<string, unknown>) => p.exam_id === exam.id
        ) as Record<string, unknown> | undefined;
        if (pat) {
          next.patternDetails = {
            modeLabel: String(pat.exam_mode || 'Offline OMR-Based MCQ'),
            questionsCount: Number(pat.total_questions || 150),
            totalMarks: Number(pat.total_marks || 300),
            marksPerQuestion: Number(pat.marks_per_question || 2),
            durationMinutes: Number(pat.duration_minutes || 180),
            negativeMarkingLabel: String(pat.negative_marking_label || '1/3 Negative Marking'),
            negativeMarkingRatio: String(pat.negative_marking_ratio || '0.333'),
            fifthOptionEnabled: Boolean(pat.fifth_option_enabled),
            fifthOptionExtraMinutes: Number(pat.fifth_option_extra_minutes || 10),
            blankDisqualificationPercent: Number(pat.blank_disqualification_percent || 10),
            notes: pat.notes ? String(pat.notes) : next.patternDetails?.notes,
          };
        }
      }

      if (!scheduleRes.error && Array.isArray(scheduleRes.data)) {
        const rows = scheduleRes.data.filter(
          (s: Record<string, unknown>) => s.exam_id === exam.id
        );
        const shiftRows = rows.filter((s: Record<string, unknown>) => s.event_type === 'shift');
        if (shiftRows.length > 0) {
          next.scheduleShifts = shiftRows.map((s: Record<string, unknown>) => ({
            id: String(s.id || ''),
            date: String(s.exam_date || ''),
            dateLabel: String(s.date_label || ''),
            shiftLabel: String(s.shift_label || ''),
            timeSlot: String(s.time_slot || 'TBA'),
            status: (String(s.status || 'Scheduled') as 'Scheduled' | 'Upcoming' | 'TBA' | 'Completed'),
            notes: s.notes ? String(s.notes) : undefined,
          }));
        }
      }

      if (!recruitRes.error && Array.isArray(recruitRes.data)) {
        const recRows = recruitRes.data.filter(
          (r: Record<string, unknown>) => r.exam_id === exam.id
        );
        if (recRows.length > 0) {
          next.linkedRecruitments = recRows.map((r: Record<string, unknown>) => ({
            id: String(r.id || ''),
            title: String(r.post_title || ''),
            titleHi: String(r.post_title_hi || r.post_title || ''),
            department: String(r.department || ''),
            qualification: String(r.qualification || 'Graduation'),
            notes: r.notes ? String(r.notes) : undefined,
          }));
        }
      }

      return next;
    });
  } catch {
    // Sub-tables optional until supabase/seed_cet_graduate_2026.sql is executed
  }

  return mapped.sort((a, b) => Number(Boolean(b.isPriority)) - Number(Boolean(a.isPriority)));
}

export interface DbWriteResult {
  ok: boolean;
  error?: string;
  missingTable?: boolean;
  notConfigured?: boolean;
}

function isMissingTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const msg = (error.message || '').toLowerCase();
  return (
    error.code === '42P01' ||
    error.code === 'PGRST205' ||
    msg.includes('could not find the table') ||
    msg.includes('does not exist')
  );
}

function extractMissingColumn(error: { code?: string; message?: string } | null): string | null {
  if (!error) return null;
  const msg = error.message || '';
  const match = msg.match(/Could not find the '([^']+)' column/i);
  if (match?.[1]) return match[1];
  const pgMatch = msg.match(/column "([^"]+)" of relation/i);
  if (pgMatch?.[1]) return pgMatch[1];
  return null;
}

const REQUIRED_EXAM_COLUMNS = new Set(['id', 'code', 'title']);

export async function upsertExamInSupabase(exam: ExamItem): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  let workingPayload: Record<string, unknown> = { ...toExamRow(exam) };
  const skippedColumns: string[] = [];

  for (let attempt = 0; attempt < 25; attempt++) {
    const { error } = await supabase
      .from('exams')
      .upsert(workingPayload, { onConflict: 'id' });

    if (!error) {
      if (skippedColumns.length > 0) {
        return {
          ok: true,
          error: `Saved exam core fields, skipped missing DB column(s): ${skippedColumns.join(', ')}. Run the ALTER TABLE SQL in Supabase SQL Editor & reload schema cache.`,
        };
      }
      return { ok: true };
    }

    const isMissingCol =
      error.code === 'PGRST204' ||
      error.message.toLowerCase().includes('schema cache') ||
      error.message.toLowerCase().includes('column');

    if (isMissingCol) {
      const missingCol = extractMissingColumn(error);
      if (missingCol && !REQUIRED_EXAM_COLUMNS.has(missingCol) && missingCol in workingPayload) {
        skippedColumns.push(missingCol);
        delete workingPayload[missingCol];
        continue;
      }
    }

    console.warn('[Supabase] Error saving exam:', error.message);
    return {
      ok: false,
      error: error.message,
      missingTable: isMissingTableError(error),
    };
  }

  return {
    ok: false,
    error: `Too many missing columns in 'exams' table (${skippedColumns.join(', ')}). Run supabase/schema.sql in Supabase SQL Editor.`,
  };
}

export async function seedExamsIfEmptyInSupabase(initialExams: ExamItem[]): Promise<void> {
  if (!supabase) return;
  const { data: existingRows, error } = await supabase.from('exams').select('id, code');
  if (error) return;

  const existingIds = new Set((existingRows || []).map((r: { id: string }) => r.id));
  const existingCodes = new Set(
    (existingRows || [])
      .map((r: { code?: string | null }) => (r.code ? r.code.toLowerCase() : ''))
      .filter(Boolean)
  );

  const missing = initialExams.filter((ex) => {
    const codeKey = ex.code ? ex.code.toLowerCase() : '';
    return !existingIds.has(ex.id) && (!codeKey || !existingCodes.has(codeKey));
  });

  if (missing.length === 0) return;

  let payloads: Array<Record<string, unknown>> = missing.map((ex) => ({ ...toExamRow(ex) }));

  for (let attempt = 0; attempt < 25; attempt++) {
    const { error: upsertErr } = await supabase
      .from('exams')
      .upsert(payloads, { onConflict: 'id', ignoreDuplicates: true });

    if (!upsertErr) return;

    const isMissingCol =
      upsertErr.code === 'PGRST204' ||
      upsertErr.message.toLowerCase().includes('schema cache') ||
      upsertErr.message.toLowerCase().includes('column');

    if (isMissingCol) {
      const missingCol = extractMissingColumn(upsertErr);
      if (missingCol && !REQUIRED_EXAM_COLUMNS.has(missingCol)) {
        payloads = payloads.map((p) => {
          const next = { ...p };
          delete next[missingCol];
          return next;
        });
        continue;
      }
    }

    console.warn('[Supabase] Error seeding missing exams:', upsertErr.message);
    return;
  }
}

// -------------------- WATCHLIST --------------------

export async function saveExamWatchlistEntry(entry: ExamWatchlistRecord): Promise<void> {
  try {
    const existing: ExamWatchlistRecord[] = JSON.parse(
      localStorage.getItem('marulakshya_watchlists') || '[]'
    );
    const updated = [
      entry,
      ...existing.filter((e) => !(e.email === entry.email && e.examId === entry.examId)),
    ];
    localStorage.setItem('marulakshya_watchlists', JSON.stringify(updated));
  } catch {
    // Ignore localStorage errors
  }

  if (supabase) {
    try {
      await supabase.from('exam_watchlists').insert({
        id: entry.id,
        exam_id: entry.examId,
        exam_code: entry.examCode,
        exam_title: entry.examTitle,
        name: entry.name,
        whatsapp_number: entry.whatsappNumber,
        email: entry.email,
        created_at: entry.createdAt,
      });
    } catch {
      // Optional table until migrated
    }
  }
}

export function fetchExamWatchlists(): ExamWatchlistRecord[] {
  try {
    const raw = localStorage.getItem('marulakshya_watchlists');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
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

export async function deleteCurrentAffairsInSupabase(id: string): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase.from('current_affairs').delete().eq('id', id);
  if (error) {
    console.warn('[Supabase] Error deleting current_affairs article:', error.message);
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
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

// -------------------- PHASE 6: REFERRALS, PLANS, COUPONS, ORDERS, WALLET & COMMISSIONS --------------------

export async function incrementReferralClickInSupabase(refCode: string): Promise<void> {
  if (!supabase || !refCode.trim()) return;
  const { error } = await supabase.rpc('increment_referral_click', {
    ref_code: refCode.trim().toUpperCase(),
  });
  if (error) {
    console.warn('[Supabase] Referral click increment skipped:', error.message);
  }
}

interface PlanRow {
  id: string;
  name: string;
  audience: string | null;
  price_inr: number;
  cadence: string | null;
  description: string | null;
  highlights: string[] | null;
  cta_label: string | null;
  featured: boolean | null;
}

export async function fetchPlansFromSupabase(): Promise<PricingPlan[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('plans').select('*');
  if (error) {
    console.warn('[Supabase] Error loading plans:', error.message);
    return null;
  }
  const rows = (data || []) as PlanRow[];
  const orderMap: Record<string, number> = { free: 0, single: 1, bundle: 2 };
  return rows
    .filter((r) => r.id === 'free' || r.id === 'single' || r.id === 'bundle')
    .map((r) => ({
      id: r.id as PricingPlan['id'],
      name: r.name,
      audience: r.audience || '',
      priceInr: Number(r.price_inr) || 0,
      cadence: r.cadence || '',
      description: r.description || '',
      highlights: Array.isArray(r.highlights) ? r.highlights : [],
      ctaLabel: r.cta_label || 'Select Plan',
      featured: Boolean(r.featured),
    }))
    .sort((a, b) => (orderMap[a.id] ?? 9) - (orderMap[b.id] ?? 9));
}

export async function upsertPlanInSupabase(plan: PricingPlan): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase.from('plans').upsert(
    {
      id: plan.id,
      name: plan.name,
      audience: plan.audience,
      price_inr: plan.priceInr,
      cadence: plan.cadence,
      description: plan.description,
      highlights: plan.highlights,
      cta_label: plan.ctaLabel,
      featured: Boolean(plan.featured),
    },
    { onConflict: 'id' }
  );
  if (error) {
    console.warn('[Supabase] Error saving plan:', error.message);
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
}

interface CouponRow {
  id: string;
  code: string;
  discount_type: string;
  discount_value: number;
  applicable_plan: string | null;
  creator_user_id: string | null;
  creator_name: string | null;
  used_count: number | null;
  max_redemptions: number | null;
  expires_at: string | null;
  active: boolean;
  is_sample: boolean | null;
}

function mapCouponRow(row: CouponRow): CouponItem {
  return {
    id: row.id,
    code: row.code,
    discountType: row.discount_type === 'flat' ? 'flat' : 'percentage',
    discountValue: Number(row.discount_value) || 0,
    applicablePlan: row.applicable_plan || 'All Plans',
    creatorUserId: row.creator_user_id || undefined,
    creatorName: row.creator_name || undefined,
    usedCount: Number(row.used_count || 0),
    maxRedemptions: Number(row.max_redemptions || 100),
    expiresAt: row.expires_at || '',
    active: Boolean(row.active),
    isSample: Boolean(row.is_sample),
  };
}

export async function fetchCouponsFromSupabase(): Promise<CouponItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.warn('[Supabase] Error loading coupons:', error.message);
    return null;
  }
  return (data as CouponRow[]).map(mapCouponRow);
}

export async function upsertCouponInSupabase(
  coupon: CouponItem
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const payload = {
    id: coupon.id,
    code: coupon.code.trim().toUpperCase(),
    discount_type: coupon.discountType,
    discount_value: Math.max(0, Math.round(coupon.discountValue)),
    applicable_plan: coupon.applicablePlan || 'All Plans',
    creator_user_id: coupon.creatorUserId || null,
    creator_name: coupon.creatorName || '',
    used_count: coupon.usedCount || 0,
    max_redemptions: Math.max(1, coupon.maxRedemptions || 100),
    expires_at: coupon.expiresAt ? new Date(coupon.expiresAt).toISOString() : null,
    active: coupon.active,
    is_sample: Boolean(coupon.isSample),
  };
  const { error } = await supabase.from('coupons').upsert(payload, { onConflict: 'id' });
  if (error) {
    console.warn('[Supabase] Error saving coupon:', error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function validateCouponForCheckout(params: {
  code: string;
  plan: PricingPlan;
  user: UserProfile;
  localCoupons: CouponItem[];
}): Promise<{
  valid: boolean;
  coupon?: CouponItem;
  discountAmount: number;
  error?: string;
}> {
  const normalized = params.code.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, discountAmount: 0, error: 'Please enter a promo or coupon code.' };
  }

  let matched: CouponItem | undefined;
  if (supabase && isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .ilike('code', normalized)
      .maybeSingle();
    if (!error && data) {
      matched = mapCouponRow(data as CouponRow);
    }
  }

  if (!matched) {
    matched = params.localCoupons.find((c) => c.code.trim().toUpperCase() === normalized);
  }

  if (!matched) {
    return { valid: false, discountAmount: 0, error: `Coupon "${normalized}" was not found.` };
  }

  if (!matched.active) {
    return { valid: false, discountAmount: 0, error: 'This coupon is currently inactive.' };
  }

  if (matched.expiresAt) {
    const expiryMs = new Date(matched.expiresAt).getTime();
    if (!Number.isNaN(expiryMs) && expiryMs < Date.now()) {
      return { valid: false, discountAmount: 0, error: 'This coupon has expired.' };
    }
  }

  if (matched.usedCount >= matched.maxRedemptions) {
    return {
      valid: false,
      discountAmount: 0,
      error: 'Maximum redemption limit reached for this coupon.',
    };
  }

  const planMatch =
    matched.applicablePlan === 'All Plans' ||
    matched.applicablePlan.toLowerCase() === params.plan.name.toLowerCase() ||
    matched.applicablePlan.toLowerCase() === params.plan.id.toLowerCase();

  if (!planMatch) {
    return {
      valid: false,
      discountAmount: 0,
      error: `This coupon is only valid for ${matched.applicablePlan}.`,
    };
  }

  // Block self-referrals (creator cannot apply their own promo code)
  if (
    (matched.creatorUserId && matched.creatorUserId === params.user.id) ||
    (params.user.referralCode && normalized === params.user.referralCode.toUpperCase())
  ) {
    return {
      valid: false,
      discountAmount: 0,
      error: 'Self-referral is not allowed: You cannot apply your own creator promo code.',
    };
  }

  const discountAmount =
    matched.discountType === 'flat'
      ? Math.min(params.plan.priceInr, Math.max(0, Math.round(matched.discountValue)))
      : Math.min(
          params.plan.priceInr,
          Math.max(0, Math.round((params.plan.priceInr * matched.discountValue) / 100))
        );

  return { valid: true, coupon: matched, discountAmount };
}

interface OrderRow {
  id: string;
  user_id: string;
  user_name: string | null;
  user_email: string | null;
  plan_id: string;
  plan_name: string;
  idempotency_key: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  original_amount: number;
  discount_amount: number;
  wallet_applied: number;
  final_amount: number;
  coupon_code: string | null;
  status: string;
  payment_method: string | null;
  receipt_number: string | null;
  created_at: string;
  paid_at: string | null;
}

function mapOrderRow(row: OrderRow): OrderRecord {
  const status: OrderRecord['status'] =
    row.status === 'paid' || row.status === 'failed' || row.status === 'refunded'
      ? row.status
      : 'created';
  const planId: PricingPlan['id'] =
    row.plan_id === 'single' || row.plan_id === 'bundle' ? row.plan_id : 'free';
  return {
    id: row.id,
    userId: row.user_id,
    userName: row.user_name || 'Aspirant',
    userEmail: row.user_email || '',
    planId,
    planName: row.plan_name,
    idempotencyKey: row.idempotency_key,
    razorpayOrderId: row.razorpay_order_id || undefined,
    razorpayPaymentId: row.razorpay_payment_id || undefined,
    originalAmount: Number(row.original_amount) || 0,
    discountAmount: Number(row.discount_amount) || 0,
    walletApplied: Number(row.wallet_applied) || 0,
    finalAmount: Number(row.final_amount) || 0,
    couponCode: row.coupon_code || undefined,
    status,
    paymentMethod: row.payment_method || 'razorpay',
    receiptNumber: row.receipt_number || undefined,
    createdAt: row.created_at,
    paidAt: row.paid_at || undefined,
  };
}

export async function createOrderInSupabase(params: {
  user: UserProfile;
  plan: PricingPlan;
  idempotencyKey: string;
  originalAmount: number;
  discountAmount: number;
  walletApplied: number;
  finalAmount: number;
  couponCode?: string;
}): Promise<{ order: OrderRecord | null; error?: string }> {
  if (!supabase || !isSupabaseConfigured) {
    return { order: null, error: 'Supabase is not configured.' };
  }

  // Idempotency check: reuse existing order if the same idempotency key was already created
  const { data: existing } = await supabase
    .from('orders')
    .select('*')
    .eq('idempotency_key', params.idempotencyKey)
    .maybeSingle();

  if (existing) {
    return { order: mapOrderRow(existing as OrderRow) };
  }

  const receiptNumber = `ML-${new Date().getFullYear()}-${params.idempotencyKey
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(-8)
    .toUpperCase()}`;

  const { data, error } = await supabase
    .from('orders')
    .insert({
      user_id: params.user.id,
      user_name: params.user.name,
      user_email: params.user.email,
      plan_id: params.plan.id,
      plan_name: params.plan.name,
      idempotency_key: params.idempotencyKey,
      original_amount: params.originalAmount,
      discount_amount: params.discountAmount,
      wallet_applied: params.walletApplied,
      final_amount: params.finalAmount,
      coupon_code: params.couponCode ? params.couponCode.trim().toUpperCase() : null,
      status: 'created',
      payment_method: params.finalAmount === 0 ? 'wallet_coupon' : 'razorpay',
      receipt_number: receiptNumber,
    })
    .select('*')
    .single();

  if (error || !data) {
    return { order: null, error: error?.message || 'Failed to create order.' };
  }

  return { order: mapOrderRow(data as OrderRow) };
}

export async function fulfillZeroRupeeOrderInSupabase(params: {
  order: OrderRecord;
  user: UserProfile;
  coupon?: CouponItem;
}): Promise<{ ok: boolean; updatedOrder?: OrderRecord; nextWalletBalance: number; error?: string }> {
  if (!supabase || params.order.finalAmount !== 0) {
    return {
      ok: false,
      nextWalletBalance: params.user.walletBalance,
      error: 'Zero-rupee fulfillment only applies when Final Payable is ₹0.',
    };
  }

  const paidAt = new Date().toISOString();
  const { data: orderData, error: orderErr } = await supabase
    .from('orders')
    .update({
      status: 'paid',
      razorpay_payment_id: 'ZERO_PAY_WALLET_COUPON',
      paid_at: paidAt,
    })
    .eq('id', params.order.id)
    .eq('user_id', params.user.id)
    .select('*')
    .single();

  if (orderErr || !orderData) {
    return {
      ok: false,
      nextWalletBalance: params.user.walletBalance,
      error: orderErr?.message || 'Unable to complete ₹0 checkout.',
    };
  }

  const nextWallet = Math.max(0, params.user.walletBalance - params.order.walletApplied);
  await supabase
    .from('profiles')
    .update({
      plan: params.order.planId,
      wallet_balance: nextWallet,
    })
    .eq('id', params.user.id);

  if (params.order.walletApplied > 0) {
    await supabase.from('wallet_transactions').insert({
      user_id: params.user.id,
      type: 'debit',
      amount: params.order.walletApplied,
      points: 0,
      reason: `Applied toward ${params.order.planName} (${params.order.receiptNumber || params.order.id})`,
      reference_id: params.order.id,
    });
  }

  // Note: Per business rule, free grants (finalAmount === 0) NEVER earn creator commissions.
  return {
    ok: true,
    updatedOrder: mapOrderRow(orderData as OrderRow),
    nextWalletBalance: nextWallet,
  };
}

export async function fetchUserOrdersFromSupabase(userId: string): Promise<OrderRecord[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) {
    console.warn('[Supabase] Error loading user orders:', error.message);
    return null;
  }
  return (data as OrderRow[]).map(mapOrderRow);
}

export async function fetchAllOrdersFromSupabase(): Promise<OrderRecord[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.warn('[Supabase] Error loading all orders:', error.message);
    return null;
  }
  return (data as OrderRow[]).map(mapOrderRow);
}

export async function adminMarkOrderPaidInSupabase(
  order: OrderRecord,
  coupons: CouponItem[]
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const paidAt = new Date().toISOString();
  const { error } = await supabase
    .from('orders')
    .update({ status: 'paid', paid_at: paidAt })
    .eq('id', order.id);

  if (error) return { ok: false, error: error.message };

  await supabase.from('profiles').update({ plan: order.planId }).eq('id', order.userId);

  if (order.couponCode && order.finalAmount > 0) {
    const matchedCoupon = coupons.find(
      (c) => c.code.toUpperCase() === order.couponCode?.toUpperCase()
    );
    if (
      matchedCoupon &&
      matchedCoupon.creatorUserId &&
      matchedCoupon.creatorUserId !== order.userId
    ) {
      const commissionAmount = Math.round(order.finalAmount * 0.15);
      if (commissionAmount > 0) {
        await supabase.from('creator_commissions').upsert(
          {
            creator_user_id: matchedCoupon.creatorUserId,
            creator_name: matchedCoupon.creatorName || 'Creator Partner',
            coupon_code: matchedCoupon.code,
            order_id: order.id,
            buyer_user_id: order.userId,
            buyer_name: order.userName,
            order_amount: order.finalAmount,
            commission_rate: 0.15,
            commission_amount: commissionAmount,
            status: 'pending',
          },
          { onConflict: 'order_id' }
        );
      }
    }
  }
  return { ok: true };
}

export async function refundOrderInSupabase(
  orderId: string
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const { error: orderErr } = await supabase
    .from('orders')
    .update({ status: 'refunded' })
    .eq('id', orderId);

  if (orderErr) return { ok: false, error: orderErr.message };

  // Mark any linked creator commissions as 'void'
  const { error: commErr } = await supabase
    .from('creator_commissions')
    .update({ status: 'void' })
    .eq('order_id', orderId);

  if (commErr) {
    console.warn('[Supabase] Error voiding commission on refund:', commErr.message);
  }

  return { ok: true };
}

interface WalletTxRow {
  id: string;
  user_id: string;
  type: string;
  amount: number;
  points: number;
  reason: string;
  reference_id: string | null;
  created_at: string;
}

export async function fetchWalletTransactionsFromSupabase(
  userId: string
): Promise<WalletTransaction[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('wallet_transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) {
    console.warn('[Supabase] Error loading wallet transactions:', error.message);
    return null;
  }
  return (data as WalletTxRow[]).map((r) => ({
    id: r.id,
    userId: r.user_id,
    type: r.type === 'debit' ? 'debit' : 'credit',
    amount: Number(r.amount) || 0,
    points: Number(r.points) || 0,
    reason: r.reason,
    referenceId: r.reference_id || undefined,
    createdAt: r.created_at,
  }));
}

interface CommissionRow {
  id: string;
  creator_user_id: string | null;
  creator_name: string | null;
  coupon_code: string;
  order_id: string;
  buyer_user_id: string;
  buyer_name: string | null;
  order_amount: number;
  commission_rate: number;
  commission_amount: number;
  status: string;
  created_at: string;
}

export async function fetchCreatorCommissionsFromSupabase(
  creatorUserId?: string
): Promise<CreatorCommission[] | null> {
  if (!supabase) return null;
  let query = supabase
    .from('creator_commissions')
    .select('*')
    .order('created_at', { ascending: false });
  if (creatorUserId) {
    query = query.eq('creator_user_id', creatorUserId);
  }
  const { data, error } = await query;
  if (error) {
    console.warn('[Supabase] Error loading creator commissions:', error.message);
    return null;
  }
  return (data as CommissionRow[]).map((r) => ({
    id: r.id,
    creatorUserId: r.creator_user_id || undefined,
    creatorName: r.creator_name || 'Creator Partner',
    couponCode: r.coupon_code,
    orderId: r.order_id,
    buyerUserId: r.buyer_user_id,
    buyerName: r.buyer_name || 'Aspirant',
    orderAmount: Number(r.order_amount) || 0,
    commissionRate: Number(r.commission_rate) || 0.15,
    commissionAmount: Number(r.commission_amount) || 0,
    status: r.status === 'paid' || r.status === 'void' ? r.status : 'pending',
    createdAt: r.created_at,
  }));
}

export async function updateCommissionStatusInSupabase(
  commissionId: string,
  status: CreatorCommission['status']
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false };
  const { error } = await supabase
    .from('creator_commissions')
    .update({ status })
    .eq('id', commissionId);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

// -------------------- MOCK TESTS, QUESTIONS & BANNERS (DYNAMIC ADMIN SYNC) --------------------

interface MockTestRow {
  id: string;
  exam_id?: string | null;
  title: string;
  title_hi?: string | null;
  exam_code: string;
  type: string;
  year?: number | null;
  questions_count: number;
  duration_minutes: number;
  total_marks: number;
  marks_per_correct?: number | null;
  negative_marking?: number | null;
  has_fifth_option_e?: boolean | null;
  blank_penalty_enabled?: boolean | null;
  language_mode?: string | null;
  sections?: MockTestSection[] | null;
  is_free: boolean;
  attempts_count?: number | null;
  difficulty?: string | null;
  status: string;
  question_ids: string[] | null;
  description?: string | null;
  is_sample?: boolean | null;
}

function mapMockTestRow(row: MockTestRow): MockTestItem {
  const mode =
    row.language_mode === 'hindi_only' || row.language_mode === 'english_only'
      ? row.language_mode
      : 'bilingual';
  return {
    id: row.id,
    examId: row.exam_id || undefined,
    title: row.title,
    titleHi: row.title_hi || row.title,
    examCode: row.exam_code,
    type:
      row.type === 'pyq' || row.type === 'sectional' || row.type === 'remedial'
        ? row.type
        : 'mock',
    year: typeof row.year === 'number' ? row.year : undefined,
    questionsCount: Number(row.questions_count) || (row.question_ids?.length ?? 0),
    durationMinutes: Number(row.duration_minutes) || 60,
    totalMarks: Number(row.total_marks) || 100,
    marksPerCorrect:
      typeof row.marks_per_correct === 'number' ? row.marks_per_correct : undefined,
    negativeMarking:
      typeof row.negative_marking === 'number' ? row.negative_marking : undefined,
    hasFifthOptionE:
      typeof row.has_fifth_option_e === 'boolean' ? row.has_fifth_option_e : undefined,
    blankPenaltyEnabled:
      typeof row.blank_penalty_enabled === 'boolean' ? row.blank_penalty_enabled : undefined,
    languageMode: mode as PaperLanguageMode,
    sections: Array.isArray(row.sections) ? row.sections : undefined,
    isFree: Boolean(row.is_free),
    attemptsCount: Number(row.attempts_count || 0),
    difficulty:
      row.difficulty === 'Easy' || row.difficulty === 'Hard' ? row.difficulty : 'Moderate',
    status: row.status === 'Draft' ? 'Draft' : 'Published',
    questionIds: Array.isArray(row.question_ids) ? row.question_ids : [],
    description: row.description || undefined,
    isSample: Boolean(row.is_sample),
  };
}

function toMockTestRow(test: MockTestItem): MockTestRow {
  return {
    id: test.id,
    exam_id: test.examId || null,
    title: test.title,
    title_hi: test.titleHi || test.title,
    exam_code: test.examCode,
    type: test.type,
    year: typeof test.year === 'number' ? test.year : null,
    questions_count: test.questionsCount,
    duration_minutes: test.durationMinutes,
    total_marks: test.totalMarks,
    marks_per_correct: typeof test.marksPerCorrect === 'number' ? test.marksPerCorrect : null,
    negative_marking: typeof test.negativeMarking === 'number' ? test.negativeMarking : null,
    has_fifth_option_e: typeof test.hasFifthOptionE === 'boolean' ? test.hasFifthOptionE : true,
    blank_penalty_enabled:
      typeof test.blankPenaltyEnabled === 'boolean' ? test.blankPenaltyEnabled : true,
    language_mode: test.languageMode || 'bilingual',
    sections: Array.isArray(test.sections) ? test.sections : [],
    is_free: test.isFree,
    attempts_count: test.attemptsCount || 0,
    difficulty: test.difficulty,
    status: test.status,
    question_ids: test.questionIds,
    description: test.description || null,
    is_sample: Boolean(test.isSample),
  };
}

export async function fetchMockTestsFromSupabase(): Promise<MockTestItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('mock_tests').select('*');
  if (error) {
    if (!isMissingTableError(error)) {
      console.warn('[Supabase] Error loading mock_tests:', error.message);
    }
    return null;
  }
  return (data as MockTestRow[]).map(mapMockTestRow);
}

export async function upsertMockTestInSupabase(test: MockTestItem): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase
    .from('mock_tests')
    .upsert(toMockTestRow(test), { onConflict: 'id' });
  if (error) {
    if (!isMissingTableError(error)) {
      console.warn('[Supabase] Error saving mock_test:', error.message);
    }
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
}

export async function deleteMockTestInSupabase(id: string): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase.from('mock_tests').delete().eq('id', id);
  if (error) {
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
}

interface QuestionRow {
  id: string;
  exam_code: string;
  subject: string;
  section_id?: string | null;
  language_mode?: string | null;
  difficulty?: string | null;
  question_en: string;
  question_hi: string;
  options_en: [string, string, string, string];
  options_hi: [string, string, string, string];
  correct_index: number;
  explanation_en: string;
  explanation_hi: string;
  year_tag?: string | null;
  is_sample?: boolean | null;
}

function mapQuestionRow(row: QuestionRow): QuestionItem {
  const mode =
    row.language_mode === 'hindi_only' || row.language_mode === 'english_only'
      ? row.language_mode
      : 'bilingual';
  return {
    id: row.id,
    examCode: row.exam_code,
    subject: row.subject,
    sectionId: row.section_id || undefined,
    languageMode: mode as PaperLanguageMode,
    difficulty:
      row.difficulty === 'Easy' || row.difficulty === 'Hard' ? row.difficulty : 'Moderate',
    questionEn: row.question_en,
    questionHi: row.question_hi || row.question_en,
    optionsEn: row.options_en,
    optionsHi: row.options_hi || row.options_en,
    correctIndex: ([0, 1, 2, 3].includes(row.correct_index) ? row.correct_index : 0) as
      | 0
      | 1
      | 2
      | 3,
    explanationEn: row.explanation_en || '',
    explanationHi: row.explanation_hi || row.explanation_en || '',
    yearTag: row.year_tag || undefined,
    isSample: Boolean(row.is_sample),
  };
}

function toQuestionRow(q: QuestionItem): QuestionRow {
  return {
    id: q.id,
    exam_code: q.examCode,
    subject: q.subject,
    section_id: q.sectionId || null,
    language_mode: q.languageMode || 'bilingual',
    difficulty: q.difficulty,
    question_en: q.questionEn,
    question_hi: q.questionHi,
    options_en: q.optionsEn,
    options_hi: q.optionsHi,
    correct_index: q.correctIndex,
    explanation_en: q.explanationEn,
    explanation_hi: q.explanationHi,
    year_tag: q.yearTag || null,
    is_sample: Boolean(q.isSample),
  };
}

export async function fetchQuestionsFromSupabase(): Promise<QuestionItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('questions').select('*');
  if (error) {
    if (!isMissingTableError(error)) {
      console.warn('[Supabase] Error loading questions:', error.message);
    }
    return null;
  }
  return (data as QuestionRow[]).map(mapQuestionRow);
}

export async function upsertQuestionInSupabase(q: QuestionItem): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase
    .from('questions')
    .upsert(toQuestionRow(q), { onConflict: 'id' });
  if (error) {
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
}

export async function deleteQuestionInSupabase(id: string): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase.from('questions').delete().eq('id', id);
  if (error) {
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
}

interface BannerRow {
  id: string;
  title: string;
  subtitle: string;
  cta_text: string;
  placement: string;
  active: boolean;
  is_sample?: boolean | null;
}

export async function fetchBannersFromSupabase(): Promise<BannerItem[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from('site_banners').select('*');
  if (error) {
    if (!isMissingTableError(error)) {
      console.warn('[Supabase] Error loading site_banners:', error.message);
    }
    return null;
  }
  return (data as BannerRow[]).map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: r.subtitle,
    ctaText: r.cta_text || 'Start Free Mock Test',
    placement:
      r.placement === 'Student Top' || r.placement === 'Checkout'
        ? r.placement
        : 'Hero Ribbon',
    active: Boolean(r.active),
    isSample: Boolean(r.is_sample),
  }));
}

export async function upsertBannerInSupabase(banner: BannerItem): Promise<DbWriteResult> {
  if (!supabase) return { ok: false, notConfigured: true };
  const { error } = await supabase.from('site_banners').upsert(
    {
      id: banner.id,
      title: banner.title,
      subtitle: banner.subtitle,
      cta_text: banner.ctaText,
      placement: banner.placement,
      active: banner.active,
      is_sample: Boolean(banner.isSample),
    },
    { onConflict: 'id' }
  );
  if (error) {
    return { ok: false, error: error.message, missingTable: isMissingTableError(error) };
  }
  return { ok: true };
}

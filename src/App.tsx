import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, Info, X } from 'lucide-react';
import {
  AppView,
  BannerItem,
  CampaignItem,
  ContentRegisterItem,
  CouponItem,
  CreatorCommission,
  CurrentAffairsArticle,
  EmailOfferItem,
  ExamAttemptMode,
  ExamCode,
  ExamItem,
  ExamWatchlistRecord,
  LanguageMode,
  LeaderboardEntry,
  MockTestItem,
  OrderRecord,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SiteSettings,
  SupportTicket,
  TestAttemptRecord,
  UserProfile,
  WalletTransaction,
} from './types';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_BANNERS,
  INITIAL_CAMPAIGNS,
  INITIAL_CONTENT_REGISTER,
  INITIAL_COUPONS,
  INITIAL_CURRENT_AFFAIRS,
  INITIAL_EMAIL_OFFERS,
  INITIAL_EXAMS,
  INITIAL_MOCK_TESTS,
  INITIAL_PRICING_PLANS,
  INITIAL_QUALITY_AUDITS,
  INITIAL_QUESTIONS,
  INITIAL_REFERRALS,
  INITIAL_REGISTERED_STUDENTS,
  INITIAL_SUPPORT_TICKETS,
} from './data/mockData';
import { isSupabaseConfigured, supabase } from './lib/supabase.js';
import {
  DbWriteResult,
  adminMarkOrderPaidInSupabase,
  deleteCurrentAffairsInSupabase,
  deleteMockTestInSupabase,
  deleteQuestionInSupabase,
  fetchAllOrdersFromSupabase,
  fetchAllStudentProfiles,
  fetchBannersFromSupabase,
  fetchCouponsFromSupabase,
  fetchCreatorCommissionsFromSupabase,
  fetchCurrentAffairsFromSupabase,
  fetchExamWatchlists,
  fetchExamsFromSupabase,
  fetchLeaderboardFromSupabase,
  fetchMockTestsFromSupabase,
  fetchPlansFromSupabase,
  fetchProfileById,
  fetchQuestionsFromSupabase,
  fetchSiteSettingsFromSupabase,
  fetchUserAttemptsFromSupabase,
  fetchUserOrdersFromSupabase,
  fetchWalletTransactionsFromSupabase,
  incrementReferralClickInSupabase,
  mergeExamsWithDefaults,
  refundOrderInSupabase,
  saveExamWatchlistEntry,
  saveSiteSettingsToSupabase,
  saveTestAttemptToSupabase,
  seedExamsIfEmptyInSupabase,
  signOutFromSupabase,
  updateCommissionStatusInSupabase,
  updateProfileInSupabase,
  upsertBannerInSupabase,
  upsertCouponInSupabase,
  upsertCurrentAffairsInSupabase,
  upsertExamInSupabase,
  upsertMockTestInSupabase,
  upsertPlanInSupabase,
  upsertQuestionInSupabase,
} from './lib/supabaseData';
import { STORAGE_KEYS, loadLocalArrayStrict, loadLocalState, saveLocalState } from './lib/localStore';
import { mergeMockTestsWithDefaults, mergeQuestionsWithDefaults } from './data/cetQuestionBank';
import { sanitizeBrandUrl } from './components/ui/JharokhaMotif';
import { GuestHomeView } from './components/landing/GuestHomeView';
import { StudentPortalView } from './components/student/StudentPortalView';
import { AdminPanelView } from './components/admin/AdminPanelView';
import { AuthModal } from './components/modals/AuthModal';
import { CheckoutModal } from './components/modals/CheckoutModal';
import { CurrentAffairsModal } from './components/modals/CurrentAffairsModal';
import { SyllabusModal } from './components/modals/SyllabusModal';
import { CbtTestModal } from './components/test/CbtTestModal';
import { LanguageSelectionModal, useLanguage } from './contexts/LanguageContext';
import { CetStudyHub } from './components/cet/CetStudyHub';
import { ExamWatchlistModal } from './components/modals/ExamWatchlistModal';

// Synchronous session recovery helper to prevent redirecting to guest home on page refresh
const getInitialStoredSession = () => {
  if (typeof window === 'undefined') {
    return { user: null, token: null, view: 'guest' as AppView };
  }
  try {
    const rawUser = window.localStorage.getItem('marulakshya_current_user');
    const token = window.localStorage.getItem('marulakshya_auth_token');
    const savedView = window.localStorage.getItem('marulakshya_view') as AppView | null;
    const user: UserProfile | null = rawUser ? JSON.parse(rawUser) : null;

    let initialView: AppView = 'guest';
    if (user && token) {
      if (savedView === 'admin' && user.role === 'admin') {
        initialView = 'admin';
      } else if (savedView === 'student' || user.role === 'student') {
        initialView = 'student';
      } else if (user.role === 'admin') {
        initialView = savedView === 'guest' ? 'guest' : 'admin';
      }
    }
    return { user, token, view: initialView };
  } catch (err) {
    console.error('Failed to parse cached session:', err);
    return { user: null, token: null, view: 'guest' as AppView };
  }
};

export default function App() {
  const { lang } = useLanguage();
  const initialSession = getInitialStoredSession();
  const [view, setView] = useState<AppView>(initialSession.view);
  const [showCetHub, setShowCetHub] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(initialSession.user);
  const [authToken, setAuthToken] = useState<string | null>(initialSession.token);
  const [watchlists, setWatchlists] = useState<ExamWatchlistRecord[]>([]);
  const [watchlistModalExam, setWatchlistModalExam] = useState<ExamItem | null>(null);
  const [adminPreviewTarget, setAdminPreviewTarget] = useState<'none' | 'guest' | 'student'>('none');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.ATTEMPTS, [])
  );
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // Global toast notifications for live Admin & DB sync feedback
  const [toasts, setToasts] = useState<
    { id: string; type: 'success' | 'error' | 'warning' | 'info'; message: string }[]
  >([]);

  const pushToast = useCallback(
    (type: 'success' | 'error' | 'warning' | 'info', message: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, type === 'error' ? 7500 : 4200);
    },
    []
  );

  const reportDbResult = useCallback(
    (label: string, res: DbWriteResult) => {
      if (res.ok) {
        if (res.error) {
          pushToast('warning', `${label}: ${res.error}`);
        } else {
          pushToast('success', `${label} saved & synced to database.`);
        }
      } else if (res.notConfigured) {
        pushToast('info', `${label} saved locally (Supabase not connected).`);
      } else if (res.missingTable) {
        pushToast(
          'warning',
          `${label} saved locally. DB table not created yet — run the SQL migration to sync across devices.`
        );
      } else {
        pushToast(
          'error',
          `DB Sync Failed (${label}): ${res.error || 'Unknown error. Check RLS policy / permissions.'}`
        );
      }
    },
    [pushToast]
  );

  // Shared Interactive Platform State — Single Source of Truth (Supabase + localStorage cache)
  const [exams, setExams] = useState<ExamItem[]>(() =>
    mergeExamsWithDefaults(
      loadLocalState(
        STORAGE_KEYS.EXAMS,
        INITIAL_EXAMS.map((ex) => ({ ...ex, mode: ex.mode || 'OMR' }))
      )
    )
  );
  const [activeExamId, setActiveExamId] = useState<string>(() => {
    const cachedExams = loadLocalState(STORAGE_KEYS.EXAMS, INITIAL_EXAMS);
    return cachedExams[0]?.id || INITIAL_EXAMS[0].id;
  });
  const [students, setStudents] = useState<UserProfile[]>(INITIAL_REGISTERED_STUDENTS);
  const [currentAffairs, setCurrentAffairs] = useState<CurrentAffairsArticle[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.CURRENT_AFFAIRS, INITIAL_CURRENT_AFFAIRS).filter(
      (a) => !a.isSample
    )
  );
  const [questions, setQuestions] = useState<QuestionItem[]>(() =>
    mergeQuestionsWithDefaults(
      loadLocalArrayStrict(STORAGE_KEYS.QUESTIONS, INITIAL_QUESTIONS),
      INITIAL_QUESTIONS
    )
  );
  const [mockTests, setMockTests] = useState<MockTestItem[]>(() =>
    mergeMockTestsWithDefaults(
      loadLocalArrayStrict(STORAGE_KEYS.MOCK_TESTS, INITIAL_MOCK_TESTS),
      INITIAL_MOCK_TESTS
    )
  );
  const [audits, setAudits] = useState<QualityAuditItem[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.AUDITS, INITIAL_QUALITY_AUDITS).filter((a) => !a.isSample)
  );
  const [referrals, setReferrals] = useState<ReferralRecord[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.REFERRALS, INITIAL_REFERRALS).filter((r) => !r.isSample)
  );
  const [contentRegister, setContentRegister] = useState<ContentRegisterItem[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.CONTENT_REGISTER, INITIAL_CONTENT_REGISTER).filter(
      (c) => !c.isSample
    )
  );
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>(() =>
    loadLocalState(STORAGE_KEYS.PLANS, INITIAL_PRICING_PLANS)
  );
  const [coupons, setCoupons] = useState<CouponItem[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.COUPONS, INITIAL_COUPONS).filter((c) => !c.isSample)
  );
  const [banners, setBanners] = useState<BannerItem[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.BANNERS, INITIAL_BANNERS)
  );
  const [emails, setEmails] = useState<EmailOfferItem[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.EMAILS, INITIAL_EMAIL_OFFERS).filter((em) => !em.isSample)
  );
  const [tickets, setTickets] = useState<SupportTicket[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.TICKETS, INITIAL_SUPPORT_TICKETS).filter((t) => !t.isSample)
  );
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(() =>
    loadLocalArrayStrict(STORAGE_KEYS.CAMPAIGNS, INITIAL_CAMPAIGNS).filter((cmp) => !cmp.isSample)
  );
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() =>
    loadLocalState(STORAGE_KEYS.SITE_SETTINGS, DEFAULT_SITE_SETTINGS)
  );

  // Phase 6: Orders, Wallet, Creator Commissions & Referral Capture
  const [userOrders, setUserOrders] = useState<OrderRecord[]>([]);
  const [allOrders, setAllOrders] = useState<OrderRecord[]>([]);
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([]);
  const [userCommissions, setUserCommissions] = useState<CreatorCommission[]>([]);
  const [allCommissions, setAllCommissions] = useState<CreatorCommission[]>([]);
  const [pendingRefCode, setPendingRefCode] = useState<string>('');
  const [checkoutPlan, setCheckoutPlan] = useState<PricingPlan | null>(null);
  const refTrackedRef = useRef(false);

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [authDefaultExam, setAuthDefaultExam] = useState<ExamCode>('CET-Grad');
  const [activeArticle, setActiveArticle] = useState<CurrentAffairsArticle | null>(null);
  const [activeSyllabusExam, setActiveSyllabusExam] = useState<ExamItem | null>(null);
  const [activeTest, setActiveTest] = useState<MockTestItem | null>(null);
  const [activeTestExam, setActiveTestExam] = useState<ExamItem | null>(null);
  const [activeTestLang, setActiveTestLang] = useState<LanguageMode>('en');

  const activeUserIdRef = useRef<string | null>(null);
  activeUserIdRef.current = currentUser?.id ?? null;

  const activeExam =
    exams.find((ex) => ex.id === activeExamId) ||
    exams.find((ex) => ex.code === currentUser?.targetExam) ||
    exams[0];

  const isAdminAuthenticated = Boolean(currentUser && currentUser.role === 'admin' && authToken);
  const isStudentAuthenticated = Boolean(currentUser && authToken);

  const refreshUserWalletAndOrders = useCallback(async (userId: string, isAdmin = false) => {
    const [freshProfile, ordersRes, txRes, userCommsRes, adminOrdersRes, adminCommsRes] =
      await Promise.all([
        fetchProfileById(userId),
        fetchUserOrdersFromSupabase(userId),
        fetchWalletTransactionsFromSupabase(userId),
        fetchCreatorCommissionsFromSupabase(userId),
        isAdmin ? fetchAllOrdersFromSupabase() : Promise.resolve(null),
        isAdmin ? fetchCreatorCommissionsFromSupabase() : Promise.resolve(null),
      ]);

    if (freshProfile) setCurrentUser(freshProfile);
    if (ordersRes) setUserOrders(ordersRes);
    if (txRes) setWalletTransactions(txRes);
    if (userCommsRes) setUserCommissions(userCommsRes);
    if (adminOrdersRes) setAllOrders(adminOrdersRes);
    if (adminCommsRes) setAllCommissions(adminCommsRes);
  }, []);

  const hydrateUserSession = useCallback(
    async (user: UserProfile, token: string, shouldRedirect: boolean) => {
      setCurrentUser(user);
      setAuthToken(token);
      if (user.activeExamId) {
        setActiveExamId(user.activeExamId);
      }

      if (typeof window !== 'undefined') {
        window.localStorage.setItem('marulakshya_current_user', JSON.stringify(user));
        window.localStorage.setItem('marulakshya_auth_token', token);
      }

      if (user.role === 'admin') {
        setAdminPreviewTarget('none');
      }
      if (shouldRedirect) {
        const nextView = user.role === 'admin' ? 'admin' : 'student';
        setView(nextView);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('marulakshya_view', nextView);
        }
      }

      const [
        userAttempts,
        ordersRes,
        txRes,
        userCommsRes,
        adminNews,
        allProfiles,
        adminOrdersRes,
        adminCommsRes,
      ] = await Promise.all([
        fetchUserAttemptsFromSupabase(user.id),
        fetchUserOrdersFromSupabase(user.id),
        fetchWalletTransactionsFromSupabase(user.id),
        fetchCreatorCommissionsFromSupabase(user.id),
        user.role === 'admin' ? fetchCurrentAffairsFromSupabase(true) : Promise.resolve(null),
        user.role === 'admin' ? fetchAllStudentProfiles() : Promise.resolve(null),
        user.role === 'admin' ? fetchAllOrdersFromSupabase() : Promise.resolve(null),
        user.role === 'admin' ? fetchCreatorCommissionsFromSupabase() : Promise.resolve(null),
      ]);

      if (userAttempts) {
        setAttempts(userAttempts);
        saveLocalState(STORAGE_KEYS.ATTEMPTS, userAttempts);
      }
      if (ordersRes) setUserOrders(ordersRes);
      if (txRes) setWalletTransactions(txRes);
      if (userCommsRes) setUserCommissions(userCommsRes);
      if (adminNews) {
        const cleanAdminNews = adminNews.filter((a) => !a.isSample);
        setCurrentAffairs(cleanAdminNews);
        saveLocalState(STORAGE_KEYS.CURRENT_AFFAIRS, cleanAdminNews);
      }
      if (allProfiles) setStudents(allProfiles.filter((p) => p.role !== 'admin'));
      if (adminOrdersRes) setAllOrders(adminOrdersRes);
      if (adminCommsRes) setAllCommissions(adminCommsRes);

      if (user.role === 'admin' && isSupabaseConfigured) {
        await seedExamsIfEmptyInSupabase(INITIAL_EXAMS);
        const [refreshedExams, refreshedTests, refreshedQs, refreshedBanners] = await Promise.all([
          fetchExamsFromSupabase(),
          fetchMockTestsFromSupabase(),
          fetchQuestionsFromSupabase(),
          fetchBannersFromSupabase(),
        ]);
        if (refreshedExams && refreshedExams.length > 0) {
          setExams(refreshedExams);
          saveLocalState(STORAGE_KEYS.EXAMS, refreshedExams);
        }
        if (refreshedTests && refreshedTests.length > 0) {
          const mergedTests = mergeMockTestsWithDefaults(refreshedTests, INITIAL_MOCK_TESTS);
          setMockTests(mergedTests);
          saveLocalState(STORAGE_KEYS.MOCK_TESTS, mergedTests);
        }
        if (refreshedQs && refreshedQs.length > 0) {
          const mergedQs = mergeQuestionsWithDefaults(refreshedQs, INITIAL_QUESTIONS);
          setQuestions(mergedQs);
          saveLocalState(STORAGE_KEYS.QUESTIONS, mergedQs);
        }
        if (refreshedBanners && refreshedBanners.length > 0) {
          setBanners(refreshedBanners);
          saveLocalState(STORAGE_KEYS.BANNERS, refreshedBanners);
        }
      }
    },
    []
  );

  // Sync view state & watchlists into localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('marulakshya_view', view);
    }
  }, [view]);

  useEffect(() => {
    saveLocalState(STORAGE_KEYS.EXAMS, exams);
  }, [exams]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.MOCK_TESTS, mockTests);
  }, [mockTests]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.QUESTIONS, questions);
  }, [questions]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.CURRENT_AFFAIRS, currentAffairs);
  }, [currentAffairs]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.PLANS, pricingPlans);
  }, [pricingPlans]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.COUPONS, coupons);
  }, [coupons]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.BANNERS, banners);
  }, [banners]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.TICKETS, tickets);
  }, [tickets]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.CAMPAIGNS, campaigns);
  }, [campaigns]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.AUDITS, audits);
  }, [audits]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.CONTENT_REGISTER, contentRegister);
  }, [contentRegister]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.REFERRALS, referrals);
  }, [referrals]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.EMAILS, emails);
  }, [emails]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.SITE_SETTINGS, siteSettings);
  }, [siteSettings]);
  useEffect(() => {
    saveLocalState(STORAGE_KEYS.ATTEMPTS, attempts);
  }, [attempts]);

  // Capture ?ref=CODE query param once on visit and record referral click in Supabase
  useEffect(() => {
    if (refTrackedRef.current || typeof window === 'undefined') return;
    refTrackedRef.current = true;
    const params = new URLSearchParams(window.location.search);
    const urlRef = params.get('ref')?.trim().toUpperCase() || '';
    const storedRef = window.localStorage.getItem('marulakshya_ref_code') || '';
    const resolvedRef = urlRef || storedRef;
    if (resolvedRef) {
      setPendingRefCode(resolvedRef);
    }
    if (urlRef) {
      window.localStorage.setItem('marulakshya_ref_code', urlRef);
      void incrementReferralClickInSupabase(urlRef);
    }
  }, []);

  // Bootstrap public Supabase data + Auth session listener
  useEffect(() => {
    let mounted = true;

    const loadPublicData = async () => {
      if (!isSupabaseConfigured) return;

      const [
        dbSettings,
        dbExams,
        dbNews,
        dbPlans,
        dbCoupons,
        dbMockTests,
        dbQuestions,
        dbBanners,
        dbWatchlists,
      ] = await Promise.all([
        fetchSiteSettingsFromSupabase(),
        fetchExamsFromSupabase(),
        fetchCurrentAffairsFromSupabase(false),
        fetchPlansFromSupabase(),
        fetchCouponsFromSupabase(),
        fetchMockTestsFromSupabase(),
        fetchQuestionsFromSupabase(),
        fetchBannersFromSupabase(),
        Promise.resolve(fetchExamWatchlists()),
      ]);

      if (!mounted) return;

      if (dbSettings) setSiteSettings(dbSettings);
      if (dbExams && dbExams.length > 0) setExams(dbExams);
      if (dbNews) setCurrentAffairs(dbNews.filter((a) => !a.isSample));
      if (dbPlans && dbPlans.length > 0) setPricingPlans(dbPlans);
      if (dbCoupons) setCoupons(dbCoupons.filter((c) => !c.isSample));
      if (dbMockTests && dbMockTests.length > 0) {
        setMockTests(mergeMockTestsWithDefaults(dbMockTests, INITIAL_MOCK_TESTS));
      }
      if (dbQuestions && dbQuestions.length > 0) {
        setQuestions(mergeQuestionsWithDefaults(dbQuestions, INITIAL_QUESTIONS));
      }
      if (dbBanners && dbBanners.length > 0) setBanners(dbBanners);
      if (dbWatchlists && dbWatchlists.length > 0) setWatchlists(dbWatchlists);
    };

    void loadPublicData();

    const client = supabase;
    if (!client) {
      return () => {
        mounted = false;
      };
    }

    const restoreSession = async () => {
      const { data } = await client.auth.getSession();
      const session = data.session;
      if (!mounted || !session?.user) return;
      if (!currentUser || currentUser.id !== session.user.id || !authToken) {
        let profile = await fetchProfileById(session.user.id);
        if (!profile && currentUser && currentUser.id === session.user.id) {
          profile = currentUser;
        } else if (!profile) {
          const meta = session.user.user_metadata || {};
          profile = {
            id: session.user.id,
            name: meta.full_name || meta.name || session.user.email?.split('@')[0] || 'Aspirant',
            email: session.user.email || '',
            city: meta.city || 'Jaipur',
            phone: meta.phone || '',
            activeExamId: meta.active_exam_id || INITIAL_EXAMS[0].id,
            targetExam: (meta.target_exam as ExamCode) || 'CET-Grad',
            role: (meta.role as 'admin' | 'student') || (session.user.email?.includes('admin') ? 'admin' : 'student'),
            plan: 'free',
            testsAttempted: 0,
            averageScore: 0,
            rank: null,
            streakDays: 0,
            joinedAt: new Date().toISOString(),
            referralCode: session.user.id.slice(0, 8).toUpperCase(),
            walletBalance: 0,
            rewardPoints: 0,
            referralClicks: 0,
          };
        }
        if (!mounted || !profile) return;
        await hydrateUserSession(profile, session.access_token, false);
      }
    };

    void restoreSession();

    const { data: authListener } = client.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT' || !session?.user) {
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem('marulakshya_current_user');
          window.localStorage.removeItem('marulakshya_auth_token');
          window.localStorage.setItem('marulakshya_view', 'guest');
        }
        if (currentUser) {
          setCurrentUser(null);
          setAuthToken(null);
          setAttempts([]);
          setUserOrders([]);
          setAllOrders([]);
          setWalletTransactions([]);
          setUserCommissions([]);
          setAllCommissions([]);
          setAdminPreviewTarget('none');
          setView('guest');
        }
        return;
      }

      if (session?.user) {
        if (!currentUser || currentUser.id !== session.user.id || authToken !== session.access_token) {
          let profile = await fetchProfileById(session.user.id);
          if (!profile && currentUser && currentUser.id === session.user.id) {
            profile = currentUser;
          }
          if (mounted && profile) {
            await hydrateUserSession(profile, session.access_token, false);
          }
        }
      }
    });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [hydrateUserSession]);

  // Keep Leaderboard synced from Supabase test_attempts for the active exam
  useEffect(() => {
    let active = true;
    const refreshLeaderboard = async () => {
      if (!isSupabaseConfigured || !activeExam?.code) return;
      const rows = await fetchLeaderboardFromSupabase(activeExam.code, currentUser?.id);
      if (active && rows) {
        setLeaderboard(rows);
      }
    };
    void refreshLeaderboard();
    return () => {
      active = false;
    };
  }, [activeExam?.code, currentUser?.id, attempts.length]);

  // Route protection guard
  useEffect(() => {
    if (view === 'admin' && !isAdminAuthenticated) {
      setAdminPreviewTarget('none');
      setView(isStudentAuthenticated ? 'student' : 'guest');
    } else if (view === 'student' && !isStudentAuthenticated) {
      setView('guest');
    }
  }, [view, isAdminAuthenticated, isStudentAuthenticated]);

  // Sync browser document title & favicon with live siteSettings
  useEffect(() => {
    document.title = siteSettings.tagline
      ? `${siteSettings.siteName} — ${siteSettings.tagline}`
      : siteSettings.siteName;

    const iconHref =
      sanitizeBrandUrl(siteSettings.faviconUrl, true) ||
      sanitizeBrandUrl(siteSettings.logoUrl, true);
    const existingIcon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (iconHref) {
      if (existingIcon) {
        existingIcon.href = iconHref;
      } else {
        const link = document.createElement('link');
        link.rel = 'icon';
        link.href = iconHref;
        document.head.appendChild(link);
      }
    } else if (existingIcon) {
      existingIcon.remove();
    }
  }, [siteSettings]);

  const handleOpenAuth = (mode: 'login' | 'register', targetExam: ExamCode = 'RAS') => {
    setAuthMode(mode);
    setAuthDefaultExam(targetExam);
    setAuthModalOpen(true);
  };

  const handleChangeActiveExam = (examId: string) => {
    const nextExam = exams.find((ex) => ex.id === examId);
    if (!nextExam) return;
    setActiveExamId(nextExam.id);
    if (currentUser) {
      const updatedUser: UserProfile = {
        ...currentUser,
        activeExamId: nextExam.id,
        targetExam: nextExam.code,
      };
      setCurrentUser(updatedUser);
      setStudents((prev) =>
        prev.map((s) => (s.id === currentUser.id ? updatedUser : s))
      );
      void updateProfileInSupabase(currentUser.id, {
        active_exam_id: nextExam.id,
        target_exam: nextExam.code,
      });
    }
  };

  const handleAuthSuccess = (user: UserProfile, token: string) => {
    setAuthModalOpen(false);
    void hydrateUserSession(user, token, true);
  };

  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('marulakshya_current_user');
      window.localStorage.removeItem('marulakshya_auth_token');
      window.localStorage.setItem('marulakshya_view', 'guest');
    }
    await signOutFromSupabase();
    setCurrentUser(null);
    setAuthToken(null);
    setAttempts([]);
    setUserOrders([]);
    setAllOrders([]);
    setWalletTransactions([]);
    setUserCommissions([]);
    setAllCommissions([]);
    setCheckoutPlan(null);
    setAdminPreviewTarget('none');
    setView('guest');
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildStarterMockForExam = (exam: ExamItem): MockTestItem => {
    const matchingQIds = questions
      .filter((q) => q.examCode === exam.code)
      .map((q) => q.id);
    const fallbackQIds =
      matchingQIds.length > 0
        ? matchingQIds
        : questions.slice(0, 5).map((q) => q.id);

    return {
      id: `starter-mock-${exam.id}`,
      title: `${exam.title} — Practice Mock Set`,
      titleHi: `${exam.titleHi} — अभ्यास मॉक सेट`,
      examCode: exam.code,
      type: 'mock',
      questionsCount: fallbackQIds.length,
      durationMinutes: 20,
      totalMarks: fallbackQIds.length * 2,
      difficulty: 'Moderate',
      attemptsCount: 0,
      isFree: false,
      status: 'Published',
      questionIds: fallbackQIds,
    };
  };

  const isPaidUser = Boolean(
    currentUser &&
      (currentUser.role === 'admin' || (currentUser.plan && currentUser.plan !== 'free'))
  );

  const getPrimaryPaidPlan = () =>
    pricingPlans.find((p) => p.priceInr > 0 && p.id === 'single') ||
    pricingPlans.find((p) => p.priceInr > 0) ||
    pricingPlans[1] ||
    null;

  const isMockUnlockedFree = (test: MockTestItem) =>
    test.id === 'cet-g-mock-free-1' && test.isFree !== false;

  const handleLaunchTest = (
    test: MockTestItem,
    lang: LanguageMode = 'en',
    examOverride?: ExamItem
  ) => {
    const resolvedExam =
      examOverride || exams.find((ex) => ex.code === test.examCode) || activeExam;

    // Strictly allow ONLY 1 free mock test (cet-g-mock-free-1). All other tests are Premium.
    if (!isPaidUser && !isMockUnlockedFree(test)) {
      if (!currentUser) {
        handleOpenAuth('login', resolvedExam.code);
      } else {
        const paidPlan = getPrimaryPaidPlan();
        if (paidPlan) {
          setCheckoutPlan(paidPlan);
        } else {
          handleOpenAuth('login', resolvedExam.code);
        }
      }
      return;
    }

    setActiveTestLang(lang);
    setActiveTestExam(resolvedExam);
    setActiveTest(test);
  };

  const handleCompleteTest = ({
    testId,
    examCode,
    mode,
    scorePercent,
    correct,
    wrong,
    optionECount,
    unattempted,
    total,
    totalMarks,
    positiveMarks,
    negativeDeduction,
    netScore,
    accuracy,
    missedQuestionIds,
  }: {
    testId: string;
    examCode: string;
    mode: ExamAttemptMode;
    scorePercent: number;
    correct: number;
    wrong?: number;
    optionECount?: number;
    unattempted?: number;
    total: number;
    totalMarks?: number;
    positiveMarks?: number;
    negativeDeduction?: number;
    netScore?: number;
    accuracy?: number;
    missedQuestionIds?: string[];
  }) => {
    const resolvedExam =
      activeTestExam || exams.find((ex) => ex.code === examCode) || activeExam;
    const record: TestAttemptRecord = {
      testId,
      examId: resolvedExam.id,
      examCode: resolvedExam.code,
      mode,
      scorePercent,
      correct,
      wrong,
      optionECount,
      unattempted,
      total,
      totalMarks,
      positiveMarks,
      negativeDeduction,
      netScore,
      accuracy,
      missedQuestionIds,
      completedAt: new Date().toISOString(),
    };
    setAttempts((prev) => [...prev, record]);
    setMockTests((prev) =>
      prev.map((t) => (t.id === testId ? { ...t, attemptsCount: t.attemptsCount + 1 } : t))
    );
    if (currentUser) {
      const prevCount = currentUser.testsAttempted;
      const newCount = prevCount + 1;
      const newAvg = Number(
        (((currentUser.averageScore * prevCount) + scorePercent) / newCount).toFixed(1)
      );
      const computedRank = scorePercent >= 80 ? 1 : scorePercent >= 60 ? 2 : 3;
      setCurrentUser({
        ...currentUser,
        testsAttempted: newCount,
        averageScore: newAvg,
        rank: computedRank,
        streakDays: Math.max(1, currentUser.streakDays),
      });

      void (async () => {
        await saveTestAttemptToSupabase({ user: currentUser, record });
        const freshBoard = await fetchLeaderboardFromSupabase(resolvedExam.code, currentUser.id);
        if (freshBoard) {
          setLeaderboard(freshBoard);
        }
      })();
    }
  };

  const liveActiveTestMode: ExamAttemptMode =
    (activeTestExam && exams.find((ex) => ex.id === activeTestExam.id)?.mode) ||
    activeTestExam?.mode ||
    'OMR';

  return (
    <>
      {showCetHub && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#FDFBF7]">
          <CetStudyHub
            currentUser={currentUser}
            onOpenAuth={handleOpenAuth}
            onSelectPaidPlanForCheckout={(plan) => setCheckoutPlan(plan)}
            pricingPlans={pricingPlans}
            onBackToApp={() => setShowCetHub(false)}
          />
        </div>
      )}

      {!showCetHub && view === 'guest' && (
        <GuestHomeView
          exams={exams}
          currentAffairs={currentAffairs}
          mockTests={mockTests}
          pricingPlans={pricingPlans}
          activeBanners={banners}
          siteSettings={siteSettings}
          onOpenAuth={handleOpenAuth}
          onReadArticle={(article) => setActiveArticle(article)}
          onViewSyllabus={(exam) => setActiveSyllabusExam(exam)}
          onLaunchTest={(test, examOverride) => handleLaunchTest(test, lang, examOverride)}
          onOpenCetHub={() => setShowCetHub(true)}
          onJoinWatchlist={(exam) => setWatchlistModalExam(exam)}
          hasProAccess={isPaidUser}
        />
      )}

      {view === 'student' && isStudentAuthenticated && currentUser && (
        <StudentPortalView
          user={{ ...currentUser, activeExamId: activeExam.id, targetExam: activeExam.code }}
          activeExam={activeExam}
          attempts={attempts}
          exams={exams}
          mockTests={mockTests}
          questions={questions}
          currentAffairs={currentAffairs}
          leaderboard={leaderboard}
          pricingPlans={pricingPlans}
          orders={userOrders}
          walletTransactions={walletTransactions}
          creatorCommissions={userCommissions}
          bookmarkedArticleIds={bookmarkedIds}
          siteSettings={siteSettings}
          onChangeActiveExam={handleChangeActiveExam}
          onToggleBookmark={handleToggleBookmark}
          onReadArticle={(article) => setActiveArticle(article)}
          onViewSyllabus={(exam) => setActiveSyllabusExam(exam)}
          onLaunchTest={handleLaunchTest}
          onUpgradePlan={(planId) => {
            setCurrentUser({ ...currentUser, plan: planId });
            void updateProfileInSupabase(currentUser.id, { plan: planId });
          }}
          onSelectPaidPlanForCheckout={(plan) => setCheckoutPlan(plan)}
          onRefreshWalletData={() => {
            void refreshUserWalletAndOrders(currentUser.id, false);
          }}
          onSwitchView={(target) => setView(target)}
          onLogout={() => {
            void handleLogout();
          }}
          onJoinWatchlist={(exam) => setWatchlistModalExam(exam)}
        />
      )}

      {view === 'admin' && isAdminAuthenticated && currentUser && adminPreviewTarget !== 'none' && (
        <div className="min-h-screen flex flex-col bg-[#FFFBEB]">
          {/* Compact Floating Admin Live Preview Bar */}
          <div className="sticky top-0 z-50 bg-[#451A03] text-[#FFFBEB] border-b-2 border-[#D97706] px-4 sm:px-6 py-2.5 shadow-md">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE68A]">
                  <Eye className="w-4 h-4 text-[#D97706]" />
                  <span>Admin Preview Mode — Viewing as:</span>
                </span>
                <div className="flex items-center gap-1 p-0.5 bg-[#29150B] border border-[#7C2D12] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setAdminPreviewTarget('guest')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      adminPreviewTarget === 'guest'
                        ? 'bg-[#C2410C] text-white'
                        : 'text-[#FED7AA] hover:text-white'
                    }`}
                  >
                    Guest Home
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminPreviewTarget('student')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      adminPreviewTarget === 'student'
                        ? 'bg-[#C2410C] text-white'
                        : 'text-[#FED7AA] hover:text-white'
                    }`}
                  >
                    Student Dashboard
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAdminPreviewTarget('none')}
                className="px-3.5 py-1.5 text-xs font-bold bg-[#D97706] hover:bg-[#B45309] text-white rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Admin Panel</span>
              </button>
            </div>
          </div>

          {adminPreviewTarget === 'guest' ? (
            <GuestHomeView
              exams={exams}
              currentAffairs={currentAffairs}
              mockTests={mockTests}
              pricingPlans={pricingPlans}
              activeBanners={banners}
              siteSettings={siteSettings}
              onOpenAuth={handleOpenAuth}
              onReadArticle={(article) => setActiveArticle(article)}
              onViewSyllabus={(exam) => setActiveSyllabusExam(exam)}
              onLaunchTest={(test, examOverride) => handleLaunchTest(test, 'en', examOverride)}
              onOpenCetHub={() => setShowCetHub(true)}
              onJoinWatchlist={(exam) => setWatchlistModalExam(exam)}
              hasProAccess={isPaidUser}
            />
          ) : (
            <StudentPortalView
              user={{ ...currentUser, activeExamId: activeExam.id, targetExam: activeExam.code }}
              activeExam={activeExam}
              attempts={attempts}
              exams={exams}
              mockTests={mockTests}
              questions={questions}
              currentAffairs={currentAffairs}
              leaderboard={leaderboard}
              pricingPlans={pricingPlans}
              orders={userOrders}
              walletTransactions={walletTransactions}
              creatorCommissions={userCommissions}
              bookmarkedArticleIds={bookmarkedIds}
              siteSettings={siteSettings}
              onChangeActiveExam={handleChangeActiveExam}
              onToggleBookmark={handleToggleBookmark}
              onReadArticle={(article) => setActiveArticle(article)}
              onViewSyllabus={(exam) => setActiveSyllabusExam(exam)}
              onLaunchTest={handleLaunchTest}
              onUpgradePlan={(planId) => {
                setCurrentUser({ ...currentUser, plan: planId });
                void updateProfileInSupabase(currentUser.id, { plan: planId });
              }}
              onSelectPaidPlanForCheckout={(plan) => setCheckoutPlan(plan)}
              onRefreshWalletData={() => {
                void refreshUserWalletAndOrders(currentUser.id, true);
              }}
              onSwitchView={(target) => {
                if (target === 'admin') {
                  setAdminPreviewTarget('none');
                } else {
                  setAdminPreviewTarget('guest');
                }
              }}
              onLogout={() => {
                void handleLogout();
              }}
              onJoinWatchlist={(exam) => setWatchlistModalExam(exam)}
            />
          )}
        </div>
      )}

      {view === 'admin' && isAdminAuthenticated && adminPreviewTarget === 'none' && (
        <AdminPanelView
          exams={exams}
          students={students}
          currentAffairs={currentAffairs}
          questions={questions}
          mockTests={mockTests}
          audits={audits}
          referrals={referrals}
          commissions={allCommissions}
          orders={allOrders}
          contentRegister={contentRegister}
          pricingPlans={pricingPlans}
          coupons={coupons}
          banners={banners}
          emails={emails}
          tickets={tickets}
          campaigns={campaigns}
          siteSettings={siteSettings}
          watchlists={watchlists}
          onOpenLivePreview={(target) => setAdminPreviewTarget(target)}
          onLogout={() => {
            void handleLogout();
          }}
          onSaveSiteSettings={(next) => {
            setSiteSettings(next);
            void saveSiteSettingsToSupabase(next).then((res) =>
              reportDbResult('Website Settings', res)
            );
          }}
          onResetSiteSettings={() => {
            setSiteSettings(DEFAULT_SITE_SETTINGS);
            void saveSiteSettingsToSupabase(DEFAULT_SITE_SETTINGS).then((res) =>
              reportDbResult('Default Website Settings', res)
            );
          }}
          onUpdateExam={async (updated) => {
            setExams((prev) => prev.map((ex) => (ex.id === updated.id ? updated : ex)));
            const res = await upsertExamInSupabase(updated);
            reportDbResult(`Exam "${updated.code}"`, res);
            return res;
          }}
          onAddExam={(exam) => {
            setExams((prev) => [exam, ...prev]);
            void upsertExamInSupabase(exam).then((res) =>
              reportDbResult(`Exam "${exam.code}"`, res)
            );
          }}
          onAddCurrentAffairs={(article) => {
            setCurrentAffairs((prev) => [article, ...prev]);
            void upsertCurrentAffairsInSupabase(article).then((res) =>
              reportDbResult('Current Affairs Article', res)
            );
          }}
          onUpdateCurrentAffairs={(updated) => {
            setCurrentAffairs((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
            void upsertCurrentAffairsInSupabase(updated).then((res) =>
              reportDbResult('Current Affairs Update', res)
            );
          }}
          onToggleArticleStatus={(id) => {
            const target = currentAffairs.find((a) => a.id === id);
            if (!target) return;
            const updated: CurrentAffairsArticle = {
              ...target,
              status: target.status === 'published' ? 'draft' : 'published',
            };
            setCurrentAffairs((prev) => prev.map((a) => (a.id === id ? updated : a)));
            void upsertCurrentAffairsInSupabase(updated).then((res) =>
              reportDbResult(`Article (${updated.status})`, res)
            );
          }}
          onDeleteArticle={(id) => {
            setCurrentAffairs((prev) => prev.filter((a) => a.id !== id));
            void deleteCurrentAffairsInSupabase(id).then((res) =>
              reportDbResult('Delete Article', res)
            );
          }}
          onToggleAuditCheck={(auditId, checkIndex) => {
            setAudits((prev) =>
              prev.map((a) =>
                a.id === auditId
                  ? {
                      ...a,
                      checks: a.checks.map((val, idx) => (idx === checkIndex ? !val : val)),
                    }
                  : a
              )
            );
            pushToast('success', 'Quality audit checklist updated.');
          }}
          onAddQuestion={(q) => {
            setQuestions((prev) => [q, ...prev]);
            void upsertQuestionInSupabase(q).then((res) =>
              reportDbResult('Question', res)
            );
          }}
          onUpdateQuestion={(q) => {
            setQuestions((prev) => prev.map((item) => (item.id === q.id ? q : item)));
            void upsertQuestionInSupabase(q).then((res) =>
              reportDbResult('Question Update', res)
            );
          }}
          onDeleteQuestion={(id) => {
            setQuestions((prev) => prev.filter((item) => item.id !== id));
            void deleteQuestionInSupabase(id).then((res) =>
              reportDbResult('Delete Question', res)
            );
          }}
          onToggleTestPublish={(id) => {
            const target = mockTests.find((t) => t.id === id);
            if (!target) return;
            const updated: MockTestItem = {
              ...target,
              status: target.status === 'Published' ? 'Draft' : 'Published',
            };
            setMockTests((prev) => prev.map((t) => (t.id === id ? updated : t)));
            void upsertMockTestInSupabase(updated).then((res) =>
              reportDbResult(`Mock Test (${updated.status})`, res)
            );
          }}
          onAddTest={(t) => {
            setMockTests((prev) => [t, ...prev]);
            void upsertMockTestInSupabase(t).then((res) =>
              reportDbResult(`Mock Test "${t.title}"`, res)
            );
          }}
          onUpdateTest={(updated) => {
            setMockTests((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
            void upsertMockTestInSupabase(updated).then((res) =>
              reportDbResult(`Mock Test "${updated.title}"`, res)
            );
          }}
          onDeleteTest={(id) => {
            setMockTests((prev) => prev.filter((t) => t.id !== id));
            void deleteMockTestInSupabase(id).then((res) =>
              reportDbResult('Delete Mock Test', res)
            );
          }}
          onToggleReferralPayout={(id) => {
            setReferrals((prev) =>
              prev.map((r) =>
                r.id === id
                  ? { ...r, payoutStatus: r.payoutStatus === 'Paid' ? 'Pending' : 'Paid' }
                  : r
              )
            );
            pushToast('success', 'Referral payout status updated.');
          }}
          onUpdateCommissionStatus={(id, status) => {
            setAllCommissions((prev) =>
              prev.map((c) => (c.id === id ? { ...c, status } : c))
            );
            void updateCommissionStatusInSupabase(id, status).then((res) =>
              reportDbResult('Commission Status', res)
            );
          }}
          onToggleRegisterStatus={(id) => {
            setContentRegister((prev) =>
              prev.map((c) =>
                c.id === id
                  ? { ...c, status: c.status === 'Verified' ? 'Reviewing' : 'Verified' }
                  : c
              )
            );
            pushToast('success', 'Content register status updated.');
          }}
          onAddSyllabusTopic={(examId, topic) => {
            const target = exams.find((ex) => ex.id === examId);
            if (!target || target.syllabus.length === 0) return;
            const updatedSyllabus = [...target.syllabus];
            updatedSyllabus[0] = {
              ...updatedSyllabus[0],
              topics: [...updatedSyllabus[0].topics, topic],
            };
            const updatedExam: ExamItem = { ...target, syllabus: updatedSyllabus };
            setExams((prev) => prev.map((ex) => (ex.id === examId ? updatedExam : ex)));
            void upsertExamInSupabase(updatedExam).then((res) =>
              reportDbResult('Syllabus Topic', res)
            );
          }}
          onUpdateExamSyllabusPdf={(examId, url) => {
            const target = exams.find((ex) => ex.id === examId);
            if (!target) return;
            const updatedExam: ExamItem = { ...target, syllabusPdfUrl: url };
            setExams((prev) => prev.map((ex) => (ex.id === examId ? updatedExam : ex)));
            void upsertExamInSupabase(updatedExam).then((res) =>
              reportDbResult('Syllabus PDF Link', res)
            );
          }}
          onUpdatePlanPrice={(id, price) => {
            const target = pricingPlans.find((p) => p.id === id);
            setPricingPlans((prev) =>
              prev.map((p) => (p.id === id ? { ...p, priceInr: price } : p))
            );
            if (target) {
              void upsertPlanInSupabase({ ...target, priceInr: price }).then((res) =>
                reportDbResult(`Plan Price (${target.name})`, res)
              );
            }
          }}
          onAddCoupon={(coupon) => {
            setCoupons((prev) => [coupon, ...prev]);
            void upsertCouponInSupabase(coupon).then((res) =>
              reportDbResult(`Coupon "${coupon.code}"`, res)
            );
          }}
          onToggleCoupon={(id) => {
            const target = coupons.find((c) => c.id === id);
            if (!target) return;
            const updated = { ...target, active: !target.active };
            setCoupons((prev) => prev.map((c) => (c.id === id ? updated : c)));
            void upsertCouponInSupabase(updated).then((res) =>
              reportDbResult(`Coupon "${updated.code}"`, res)
            );
          }}
          onAdminMarkOrderPaid={(order) => {
            void (async () => {
              const res = await adminMarkOrderPaidInSupabase(order, coupons);
              reportDbResult('Mark Order Paid', res);
              const [freshOrders, freshComms] = await Promise.all([
                fetchAllOrdersFromSupabase(),
                fetchCreatorCommissionsFromSupabase(),
              ]);
              if (freshOrders) setAllOrders(freshOrders);
              if (freshComms) setAllCommissions(freshComms);
              setStudents((prev) =>
                prev.map((s) => (s.id === order.userId ? { ...s, plan: order.planId } : s))
              );
            })();
          }}
          onAdminRefundOrder={(orderId) => {
            void (async () => {
              const res = await refundOrderInSupabase(orderId);
              reportDbResult('Refund Order', res);
              setAllOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status: 'refunded' } : o))
              );
              setAllCommissions((prev) =>
                prev.map((c) => (c.orderId === orderId ? { ...c, status: 'void' } : c))
              );
            })();
          }}
          onToggleBanner={(id) => {
            const target = banners.find((b) => b.id === id);
            if (!target) return;
            const updated: BannerItem = { ...target, active: !target.active };
            setBanners((prev) => prev.map((b) => (b.id === id ? updated : b)));
            void upsertBannerInSupabase(updated).then((res) =>
              reportDbResult('Banner Status', res)
            );
          }}
          onAddBanner={(title, subtitle) => {
            const newBanner: BannerItem = {
              id: `bn-${Date.now()}`,
              title,
              subtitle,
              ctaText: 'Start Free Mock Test',
              placement: 'Hero Ribbon',
              active: true,
            };
            setBanners((prev) => [newBanner, ...prev]);
            void upsertBannerInSupabase(newBanner).then((res) =>
              reportDbResult('Launch Banner', res)
            );
          }}
          onSendEmailOffer={(subject, segment) => {
            setEmails((prev) => [
              {
                id: `em-${Date.now()}`,
                subject,
                segment,
                openRate: '—',
                sentDate: new Date().toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                }),
                status: 'Sent',
              },
              ...prev,
            ]);
            pushToast('success', 'Email campaign queued & saved.');
          }}
          onResolveTicket={(id, reply) => {
            setTickets((prev) =>
              prev.map((t) => (t.id === id ? { ...t, status: 'Resolved', reply } : t))
            );
            pushToast('success', 'Ticket marked as resolved.');
          }}
          onToggleCampaignStatus={(id) => {
            setCampaigns((prev) =>
              prev.map((c) =>
                c.id === id
                  ? {
                      ...c,
                      status:
                        c.status === 'Live'
                          ? 'Paused'
                          : c.status === 'Paused'
                            ? 'Live'
                            : 'Live',
                    }
                  : c
              )
            );
            pushToast('success', 'Campaign status updated.');
          }}
          onUpdateStudentPlan={(studentId, plan) => {
            setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, plan } : s)));
            void updateProfileInSupabase(studentId, { plan }).then((res) =>
              reportDbResult('Student Plan Update', res)
            );
          }}
        />
      )}

      {/* Global Modals */}
      <CurrentAffairsModal
        article={activeArticle}
        siteSettings={siteSettings}
        onClose={() => setActiveArticle(null)}
        isBookmarked={activeArticle ? bookmarkedIds.includes(activeArticle.id) : false}
        onToggleBookmark={handleToggleBookmark}
      />

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        defaultTargetExam={authDefaultExam}
        referralCodeHint={pendingRefCode}
        exams={exams}
        siteSettings={siteSettings}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {currentUser && (
        <CheckoutModal
          isOpen={Boolean(checkoutPlan)}
          plan={checkoutPlan}
          user={currentUser}
          authToken={authToken}
          coupons={coupons}
          siteSettings={siteSettings}
          onClose={() => setCheckoutPlan(null)}
          onOrderSuccess={({ order, activatedPlan, nextWalletBalance }) => {
            setCurrentUser((prev) =>
              prev
                ? {
                    ...prev,
                    plan: activatedPlan || prev.plan,
                    walletBalance:
                      typeof nextWalletBalance === 'number'
                        ? nextWalletBalance
                        : prev.walletBalance,
                  }
                : prev
            );
            setUserOrders((prev) => [
              order,
              ...prev.filter((o) => o.id !== order.id),
            ]);
            void refreshUserWalletAndOrders(currentUser.id, currentUser.role === 'admin');
            void fetchCouponsFromSupabase().then((fresh) => {
              if (fresh && fresh.length > 0) setCoupons(fresh);
            });
          }}
        />
      )}

      <SyllabusModal
        exam={activeSyllabusExam}
        onClose={() => setActiveSyllabusExam(null)}
        onStartFreeTest={(code) => {
          const targetExam = exams.find((ex) => ex.code === code) || activeExam;
          const match =
            mockTests.find((t) => t.id === 'cet-g-mock-free-1' && t.examCode === code) ||
            mockTests.find((t) => t.examCode === code && t.type === 'mock') ||
            mockTests.find((t) => t.examCode === code) ||
            buildStarterMockForExam(targetExam);
          handleLaunchTest(match, 'en', targetExam);
        }}
      />

      <CbtTestModal
        test={activeTest}
        questions={questions}
        examMode={liveActiveTestMode}
        initialLanguage={activeTestLang}
        isGuest={view === 'guest'}
        onClose={() => {
          setActiveTest(null);
          setActiveTestExam(null);
        }}
        onCompleteTest={handleCompleteTest}
        onPromptRegister={() => handleOpenAuth('register', activeTest?.examCode || 'CET-Grad')}
      />

      <LanguageSelectionModal siteName={siteSettings.siteName} />

      <ExamWatchlistModal
        isOpen={Boolean(watchlistModalExam)}
        exam={watchlistModalExam}
        onClose={() => setWatchlistModalExam(null)}
        onSuccess={(entry) => {
          void saveExamWatchlistEntry(entry);
          setWatchlists((prev) => [entry, ...prev]);
          pushToast('success', `Watchlist alert enabled for ${entry.examCode}.`);
        }}
      />

      {/* Global Toast Notifications */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed top-4 right-4 z-[120] flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
        >
          {toasts.map((toast) => {
            const palette =
              toast.type === 'success'
                ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#14532D]'
                : toast.type === 'error'
                  ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#7F1D1D]'
                  : toast.type === 'warning'
                    ? 'bg-[#FFFBEB] border-[#FCD34D] text-[#78350F]'
                    : 'bg-[#FAF3E8] border-[#D4AF37]/60 text-[#2C1810]';
            const Icon =
              toast.type === 'success'
                ? CheckCircle2
                : toast.type === 'error' || toast.type === 'warning'
                  ? AlertCircle
                  : Info;
            return (
              <div
                key={toast.id}
                className={`pointer-events-auto flex items-start gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs font-semibold leading-snug ${palette}`}
              >
                <Icon className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="flex-1 break-words">{toast.message}</span>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                  className="opacity-65 hover:opacity-100 shrink-0 cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

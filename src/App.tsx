import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eye } from 'lucide-react';
import {
  AppView,
  BannerItem,
  CampaignItem,
  ContentRegisterItem,
  CouponItem,
  CurrentAffairsArticle,
  EmailOfferItem,
  ExamAttemptMode,
  ExamCode,
  ExamItem,
  LanguageMode,
  LeaderboardEntry,
  MockTestItem,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SiteSettings,
  SupportTicket,
  TestAttemptRecord,
  UserProfile,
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
  deleteCurrentAffairsInSupabase,
  fetchAllStudentProfiles,
  fetchCurrentAffairsFromSupabase,
  fetchExamsFromSupabase,
  fetchLeaderboardFromSupabase,
  fetchProfileById,
  fetchSiteSettingsFromSupabase,
  fetchUserAttemptsFromSupabase,
  saveSiteSettingsToSupabase,
  saveTestAttemptToSupabase,
  seedExamsIfEmptyInSupabase,
  signOutFromSupabase,
  updateProfileInSupabase,
  upsertCurrentAffairsInSupabase,
  upsertExamInSupabase,
} from './lib/supabaseData';
import { sanitizeBrandUrl } from './components/ui/JharokhaMotif';
import { GuestHomeView } from './components/landing/GuestHomeView';
import { StudentPortalView } from './components/student/StudentPortalView';
import { AdminPanelView } from './components/admin/AdminPanelView';
import { AuthModal } from './components/modals/AuthModal';
import { CurrentAffairsModal } from './components/modals/CurrentAffairsModal';
import { SyllabusModal } from './components/modals/SyllabusModal';
import { CbtTestModal } from './components/test/CbtTestModal';

export default function App() {
  const [view, setView] = useState<AppView>('guest');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminPreviewTarget, setAdminPreviewTarget] = useState<'none' | 'guest' | 'student'>('none');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // Shared Interactive Platform State backed by Supabase
  const [exams, setExams] = useState<ExamItem[]>(() =>
    INITIAL_EXAMS.map((ex) => ({ ...ex, mode: ex.mode || 'OMR' }))
  );
  const [activeExamId, setActiveExamId] = useState<string>(INITIAL_EXAMS[0].id);
  const [students, setStudents] = useState<UserProfile[]>(INITIAL_REGISTERED_STUDENTS);
  const [currentAffairs, setCurrentAffairs] = useState<CurrentAffairsArticle[]>(() =>
    INITIAL_CURRENT_AFFAIRS.map((a) => ({
      ...a,
      status: a.status === 'published' || (a.status as string) === 'Published' ? 'published' : 'draft',
      aiGenerated: Boolean(a.aiGenerated),
      mcqs: Array.isArray(a.mcqs) ? a.mcqs : [],
    }))
  );
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [mockTests, setMockTests] = useState<MockTestItem[]>(INITIAL_MOCK_TESTS);
  const [audits, setAudits] = useState<QualityAuditItem[]>(INITIAL_QUALITY_AUDITS);
  const [referrals, setReferrals] = useState<ReferralRecord[]>(INITIAL_REFERRALS);
  const [contentRegister, setContentRegister] = useState<ContentRegisterItem[]>(INITIAL_CONTENT_REGISTER);
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>(INITIAL_PRICING_PLANS);
  const [coupons, setCoupons] = useState<CouponItem[]>(INITIAL_COUPONS);
  const [banners, setBanners] = useState<BannerItem[]>(INITIAL_BANNERS);
  const [emails, setEmails] = useState<EmailOfferItem[]>(INITIAL_EMAIL_OFFERS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_SUPPORT_TICKETS);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(INITIAL_CAMPAIGNS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [authDefaultExam, setAuthDefaultExam] = useState<ExamCode>('RAS');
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

  const hydrateUserSession = useCallback(
    async (user: UserProfile, token: string, shouldRedirect: boolean) => {
      setCurrentUser(user);
      setAuthToken(token);
      if (user.activeExamId) {
        setActiveExamId(user.activeExamId);
      }

      if (user.role === 'admin') {
        setAdminPreviewTarget('none');
      }
      if (shouldRedirect) {
        setView(user.role === 'admin' ? 'admin' : 'student');
      }

      const [userAttempts, adminNews, allProfiles] = await Promise.all([
        fetchUserAttemptsFromSupabase(user.id),
        user.role === 'admin' ? fetchCurrentAffairsFromSupabase(true) : Promise.resolve(null),
        user.role === 'admin' ? fetchAllStudentProfiles() : Promise.resolve(null),
      ]);

      if (userAttempts) {
        setAttempts(userAttempts);
      }
      if (adminNews && adminNews.length > 0) {
        setCurrentAffairs(adminNews);
      }
      if (allProfiles) {
        setStudents(allProfiles.filter((p) => p.role !== 'admin'));
      }
      if (user.role === 'admin' && isSupabaseConfigured) {
        await seedExamsIfEmptyInSupabase(INITIAL_EXAMS);
        const refreshedExams = await fetchExamsFromSupabase();
        if (refreshedExams && refreshedExams.length > 0) {
          setExams(refreshedExams);
        }
      }
    },
    []
  );

  // Bootstrap public Supabase data + Auth session listener
  useEffect(() => {
    let mounted = true;

    const loadPublicData = async () => {
      if (!isSupabaseConfigured) return;

      const [dbSettings, dbExams, dbNews] = await Promise.all([
        fetchSiteSettingsFromSupabase(),
        fetchExamsFromSupabase(),
        fetchCurrentAffairsFromSupabase(false),
      ]);

      if (!mounted) return;

      if (dbSettings) {
        setSiteSettings(dbSettings);
      }
      if (dbExams && dbExams.length > 0) {
        setExams(dbExams);
      }
      if (dbNews && dbNews.length > 0) {
        setCurrentAffairs(dbNews);
      }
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
      const profile = await fetchProfileById(session.user.id);
      if (!mounted || !profile) return;
      await hydrateUserSession(profile, session.access_token, true);
    };

    void restoreSession();

    const { data: authListener } = client.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT' || !session?.user) {
        setCurrentUser(null);
        setAuthToken(null);
        setAttempts([]);
        setAdminPreviewTarget('none');
        setView('guest');
        return;
      }
      if (event === 'SIGNED_IN' && activeUserIdRef.current !== session.user.id) {
        void (async () => {
          const profile = await fetchProfileById(session.user.id);
          if (mounted && profile) {
            await hydrateUserSession(profile, session.access_token, true);
          }
        })();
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
    await signOutFromSupabase();
    setCurrentUser(null);
    setAuthToken(null);
    setAttempts([]);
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
      isFree: true,
      status: 'Published',
      questionIds: fallbackQIds,
    };
  };

  const handleLaunchTest = (
    test: MockTestItem,
    lang: LanguageMode = 'en',
    examOverride?: ExamItem
  ) => {
    const resolvedExam =
      examOverride || exams.find((ex) => ex.code === test.examCode) || activeExam;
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
    total,
    missedQuestionIds,
  }: {
    testId: string;
    examCode: string;
    mode: ExamAttemptMode;
    scorePercent: number;
    correct: number;
    total: number;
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
      total,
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
      {view === 'guest' && (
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
          onSwitchView={(target) => setView(target)}
          onLogout={() => {
            void handleLogout();
          }}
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
          contentRegister={contentRegister}
          pricingPlans={pricingPlans}
          coupons={coupons}
          banners={banners}
          emails={emails}
          tickets={tickets}
          campaigns={campaigns}
          siteSettings={siteSettings}
          onOpenLivePreview={(target) => setAdminPreviewTarget(target)}
          onLogout={() => {
            void handleLogout();
          }}
          onSaveSiteSettings={(next) => {
            setSiteSettings(next);
            void saveSiteSettingsToSupabase(next);
          }}
          onResetSiteSettings={() => {
            setSiteSettings(DEFAULT_SITE_SETTINGS);
            void saveSiteSettingsToSupabase(DEFAULT_SITE_SETTINGS);
          }}
          onUpdateExam={(updated) => {
            setExams((prev) => prev.map((ex) => (ex.id === updated.id ? updated : ex)));
            void upsertExamInSupabase(updated);
          }}
          onAddExam={(exam) => {
            setExams((prev) => [exam, ...prev]);
            void upsertExamInSupabase(exam);
          }}
          onAddCurrentAffairs={(article) => {
            setCurrentAffairs((prev) => [article, ...prev]);
            void upsertCurrentAffairsInSupabase(article);
          }}
          onUpdateCurrentAffairs={(updated) => {
            setCurrentAffairs((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
            void upsertCurrentAffairsInSupabase(updated);
          }}
          onToggleArticleStatus={(id) => {
            const target = currentAffairs.find((a) => a.id === id);
            if (!target) return;
            const updated: CurrentAffairsArticle = {
              ...target,
              status: target.status === 'published' ? 'draft' : 'published',
            };
            setCurrentAffairs((prev) => prev.map((a) => (a.id === id ? updated : a)));
            void upsertCurrentAffairsInSupabase(updated);
          }}
          onDeleteArticle={(id) => {
            setCurrentAffairs((prev) => prev.filter((a) => a.id !== id));
            void deleteCurrentAffairsInSupabase(id);
          }}
          onToggleAuditCheck={(auditId, checkIndex) =>
            setAudits((prev) =>
              prev.map((a) =>
                a.id === auditId
                  ? {
                      ...a,
                      checks: a.checks.map((val, idx) => (idx === checkIndex ? !val : val)),
                    }
                  : a
              )
            )
          }
          onAddQuestion={(q) => setQuestions((prev) => [q, ...prev])}
          onToggleTestPublish={(id) =>
            setMockTests((prev) =>
              prev.map((t) =>
                t.id === id
                  ? { ...t, status: t.status === 'Published' ? 'Draft' : 'Published' }
                  : t
              )
            )
          }
          onAddTest={(t) => setMockTests((prev) => [t, ...prev])}
          onToggleReferralPayout={(id) =>
            setReferrals((prev) =>
              prev.map((r) =>
                r.id === id
                  ? { ...r, payoutStatus: r.payoutStatus === 'Paid' ? 'Pending' : 'Paid' }
                  : r
              )
            )
          }
          onToggleRegisterStatus={(id) =>
            setContentRegister((prev) =>
              prev.map((c) =>
                c.id === id
                  ? { ...c, status: c.status === 'Verified' ? 'Reviewing' : 'Verified' }
                  : c
              )
            )
          }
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
            void upsertExamInSupabase(updatedExam);
          }}
          onUpdateExamSyllabusPdf={(examId, url) => {
            const target = exams.find((ex) => ex.id === examId);
            if (!target) return;
            const updatedExam: ExamItem = { ...target, syllabusPdfUrl: url };
            setExams((prev) => prev.map((ex) => (ex.id === examId ? updatedExam : ex)));
            void upsertExamInSupabase(updatedExam);
          }}
          onUpdatePlanPrice={(id, price) =>
            setPricingPlans((prev) =>
              prev.map((p) => (p.id === id ? { ...p, priceInr: price } : p))
            )
          }
          onToggleCoupon={(id) =>
            setCoupons((prev) =>
              prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
            )
          }
          onToggleBanner={(id) =>
            setBanners((prev) =>
              prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
            )
          }
          onAddBanner={(title, subtitle) =>
            setBanners((prev) => [
              {
                id: `bn-${Date.now()}`,
                title,
                subtitle,
                ctaText: 'Start Free Mock Test',
                placement: 'Hero Ribbon',
                active: true,
              },
              ...prev,
            ])
          }
          onSendEmailOffer={(subject, segment) =>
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
            ])
          }
          onResolveTicket={(id, reply) =>
            setTickets((prev) =>
              prev.map((t) => (t.id === id ? { ...t, status: 'Resolved', reply } : t))
            )
          }
          onToggleCampaignStatus={(id) =>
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
            )
          }
          onUpdateStudentPlan={(studentId, plan) => {
            setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, plan } : s)));
            void updateProfileInSupabase(studentId, { plan });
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
        exams={exams}
        siteSettings={siteSettings}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <SyllabusModal
        exam={activeSyllabusExam}
        onClose={() => setActiveSyllabusExam(null)}
        onStartFreeTest={(code) => {
          const targetExam = exams.find((ex) => ex.code === code) || activeExam;
          const match =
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
        onPromptRegister={() => handleOpenAuth('register', activeTest?.examCode || 'RAS')}
      />
    </>
  );
}

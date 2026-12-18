import { useEffect, useState } from 'react';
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
  MockTestItem,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SupportTicket,
  TestAttemptRecord,
  UserProfile,
} from './types';
import {
  DEMO_STUDENT,
  INITIAL_BANNERS,
  INITIAL_CAMPAIGNS,
  INITIAL_CONTENT_REGISTER,
  INITIAL_COUPONS,
  INITIAL_CURRENT_AFFAIRS,
  INITIAL_EMAIL_OFFERS,
  INITIAL_EXAMS,
  INITIAL_LEADERBOARD,
  INITIAL_MOCK_TESTS,
  INITIAL_PRICING_PLANS,
  INITIAL_QUALITY_AUDITS,
  INITIAL_QUESTIONS,
  INITIAL_REFERRALS,
  INITIAL_REGISTERED_STUDENTS,
  INITIAL_SUPPORT_TICKETS,
} from './data/mockData';
import { GuestHomeView } from './components/landing/GuestHomeView';
import { StudentPortalView } from './components/student/StudentPortalView';
import { AdminPanelView } from './components/admin/AdminPanelView';
import { AuthModal } from './components/modals/AuthModal';
import { CurrentAffairsModal } from './components/modals/CurrentAffairsModal';
import { SyllabusModal } from './components/modals/SyllabusModal';
import { CbtTestModal } from './components/test/CbtTestModal';

const STORAGE_USER_KEY = 'marulakshya_user_v3';
const STORAGE_BOOKMARKS_KEY = 'marulakshya_bookmarks_v2';
const STORAGE_EXAMS_KEY = 'marulakshya_cms_exams_v4';
const STORAGE_NEWS_KEY = 'marulakshya_cms_news_v2';
const STORAGE_ACTIVE_EXAM_KEY = 'marulakshya_active_exam_v1';
const STORAGE_ATTEMPTS_KEY = 'marulakshya_attempts_v3';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('guest');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() =>
    loadStored<UserProfile | null>(STORAGE_USER_KEY, null)
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadStored<string[]>(STORAGE_BOOKMARKS_KEY, [])
  );
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>(() =>
    loadStored<TestAttemptRecord[]>(STORAGE_ATTEMPTS_KEY, [])
  );

  // Shared Interactive Platform State (Admin CMS edits persist locally and reflect across Guest & Student views)
  const [exams, setExams] = useState<ExamItem[]>(() => {
    const loaded = loadStored<ExamItem[]>(STORAGE_EXAMS_KEY, INITIAL_EXAMS);
    return loaded.map((ex) => ({ ...ex, mode: ex.mode || 'OMR' }));
  });
  const [activeExamId, setActiveExamId] = useState<string>(() =>
    loadStored<string>(
      STORAGE_ACTIVE_EXAM_KEY,
      loadStored<UserProfile | null>(STORAGE_USER_KEY, null)?.activeExamId || INITIAL_EXAMS[0].id
    )
  );
  const [students, setStudents] = useState<UserProfile[]>(INITIAL_REGISTERED_STUDENTS);
  const [currentAffairs, setCurrentAffairs] = useState<CurrentAffairsArticle[]>(() =>
    loadStored<CurrentAffairsArticle[]>(STORAGE_NEWS_KEY, INITIAL_CURRENT_AFFAIRS)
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

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [authDefaultExam, setAuthDefaultExam] = useState<ExamCode>('RAS');
  const [activeArticle, setActiveArticle] = useState<CurrentAffairsArticle | null>(null);
  const [activeSyllabusExam, setActiveSyllabusExam] = useState<ExamItem | null>(null);
  const [activeTest, setActiveTest] = useState<MockTestItem | null>(null);
  const [activeTestExam, setActiveTestExam] = useState<ExamItem | null>(null);
  const [activeTestLang, setActiveTestLang] = useState<LanguageMode>('en');

  const activeExam =
    exams.find((ex) => ex.id === activeExamId) ||
    exams.find((ex) => ex.code === currentUser?.targetExam) ||
    exams[0];

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EXAMS_KEY, JSON.stringify(exams));
    } catch {
      // ignore
    }
  }, [exams]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NEWS_KEY, JSON.stringify(currentAffairs));
    } catch {
      // ignore
    }
  }, [currentAffairs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ATTEMPTS_KEY, JSON.stringify(attempts));
    } catch {
      // ignore
    }
  }, [attempts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACTIVE_EXAM_KEY, JSON.stringify(activeExamId));
    } catch {
      // ignore
    }
  }, [activeExamId]);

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
    }
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setActiveExamId(user.activeExamId);
    setStudents((prev) => (prev.some((s) => s.email === user.email) ? prev : [user, ...prev]));
    setAuthModalOpen(false);
    setView(user.role === 'admin' ? 'admin' : 'student');
  };

  const handleQuickSwitchStudent = () => {
    if (!currentUser) {
      setCurrentUser({
        ...DEMO_STUDENT,
        activeExamId: activeExam.id,
        targetExam: activeExam.code,
      });
    }
    setView('student');
  };

  const handleLogout = () => {
    setCurrentUser(null);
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
  }: {
    testId: string;
    examCode: string;
    mode: ExamAttemptMode;
    scorePercent: number;
    correct: number;
    total: number;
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
          onOpenAuth={handleOpenAuth}
          onReadArticle={(article) => setActiveArticle(article)}
          onViewSyllabus={(exam) => setActiveSyllabusExam(exam)}
          onLaunchTest={(test, examOverride) => handleLaunchTest(test, 'en', examOverride)}
          onQuickSwitchStudent={handleQuickSwitchStudent}
          onQuickSwitchAdmin={() => setView('admin')}
        />
      )}

      {view === 'student' && (
        <StudentPortalView
          user={currentUser || { ...DEMO_STUDENT, activeExamId: activeExam.id, targetExam: activeExam.code }}
          activeExam={activeExam}
          attempts={attempts}
          exams={exams}
          mockTests={mockTests}
          currentAffairs={currentAffairs}
          leaderboard={INITIAL_LEADERBOARD}
          pricingPlans={pricingPlans}
          bookmarkedArticleIds={bookmarkedIds}
          onChangeActiveExam={handleChangeActiveExam}
          onToggleBookmark={handleToggleBookmark}
          onReadArticle={(article) => setActiveArticle(article)}
          onViewSyllabus={(exam) => setActiveSyllabusExam(exam)}
          onLaunchTest={handleLaunchTest}
          onUpgradePlan={(planId) => {
            const base = currentUser || DEMO_STUDENT;
            setCurrentUser({ ...base, plan: planId });
          }}
          onSwitchView={(target) => setView(target)}
          onLogout={handleLogout}
        />
      )}

      {view === 'admin' && (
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
          onSwitchView={(target) => {
            if (target === 'student' && !currentUser) {
              setCurrentUser(DEMO_STUDENT);
            }
            setView(target);
          }}
          onUpdateExam={(updated) =>
            setExams((prev) => prev.map((ex) => (ex.id === updated.id ? updated : ex)))
          }
          onAddExam={(exam) => setExams((prev) => [exam, ...prev])}
          onAddCurrentAffairs={(article) => setCurrentAffairs((prev) => [article, ...prev])}
          onToggleArticleStatus={(id) =>
            setCurrentAffairs((prev) =>
              prev.map((a) =>
                a.id === id
                  ? { ...a, status: a.status === 'Published' ? 'Draft' : 'Published' }
                  : a
              )
            )
          }
          onDeleteArticle={(id) =>
            setCurrentAffairs((prev) => prev.filter((a) => a.id !== id))
          }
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
          onAddSyllabusTopic={(examId, topic) =>
            setExams((prev) =>
              prev.map((ex) => {
                if (ex.id !== examId || ex.syllabus.length === 0) return ex;
                const updated = [...ex.syllabus];
                updated[0] = { ...updated[0], topics: [...updated[0].topics, topic] };
                return { ...ex, syllabus: updated };
              })
            )
          }
          onUpdateExamSyllabusPdf={(examId, url) =>
            setExams((prev) =>
              prev.map((ex) => (ex.id === examId ? { ...ex, syllabusPdfUrl: url } : ex))
            )
          }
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
          onUpdateStudentPlan={(studentId, plan) =>
            setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, plan } : s)))
          }
        />
      )}

      {/* Global Modals */}
      <CurrentAffairsModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        isBookmarked={activeArticle ? bookmarkedIds.includes(activeArticle.id) : false}
        onToggleBookmark={handleToggleBookmark}
      />

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        defaultTargetExam={authDefaultExam}
        exams={exams}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        onSwitchToAdmin={() => {
          setAuthModalOpen(false);
          setView('admin');
        }}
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

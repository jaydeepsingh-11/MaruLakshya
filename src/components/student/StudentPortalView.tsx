import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  ExternalLink,
  FileText,
  Flame,
  GraduationCap,
  Home,
  Languages,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Newspaper,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Wallet,
  X,
} from 'lucide-react';
import {
  CreatorCommission,
  CurrentAffairsArticle,
  ExamBoardCategory,
  ExamItem,
  ExamStatusBadge,
  LanguageMode,
  LeaderboardEntry,
  MockTestItem,
  OrderRecord,
  PricingPlan,
  QuestionItem,
  SiteSettings,
  TestAttemptRecord,
  UserProfile,
  WalletTransaction,
} from '../../types';
import { askGroqDoubt } from '../../lib/groq';
import { BrandLogoMark, SafeImage } from '../ui/JharokhaMotif';
import { FormattedText } from '../ui/FormattedText';
import { StudentWalletTab } from './StudentWalletTab';
import { FeaturedCetCard } from '../exams/FeaturedCetCard';
import {
  LanguageToggle,
  localizeCategory,
  localizeCommonText,
  localizePlan,
  localizePlanTierLabel,
  localizeStatus,
  useLanguage,
} from '../../contexts/LanguageContext';

import { CetStudyHub } from '../cet/CetStudyHub';

export type StudentTabId =
  | 'overview'
  | 'cet-study'
  | 'exams'
  | 'tests'
  | 'current-affairs'
  | 'leaderboard'
  | 'doubt-solver'
  | 'error-notebook'
  | 'wallet'
  | 'pricing';

interface StudentPortalViewProps {
  user: UserProfile;
  activeExam: ExamItem;
  attempts: TestAttemptRecord[];
  exams: ExamItem[];
  mockTests: MockTestItem[];
  questions: QuestionItem[];
  currentAffairs: CurrentAffairsArticle[];
  leaderboard: LeaderboardEntry[];
  pricingPlans: PricingPlan[];
  orders: OrderRecord[];
  walletTransactions: WalletTransaction[];
  creatorCommissions: CreatorCommission[];
  bookmarkedArticleIds: string[];
  siteSettings: SiteSettings;
  onChangeActiveExam: (examId: string) => void;
  onToggleBookmark: (id: string) => void;
  onReadArticle: (article: CurrentAffairsArticle) => void;
  onViewSyllabus: (exam: ExamItem) => void;
  onLaunchTest: (test: MockTestItem, lang: LanguageMode, exam: ExamItem) => void;
  onUpgradePlan: (planId: PricingPlan['id']) => void;
  onSelectPaidPlanForCheckout: (plan: PricingPlan) => void;
  onRefreshWalletData: () => void;
  onSwitchView: (view: 'guest' | 'admin') => void;
  onLogout: () => void;
  onJoinWatchlist?: (exam: ExamItem) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

const DOUBT_STARTERS_EN = [
  'Explain RAS Mains GS Paper I-III & Prelims negative marking pattern',
  'Explain BNSS Section 173 (FIR) & BNS highlights for RPSC APO',
  'Explain key Educational Psychology theories for REET / Grade-II',
  'Compare CET 12th Level & CET Graduation Level syllabus pattern',
];

const DOUBT_STARTERS_HI = [
  'RAS मुख्य परीक्षा GS पेपर I-III एवं प्री नेगेटिव मार्किंग पैटर्न समझाएं',
  'RPSC APO के लिए BNSS धारा 173 (FIR) और BNS के मुख्य बिंदु बताएं',
  'रीट / ग्रेड-II शिक्षा मनोविज्ञान के प्रमुख सिद्धांत समझाएं',
  'CET 12वीं स्तर और स्नातक स्तर के सिलेबस की तुलना करें',
];

const FREE_DAILY_DOUBT_LIMIT = 5;

const getLocalDateKey = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getDoubtUsageKey = (userId: string) =>
  `marulakshya_doubt_usage_${userId}_${getLocalDateKey()}`;

const readDoubtUsageCount = (userId: string): number => {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(getDoubtUsageKey(userId));
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
};

const writeDoubtUsageCount = (userId: string, count: number) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getDoubtUsageKey(userId), String(count));
  } catch {
    // Ignore storage quota errors
  }
};

const getStatusBadgeClasses = (status: ExamStatusBadge) => {
  if (status === 'Upcoming') {
    return 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40';
  }
  if (status === 'Completed') {
    return 'bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30';
  }
  return 'bg-[#F5F5F4] text-[#57534E] border-[#D6D3D1]';
};

const getUserInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ML';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const getPlanLabel = (plan: UserProfile['plan'], isHi: boolean) =>
  localizePlanTierLabel(plan, isHi);

export const StudentPortalView: React.FC<StudentPortalViewProps> = ({
  user,
  activeExam,
  attempts,
  exams,
  mockTests,
  questions,
  currentAffairs,
  leaderboard,
  pricingPlans,
  orders,
  walletTransactions,
  creatorCommissions,
  bookmarkedArticleIds,
  siteSettings,
  onChangeActiveExam,
  onToggleBookmark,
  onReadArticle,
  onViewSyllabus,
  onLaunchTest,
  onUpgradePlan,
  onSelectPaidPlanForCheckout,
  onRefreshWalletData,
  onSwitchView,
  onLogout,
  onJoinWatchlist,
}) => {
  const { lang: globalLang, t, isHi } = useLanguage();
  const [activeTab, setActiveTab] = useState<StudentTabId>('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [examBoardFilter, setExamBoardFilter] = useState<'All' | ExamBoardCategory>('All');
  const [examSearch, setExamSearch] = useState('');
  const [testTypeFilter, setTestTypeFilter] = useState<'all' | 'mock' | 'pyq' | 'sectional' | 'remedial'>('all');
  const [testLang, setTestLang] = useState<LanguageMode>(globalLang);
  const [newsSearch, setNewsSearch] = useState('');
  const [newsCategory, setNewsCategory] = useState('All');
  const [masteredQuestionIds, setMasteredQuestionIds] = useState<string[]>([]);

  useEffect(() => {
    setTestLang(globalLang);
  }, [globalLang]);

  // AI Doubt Solver state & daily free quota (5/day for free users; unlimited for PRO/admin)
  const hasProAccess =
    user.role === 'admin' || (Boolean(user.plan) && user.plan !== 'free');
  const primaryPaidPlan = useMemo(
    () =>
      pricingPlans.find((p) => p.id === 'single' && p.priceInr > 0) ||
      pricingPlans.find((p) => p.priceInr > 0) ||
      null,
    [pricingPlans]
  );
  const [doubtUsedToday, setDoubtUsedToday] = useState<number>(() =>
    readDoubtUsageCount(user.id)
  );
  const [doubtLang, setDoubtLang] = useState<'bilingual' | 'en' | 'hi'>(isHi ? 'hi' : 'bilingual');
  const [doubtInput, setDoubtInput] = useState('');
  const [doubtLoading, setDoubtLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: isHi
        ? `नमस्ते ${user.name}! मैं आपका ${siteSettings.siteName} विषय मेंटर हूँ। ऊपर दिए गए बार से अपनी सक्रिय परीक्षा कभी भी बदलें — राजस्थान GK, इतिहास, राजव्यवस्था, विधि (BNS/BNSS), अर्थव्यवस्था, शिक्षा मनोविज्ञान या तकनीकी विषयों से संबंधित कोई भी डाउट हिंदी या अंग्रेज़ी में पूछें।`
        : `Namaste ${user.name}! I am your ${siteSettings.siteName} Subject Mentor. Switch your active exam anytime in the top bar—ask any doubt from Rajasthan GK, History, Polity, Law (BNS/BNSS), Economy, Pedagogy, or Technical subjects in Hindi or English.`,
    },
  ]);

  useEffect(() => {
    setDoubtUsedToday(readDoubtUsageCount(user.id));
  }, [user.id]);

  const doubtsRemainingToday = Math.max(0, FREE_DAILY_DOUBT_LIMIT - doubtUsedToday);
  const isDoubtLimitReached = !hasProAccess && doubtsRemainingToday <= 0;

  useEffect(() => {
    setDoubtLang(isHi ? 'hi' : 'bilingual');
    setChatHistory((prev) =>
      prev.map((msg) =>
        msg.id === 'welcome-1'
          ? {
              ...msg,
              content: isHi
                ? `नमस्ते ${user.name}! मैं आपका ${siteSettings.siteName} विषय मेंटर हूँ। ऊपर दिए गए बार से अपनी सक्रिय परीक्षा कभी भी बदलें — राजस्थान GK, इतिहास, राजव्यवस्था, विधि (BNS/BNSS), अर्थव्यवस्था, शिक्षा मनोविज्ञान या तकनीकी विषयों से संबंधित कोई भी डाउट हिंदी या अंग्रेज़ी में पूछें।`
                : `Namaste ${user.name}! I am your ${siteSettings.siteName} Subject Mentor. Switch your active exam anytime in the top bar—ask any doubt from Rajasthan GK, History, Polity, Law (BNS/BNSS), Economy, Pedagogy, or Technical subjects in Hindi or English.`,
            }
          : msg
      )
    );
  }, [isHi, user.name, siteSettings.siteName]);

  // Strictly single active exam context
  const activeAttempts = useMemo(
    () => attempts.filter((a) => a.examId === activeExam.id || a.examCode === activeExam.code),
    [attempts, activeExam]
  );

  const activeTestsAttempted = activeAttempts.length;
  const activeAverageScore =
    activeTestsAttempted > 0
      ? Number(
          (
            activeAttempts.reduce((sum, item) => sum + item.scorePercent, 0) / activeTestsAttempted
          ).toFixed(1)
        )
      : 0;
  const activeRank =
    activeTestsAttempted > 0
      ? activeAverageScore >= 80
        ? 1
        : activeAverageScore >= 60
          ? 2
          : 3
      : null;

  const priorityExam = useMemo(
    () => exams.find((ex) => ex.isPriority || ex.id === 'cet-graduate-2026') || null,
    [exams]
  );

  const filteredCatalogExams = useMemo(() => {
    return exams.filter((exam) => {
      if (examBoardFilter !== 'All' && exam.boardCategory !== examBoardFilter) {
        return false;
      }
      if (examSearch.trim()) {
        const q = examSearch.toLowerCase();
        return (
          exam.title.toLowerCase().includes(q) ||
          exam.titleHi.includes(examSearch) ||
          exam.code.toLowerCase().includes(q) ||
          exam.category.toLowerCase().includes(q)
        );
      }
      if (
        priorityExam &&
        exam.id === priorityExam.id &&
        (examBoardFilter === 'All' || priorityExam.boardCategory === examBoardFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [exams, examBoardFilter, examSearch, priorityExam]);

  const liveExams = useMemo(
    () =>
      exams.filter((ex) =>
        ex.availabilityStatus ? ex.availabilityStatus === 'live' : ex.isLive !== false
      ),
    [exams]
  );

  const isActiveExamLive = activeExam.availabilityStatus
    ? activeExam.availabilityStatus === 'live'
    : activeExam.isLive !== false;

  // Strict single-exam & LIVE-only isolation: only LIVE exams display real published mock tests
  const activeExamTests = useMemo(() => {
    if (!isActiveExamLive) return [];
    const publishedForExam = mockTests.filter(
      (t) =>
        t.status === 'Published' &&
        (t.examCode === activeExam.code || (t.examId && t.examId === activeExam.id))
    );
    return publishedForExam.filter((t) => testTypeFilter === 'all' || t.type === testTypeFilter);
  }, [mockTests, activeExam, isActiveExamLive, testTypeFilter]);

  const publishedNews = useMemo(() => {
    return currentAffairs.filter((a) => {
      if (a.status !== 'published') return false;
      if (newsCategory !== 'All' && a.category !== newsCategory) return false;
      if (
        newsSearch.trim() &&
        !a.title.toLowerCase().includes(newsSearch.toLowerCase()) &&
        !a.titleHi.includes(newsSearch)
      ) {
        return false;
      }
      return true;
    });
  }, [currentAffairs, newsCategory, newsSearch]);

  const newsCategories = [
    'All',
    ...Array.from(
      new Set(currentAffairs.filter((a) => a.status === 'published').map((a) => a.category))
    ),
  ];

  const combinedLeaderboard = useMemo(() => {
    const dbRows = leaderboard.filter((row) => row.targetExam === activeExam.code);
    const hasCurrentUserInDb = dbRows.some((r) => r.isCurrentUser);

    if (hasCurrentUserInDb || activeTestsAttempted === 0) {
      return dbRows;
    }

    const userRow: LeaderboardEntry = {
      rank: dbRows.length + 1,
      name: isHi ? `${user.name} (आप)` : `${user.name} (You)`,
      city: user.city,
      targetExam: activeExam.code,
      score: Number((activeAverageScore / 10).toFixed(1)),
      accuracy: activeAverageScore,
      percentile: Math.min(99, Math.round(activeAverageScore)),
      testsCompleted: activeTestsAttempted,
      isCurrentUser: true,
    };

    return [...dbRows, userRow]
      .sort((a, b) => b.accuracy - a.accuracy || b.testsCompleted - a.testsCompleted)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  }, [leaderboard, user, activeExam, activeTestsAttempted, activeAverageScore, isHi]);

  const missedQuestions = useMemo(() => {
    const ids = new Set<string>();
    attempts.forEach((att) => {
      if (att.examId === activeExam.id || att.examCode === activeExam.code) {
        att.missedQuestionIds?.forEach((qid) => ids.add(qid));
      }
    });
    return Array.from(ids)
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is QuestionItem => Boolean(q));
  }, [attempts, activeExam, questions]);

  const handleSendDoubt = async (preset?: string) => {
    const text = (preset ?? doubtInput).trim();
    if (!text || doubtLoading) return;

    if (!hasProAccess) {
      const currentCount = readDoubtUsageCount(user.id);
      if (currentCount >= FREE_DAILY_DOUBT_LIMIT) {
        setDoubtUsedToday(currentCount);
        return;
      }
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
    };
    const updatedHistory = [...chatHistory, userMsg];
    setChatHistory(updatedHistory);
    if (!preset) setDoubtInput('');
    setDoubtLoading(true);

    try {
      const reply = await askGroqDoubt({
        question: text,
        targetExam: activeExam.code,
        language: doubtLang,
        history: updatedHistory.slice(-6).map((m) => ({
          role: m.role,
          content: m.content,
        })),
      });

      if (!hasProAccess) {
        const nextCount = readDoubtUsageCount(user.id) + 1;
        writeDoubtUsageCount(user.id, nextCount);
        setDoubtUsedToday(nextCount);
      }

      setChatHistory((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply,
        },
      ]);
    } catch (err) {
      setChatHistory((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content:
            err instanceof Error
              ? err.message
              : isHi
                ? 'अभी AI से उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
                : 'Unable to get an answer from Groq AI right now. Please try again.',
          isError: true,
        },
      ]);
    } finally {
      setDoubtLoading(false);
    }
  };

  const launchPrimaryMock = () => {
    const firstTest = activeExamTests[0];
    if (firstTest) onLaunchTest(firstTest, testLang, activeExam);
    else setActiveTab('tests');
  };

  const navItems: {
    id: StudentTabId;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: t('tabOverview'), shortLabel: t('shortHome'), icon: LayoutDashboard },
    {
      id: 'cet-study',
      label: isHi ? 'CET 2026 नोट्स (280 MCQs)' : 'CET 2026 Study Hub',
      shortLabel: isHi ? 'नोट्स' : 'Notes',
      icon: BookOpen,
    },
    { id: 'exams', label: t('tabExams'), shortLabel: t('shortExams'), icon: GraduationCap },
    { id: 'tests', label: t('tabTests'), shortLabel: t('shortTests'), icon: FileText },
    { id: 'current-affairs', label: t('tabCurrentAffairs'), shortLabel: t('shortAffairs'), icon: Newspaper },
    { id: 'leaderboard', label: t('tabLeaderboard'), shortLabel: t('shortRanks'), icon: Trophy },
    { id: 'doubt-solver', label: t('tabDoubtSolver'), shortLabel: t('shortDoubts'), icon: MessageSquare },
    { id: 'error-notebook', label: t('tabErrorNotebook'), shortLabel: t('shortMistakes'), icon: BookMarked },
    { id: 'wallet', label: t('tabWallet'), shortLabel: t('shortWallet'), icon: Wallet },
    { id: 'pricing', label: t('tabPricing'), shortLabel: t('shortPlan'), icon: CreditCard },
  ];

  const activeNavMeta = navItems.find((item) => item.id === activeTab) || navItems[0];
  const userInitials = getUserInitials(user.name);
  const firstName = user.name.trim().split(/\s+/)[0] || user.name;
  const planLabel = getPlanLabel(user.plan, isHi);

  const selectTabAndCloseDrawer = (tab: StudentTabId) => {
    setActiveTab(tab);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#29150B] flex flex-col md:flex-row">
      {/* Desktop Collapsible Sidebar (md+) */}
      <aside
        className={`hidden md:flex md:flex-col bg-white border-r border-[#FED7AA] shrink-0 justify-between transition-[width] duration-200 ${
          sidebarCollapsed ? 'md:w-[76px]' : 'md:w-64'
        }`}
      >
        <div>
          <div
            className={`h-14 sm:h-16 border-b border-[#FED7AA] flex items-center ${
              sidebarCollapsed ? 'justify-center px-2' : 'px-5 gap-2.5'
            }`}
          >
            <BrandLogoMark
              logoUrl={siteSettings.logoUrl}
              siteName={siteSettings.siteName}
              className="w-8 h-8"
            />
            {!sidebarCollapsed && (
              <span className="text-lg font-bold text-[#7C2D12] font-display truncate">
                {siteSettings.siteName}
              </span>
            )}
          </div>

          {!sidebarCollapsed && (
            <div className="p-4 border-b border-[#FDE68A] bg-[#FFFBEB]/80 space-y-1">
              <p className="text-[11px] font-semibold text-[#C2410C]">{t('aspirantProfile')}</p>
              <p className="text-sm font-bold text-[#29150B] truncate">{user.name}</p>
              <p className="text-xs text-[#7C2D12]/80 truncate">
                {user.city} · <strong>{activeExam.code}</strong>
              </p>
              <p className="text-[11px] font-semibold text-[#C2410C]">
                {activeExam.mode === 'OMR'
                  ? isHi
                    ? 'OMR मोड • 5 विकल्प'
                    : 'OMR Mode • 5 Options'
                  : isHi
                    ? 'CBT मोड • ऑनलाइन'
                    : 'CBT Mode • Online'}
              </p>
            </div>
          )}

          <nav className="p-2.5 space-y-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={sidebarCollapsed ? item.label : undefined}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center rounded-xl text-sm font-medium transition-colors cursor-pointer min-h-[42px] ${
                    sidebarCollapsed ? 'justify-center px-2' : 'gap-3 px-3.5 py-2'
                  } ${
                    active
                      ? 'bg-[#C2410C] text-white'
                      : 'text-[#7C2D12] hover:bg-[#FFFBEB]'
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-2.5 border-t border-[#FED7AA] space-y-1">
          <button
            type="button"
            title={sidebarCollapsed ? t('navHomePage') : undefined}
            onClick={() => onSwitchView('guest')}
            className={`w-full flex items-center rounded-xl text-xs font-semibold text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer min-h-[40px] ${
              sidebarCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3.5 py-2'
            }`}
          >
            <Home className="w-4 h-4 text-[#C2410C] shrink-0" />
            {!sidebarCollapsed && <span>{t('navHomePage')}</span>}
          </button>

          {user.role === 'admin' && (
            <button
              type="button"
              title={sidebarCollapsed ? t('navAdminView') : undefined}
              onClick={() => onSwitchView('admin')}
              className={`w-full flex items-center rounded-xl text-xs font-semibold text-[#7C2D12] bg-[#FFFBEB] border border-[#FDE68A] hover:border-[#C2410C] cursor-pointer min-h-[40px] ${
                sidebarCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3.5 py-2'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" />
              {!sidebarCollapsed && <span>{t('navAdminView')}</span>}
            </button>
          )}

          <button
            type="button"
            title={sidebarCollapsed ? t('navLogout') : undefined}
            onClick={onLogout}
            className={`w-full flex items-center rounded-xl text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer min-h-[40px] ${
              sidebarCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3.5 py-2'
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span>{t('navLogout')}</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Out Hamburger Drawer Menu */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Student navigation menu"
        >
          <div
            className="w-72 max-w-[84vw] bg-white h-full border-r border-[#FED7AA] shadow-2xl flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="h-14 px-4 border-b border-[#FED7AA] flex items-center justify-between gap-2 bg-[#FFFBEB]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogoMark
                    logoUrl={siteSettings.logoUrl}
                    siteName={siteSettings.siteName}
                    className="w-7 h-7"
                  />
                  <span className="text-base font-bold text-[#7C2D12] font-display truncate">
                    {siteSettings.siteName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#7C2D12] hover:bg-white cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 border-b border-[#FDE68A] bg-[#FFFBEB]/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#7C2D12] text-[#FFFBEB] text-xs font-bold flex items-center justify-center shrink-0">
                  {userInitials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#29150B] truncate">{user.name}</p>
                  <p className="text-xs text-[#7C2D12]/80 truncate">
                    {activeExam.code} · {activeExam.mode} · {planLabel}
                  </p>
                </div>
              </div>

              <nav className="p-3 space-y-1">
                {navItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTabAndCloseDrawer(item.id)}
                      className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C2410C] text-white font-semibold'
                          : 'text-[#7C2D12] hover:bg-[#FFFBEB]'
                      }`}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}

                <div className="pt-2 mt-2 border-t border-[#FDE68A] space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onSwitchView('guest');
                    }}
                    className="w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
                  >
                    <Home className="w-4 h-4 text-[#C2410C] shrink-0" />
                    <span>{t('navHomePage')}</span>
                  </button>

                  {user.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onSwitchView('admin');
                      }}
                      className="w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#7C2D12] bg-[#FFFBEB] border border-[#FDE68A] cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" />
                      <span>{t('navAdminView')}</span>
                    </button>
                  )}
                </div>
              </nav>
            </div>

            <div className="p-3 border-t border-[#FED7AA]">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onLogout();
                }}
                className="w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#B91C1C] bg-[#FEF2F2]/70 hover:bg-[#FEF2F2] cursor-pointer"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>{t('navLogout')}</span>
              </button>
            </div>
          </div>

          <div
            className="flex-1 bg-[#29150B]/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Slim Top App Bar */}
        <header className="h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-[#FED7AA] px-3 sm:px-6 flex items-center justify-between gap-2 sticky top-0 z-30">
          {/* Left: Hamburger + Compact Logo (Mobile) / Collapse Toggle + Section Title (Desktop) */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="md:hidden min-h-[44px] min-w-[44px] -ml-1.5 flex items-center justify-center rounded-xl text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="md:hidden flex items-center gap-2">
              <BrandLogoMark
                logoUrl={siteSettings.logoUrl}
                siteName={siteSettings.siteName}
                className="w-7 h-7"
              />
              <span className="hidden sm:inline text-sm font-bold text-[#7C2D12] font-display">
                {siteSettings.siteName}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              className="hidden md:flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] hover:border-[#C2410C] cursor-pointer"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>

            <span className="hidden md:inline text-sm font-bold text-[#29150B] truncate">
              {activeNavMeta.label}
            </span>
          </div>

          {/* Center: Compact Active Exam Pill Switcher with OMR/CBT indicator */}
          <div className="relative inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 min-h-[38px] rounded-full bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] focus-within:ring-2 focus-within:ring-[#C2410C]/25 transition-colors max-w-[195px] sm:max-w-[300px]">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                activeExam.mode === 'OMR' ? 'bg-[#C2410C]' : 'bg-[#15803D]'
              }`}
              aria-hidden="true"
            />
            <span className="text-xs font-bold text-[#29150B] truncate sm:hidden">
              {activeExam.code}
            </span>
            <span className="hidden sm:inline text-xs font-bold text-[#29150B] truncate">
              {isHi ? activeExam.titleHi : activeExam.title}
            </span>
            <span
              className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full leading-none shrink-0 ${
                activeExam.mode === 'OMR'
                  ? 'bg-[#FED7AA]/70 text-[#7C2D12]'
                  : 'bg-[#DCFCE7] text-[#15803D]'
              }`}
            >
              {activeExam.mode}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#7C2D12] shrink-0" />

            <select
              id="header-active-exam"
              value={activeExam.id}
              onChange={(e) => onChangeActiveExam(e.target.value)}
              aria-label={isHi ? 'सक्रिय लक्ष्य परीक्षा बदलें' : 'Switch Active Target Exam'}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            >
              {!isActiveExamLive && (
                <option value={activeExam.id} disabled>
                  {isHi ? activeExam.titleHi : activeExam.title} ({isHi ? 'आगामी' : 'Upcoming'})
                </option>
              )}
              {liveExams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {isHi ? ex.titleHi : ex.title} ({ex.mode})
                </option>
              ))}
            </select>
          </div>

          {/* Right: Language Switcher + User Avatar Initials Circle */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setActiveTab('wallet')}
              className="w-9 h-9 rounded-full bg-[#7C2D12] hover:bg-[#C2410C] text-[#FFFBEB] text-xs font-bold flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label={`${user.name} account and wallet`}
              title={`${user.name} · Wallet ₹${user.walletBalance}`}
            >
              {userInitials}
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 pb-20 md:pb-8 max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          {/* Compact Hero Greeting Strip */}
          <section className="bg-white border border-[#FED7AA] rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-[#29150B] truncate">
                {t('greetingNamaste')}, {firstName} 👋
              </h1>
              <span className="hidden sm:inline text-xs text-[#7C2D12]/70 truncate">
                · {user.location || user.city}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2.5 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[11px] font-semibold text-[#7C2D12] whitespace-nowrap">
                {isHi ? activeExam.code : activeExam.code} • {activeExam.mode}
              </span>
              <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-[#FEF3C7]/70 border border-[#FDE68A] text-[11px] font-semibold text-[#B45309] whitespace-nowrap">
                {planLabel}
              </span>
            </div>
          </section>

          {activeTab === 'cet-study' && (
            <CetStudyHub
              embedded
              currentUser={user}
              pricingPlans={pricingPlans}
              onSelectPaidPlanForCheckout={onSelectPaidPlanForCheckout}
              onBackToApp={() => setActiveTab('overview')}
            />
          )}

          {activeTab === 'overview' && (
            <>
              {/* Featured #1 Priority Exam Card when focused on CET Graduate 2026 */}
              {(activeExam.isPriority || activeExam.id === 'cet-graduate-2026') && (
                <FeaturedCetCard
                  exam={activeExam}
                  onReadMore={onViewSyllabus}
                  onStartFreeTest={() => launchPrimaryMock()}
                  isActiveExam
                />
              )}

              {/* Redesigned Compact & Balanced 2x2 / 4-col Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-white border border-[#FED7AA] rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#7C2D12]/80 truncate">
                      {t('statTestsTaken')}
                    </span>
                    <span className="w-7 h-7 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#C2410C] flex items-center justify-center shrink-0">
                      <FileText className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#29150B] font-mono-num leading-tight">
                      {activeTestsAttempted}
                    </p>
                    <p className="text-[11px] text-[#7C2D12]/70 truncate mt-0.5">
                      {activeTestsAttempted === 0
                        ? isHi
                          ? `${activeExam.mode} के लिए तैयार`
                          : `Ready for ${activeExam.mode}`
                        : isHi
                          ? `${activeExam.code} पूर्ण`
                          : `${activeExam.code} completed`}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#7C2D12]/80 truncate">
                      {t('statAvgScore')}
                    </span>
                    <span className="w-7 h-7 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#C2410C] flex items-center justify-center shrink-0">
                      <Target className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#29150B] font-mono-num leading-tight">
                      {activeTestsAttempted > 0 ? `${activeAverageScore}%` : '—'}
                    </p>
                    <p className="text-[11px] text-[#7C2D12]/70 truncate mt-0.5">
                      {activeTestsAttempted > 0
                        ? isHi
                          ? 'सभी प्रयासों में'
                          : 'Across attempts'
                        : isHi
                          ? 'स्कोर के लिए टेस्ट दें'
                          : 'Attempt to score'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#7C2D12]/80 truncate">
                      {isHi ? 'वर्तमान रैंक' : 'Current Rank'}
                    </span>
                    <span className="w-7 h-7 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] flex items-center justify-center shrink-0">
                      <Trophy className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#29150B] font-mono-num leading-tight truncate">
                      {activeRank !== null ? `#${activeRank}` : isHi ? 'अरैंक' : 'Unranked'}
                    </p>
                    <p className="text-[11px] text-[#7C2D12]/70 truncate mt-0.5">
                      {isHi ? 'सबमिट करने पर अपडेट' : 'Updates on submit'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#7C2D12]/80 truncate">
                      {isHi ? 'परीक्षा मोड' : 'Exam Mode'}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 ${
                        activeExam.mode === 'OMR'
                          ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#C2410C]'
                          : 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#29150B] font-mono-num leading-tight">
                      {activeExam.mode}
                    </p>
                    <p className="text-[11px] text-[#7C2D12]/70 truncate mt-0.5">
                      {activeExam.mode === 'OMR'
                        ? isHi
                          ? '5 विकल्प • +10 मिनट'
                          : '5 Options • +10m'
                        : isHi
                          ? 'ऑनलाइन CBT इंजन'
                          : 'Online CBT Engine'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Score Progression + Active Exam Snapshot */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
                <div className="lg:col-span-7 bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-[#29150B] truncate">
                        {isHi
                          ? `${activeExam.code} ${activeExam.mode} स्कोर प्रगति`
                          : `${activeExam.code} ${activeExam.mode} Score Progression`}
                      </h2>
                      <p className="text-xs text-[#7C2D12]/75 truncate">
                        {isHi
                          ? `आपके सबमिट किए गए ${activeExam.titleHi} टेस्ट का लाइव ट्रेंड`
                          : `Live trend from your submitted ${activeExam.title} tests`}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#C2410C] font-mono-num whitespace-nowrap shrink-0">
                      {isHi ? `${activeAttempts.length} रिकॉर्ड` : `${activeAttempts.length} Recorded`}
                    </span>
                  </div>

                  {activeAttempts.length === 0 ? (
                    <div className="border border-dashed border-[#FED7AA] bg-[#FFFBEB]/75 rounded-xl px-4 py-6 flex flex-col items-center justify-center text-center space-y-3">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#FED7AA] text-[#C2410C] flex items-center justify-center shadow-xs">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#29150B]">
                          {isHi
                            ? `अभी तक कोई ${activeExam.code} स्कोर रिकॉर्ड नहीं है`
                            : `No ${activeExam.code} scores recorded yet`}
                        </p>
                        <p className="text-xs text-[#5C3A28] max-w-sm leading-relaxed">
                          {isHi
                            ? `अपनी वास्तविक सटीकता देखने के लिए ${
                                activeExam.mode === 'OMR' ? '5-विकल्प डिजिटल OMR' : 'मानक ऑनलाइन CBT'
                              } मॉक टेस्ट पूरा करें।`
                            : `Complete a ${
                                activeExam.mode === 'OMR' ? '5-option Digital OMR' : 'Standard Online CBT'
                              } mock test to chart your real accuracy.`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={launchPrimaryMock}
                        className="min-h-[42px] px-4 py-2 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>
                          {isHi
                            ? `पहला ${activeExam.mode} मॉक टेस्ट शुरू करें`
                            : `Start First ${activeExam.mode} Mock Test`}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="h-44 flex items-end justify-start gap-3 sm:gap-4 pt-4 border-t border-[#FDE68A]">
                      {activeAttempts.slice(-7).map((att, i) => (
                        <div key={i} className="flex-1 max-w-[56px] flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[11px] font-semibold text-[#7C2D12] font-mono-num">
                            {att.scorePercent}%
                          </span>
                          <div className="w-full bg-[#FFFBEB] border border-[#FED7AA] rounded-t-lg h-28 flex items-end overflow-hidden">
                            <div
                              className="w-full bg-[#C2410C] rounded-t-md transition-all"
                              style={{ height: `${Math.max(12, att.scorePercent)}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-[#7C2D12]/70 font-mono-num">T{i + 1}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="font-semibold text-[#C2410C] truncate">
                        {activeExam.boardCategory} · {activeExam.mode} {isHi ? 'मोड' : 'Mode'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap shrink-0 ${getStatusBadgeClasses(
                          activeExam.status
                        )}`}
                      >
                        {localizeStatus(activeExam.statusDetail || activeExam.status, isHi)}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-[#29150B]">
                      {isHi ? activeExam.titleHi : activeExam.title}
                    </h2>

                    <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 space-y-2 text-xs">
                      <div>
                        <span className="text-[#7C2D12]/75 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#C2410C]" />
                          {t('examDates')}
                        </span>
                        <p className="font-bold text-[#29150B] mt-0.5">
                          {localizeCommonText(activeExam.datesSummary, isHi)}
                        </p>
                      </div>
                      <div>
                        <span className="text-[#7C2D12]/75">{isHi ? 'पैटर्न: ' : 'Pattern: '}</span>
                        <span className="font-semibold text-[#3F2417]">
                          {localizeCommonText(activeExam.patternSummary, isHi)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => onViewSyllabus(activeExam)}
                        className="font-semibold text-[#C2410C] hover:underline cursor-pointer"
                      >
                        {t('viewSyllabusBtn')}
                      </button>
                      <a
                        href={activeExam.officialWebsiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#7C2D12] hover:underline inline-flex items-center gap-1"
                      >
                        <span>{t('modalOfficialPortal')}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={launchPrimaryMock}
                      className="flex-1 min-h-[42px] py-2 px-4 text-xs font-semibold bg-[#C2410C] text-white rounded-xl hover:bg-[#9A3412] transition-colors cursor-pointer"
                    >
                      {activeExam.mode === 'OMR' ? t('startMockTest') : t('startCbtTest')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('doubt-solver')}
                      className="min-h-[42px] py-2 px-3 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] rounded-xl hover:bg-[#FEF3C7] cursor-pointer whitespace-nowrap"
                    >
                      {t('askAiMentor')}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm sm:text-base font-bold text-[#29150B]">
                    {isHi ? 'राजस्थान करेंट अफेयर्स संक्षेप' : 'Rajasthan Current Affairs Briefs'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('current-affairs')}
                    className="text-xs font-semibold text-[#C2410C] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {t('viewAll')} &rarr;
                  </button>
                </div>

                {currentAffairs.filter((article) => article.status === 'published').length === 0 ? (
                  <div className="border border-dashed border-[#FED7AA] bg-[#FFFBEB]/70 rounded-xl p-6 text-center">
                    <p className="text-xs font-semibold text-[#7C2D12]">
                      {isHi
                        ? 'अभी कोई समसामयिकी लेख प्रकाशित नहीं है। नए सत्यापित अपडेट जल्द यहाँ दिखेंगे।'
                        : 'No current affairs briefs published yet. Verified Rajasthan updates will appear here soon.'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                    {currentAffairs
                      .filter((article) => article.status === 'published')
                      .slice(0, 3)
                      .map((article) => (
                        <div
                          key={article.id}
                          className="border border-[#FED7AA] bg-[#FFFBEB] rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-2.5"
                        >
                          <div className="space-y-1">
                            <p className="text-[11px] font-medium text-[#C2410C]">
                              {localizeCategory(article.category, isHi)} ·{' '}
                              {localizeCommonText(article.date, isHi)}
                            </p>
                            <h3 className="text-sm font-bold text-[#29150B] line-clamp-2">
                              {isHi ? article.titleHi || article.title : article.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => onReadArticle(article)}
                            className="text-xs font-semibold text-[#7C2D12] hover:text-[#C2410C] inline-flex items-center gap-1 cursor-pointer self-start"
                          >
                            <span>{t('readMore')}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* RPSC & RSSB Exams Catalog Tab */}
          {activeTab === 'exams' && (
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-1 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl self-start overflow-x-auto max-w-full">
                  {([
                    { id: 'All', label: t('filterAllExams') },
                    { id: 'RPSC', label: 'RPSC' },
                    { id: 'RSSB / RSMSSB', label: 'RSSB / RSMSSB' },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setExamBoardFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                        examBoardFilter === tab.id
                          ? 'bg-[#C2410C] text-white'
                          : 'text-[#7C2D12] hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-[#7C2D12]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={examSearch}
                    onChange={(e) => setExamSearch(e.target.value)}
                    placeholder={isHi ? 'RPSC / RSSB परीक्षाएं खोजें...' : 'Search RPSC / RSSB exams...'}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
              </div>

              {priorityExam &&
                !examSearch.trim() &&
                (examBoardFilter === 'All' || priorityExam.boardCategory === examBoardFilter) && (
                  <FeaturedCetCard
                    exam={priorityExam}
                    onReadMore={onViewSyllabus}
                    onStartFreeTest={() => {
                      onChangeActiveExam(priorityExam.id);
                      setActiveTab('tests');
                    }}
                    onSetActive={(id) => {
                      onChangeActiveExam(id);
                      setActiveTab('overview');
                    }}
                    isActiveExam={activeExam.id === priorityExam.id}
                  />
                )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredCatalogExams.map((exam) => {
                  const isCurrentActive = exam.id === activeExam.id;
                  const examAvail = exam.availabilityStatus || (exam.isLive === false ? 'coming_soon' : 'live');
                  const isLive = examAvail === 'live';
                  return (
                    <div
                      key={exam.id}
                      className={`bg-white rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 border ${
                        isCurrentActive ? 'border-2 border-[#C2410C]' : 'border-[#FED7AA]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#C2410C]">
                            {exam.boardCategory} · {exam.mode}
                          </span>
                          {isLive ? (
                            <span className="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                              <span>{isHi ? 'लाइव' : 'LIVE'}</span>
                            </span>
                          ) : examAvail === 'in_progress' ? (
                            <span className="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-[#FFEDD5] text-[#C2410C] border-[#FDBA74] inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] animate-pulse" />
                              <span>{isHi ? 'जल्द लॉन्च होगा' : 'Launching Soon'}</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/50">
                              {isHi ? 'शीघ्र आ रहा है' : 'Coming Soon'}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-[#29150B]">
                          {isHi ? exam.titleHi : exam.title}
                        </h3>
                        <p className="text-xs text-[#3F2417] leading-snug">
                          {localizeCommonText(exam.datesSummary, isHi)}
                        </p>
                        <p className="text-xs text-[#7C2D12]/80 line-clamp-2">
                          {localizeCommonText(exam.patternSummary, isHi)}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-[#FDE68A]">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewSyllabus(exam)}
                            className="flex-1 min-h-[38px] py-2 px-3 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] rounded-lg hover:bg-[#FEF3C7] cursor-pointer"
                          >
                            {t('viewSyllabusBtn')}
                          </button>
                          {isLive ? (
                            <button
                              type="button"
                              onClick={() => {
                                onChangeActiveExam(exam.id);
                                setActiveTab('tests');
                              }}
                              className={`min-h-[38px] py-2 px-3 text-xs font-semibold rounded-lg cursor-pointer ${
                                isCurrentActive
                                  ? 'bg-[#7C2D12] text-white'
                                  : 'bg-[#C2410C] text-white hover:bg-[#9A3412]'
                              }`}
                            >
                              {isCurrentActive
                                ? isHi
                                  ? 'सक्रिय ट्रैक'
                                  : 'Active Track'
                                : isHi
                                  ? 'सक्रिय करें'
                                  : 'Set Active'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onJoinWatchlist?.(exam)}
                              className={`min-h-[38px] py-2 px-3 text-xs font-bold text-white rounded-lg inline-flex items-center gap-1 cursor-pointer ${
                                examAvail === 'in_progress'
                                  ? 'bg-[#C2410C] hover:bg-[#9A3412]'
                                  : 'bg-[#D97706] hover:bg-[#B45309]'
                              }`}
                            >
                              <Bell className="w-3.5 h-3.5" />
                              <span>{isHi ? 'प्री-रजिस्टर' : 'Pre-Register'}</span>
                            </button>
                          )}
                        </div>
                        <a
                          href={exam.officialWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-1.5 px-3 text-xs font-semibold border border-[#FDE68A] bg-white hover:bg-[#FFFBEB] text-[#7C2D12] rounded-lg flex items-center justify-center gap-1.5"
                        >
                          <span>{t('officialWebsite')}</span>
                          <ExternalLink className="w-3 h-3 text-[#C2410C]" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div className="space-y-4 sm:space-y-5">
              {/* Active Exam Mode Context Strip */}
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#C2410C]">
                    {isHi ? 'सक्रिय परीक्षा संदर्भ: ' : 'Active Exam Context: '}
                    {isHi ? activeExam.titleHi : activeExam.title} ({activeExam.mode}{' '}
                    {isHi ? 'मोड' : 'Mode'})
                  </p>
                  <p className="text-xs text-[#5C3A28]">
                    {activeExam.mode === 'OMR'
                      ? isHi
                        ? 'डिजिटल OMR अभ्यास मोड के लिए स्वतः सेट: स्प्लिट-स्क्रीन पेपर + 5-विकल्प (A–E) बबल शीट एवं +10 मिनट अतिरिक्त समय।'
                        : 'Auto-configured for Digital OMR Practice Mode: Split-screen paper + 5-option (A–E) bubble sheet with +10m OMR time.'
                      : isHi
                        ? 'मानक ऑनलाइन CBT मोड के लिए स्वतः सेट: पूर्ण-चौड़ाई प्रश्न स्क्रीन, 4 विकल्प और प्रश्न पैलेट।'
                        : 'Auto-configured for Standard Online CBT Mode: Full-width question viewer, 4 options, and Question Palette.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl overflow-x-auto max-w-full">
                    {([
                      { id: 'all', label: t('allSets') },
                      { id: 'mock', label: t('fullMocks') },
                      { id: 'sectional', label: t('sectional') },
                      { id: 'remedial', label: t('remedial') },
                      { id: 'pyq', label: t('pyqs') },
                    ] as const).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTestTypeFilter(tab.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          testTypeFilter === tab.id
                            ? 'bg-[#C2410C] text-white'
                            : 'text-[#7C2D12] hover:bg-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-[#C2410C]" />
                    <div className="flex items-center gap-1 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setTestLang('en')}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                          testLang === 'en' ? 'bg-[#7C2D12] text-white' : 'text-[#7C2D12]'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setTestLang('hi')}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                          testLang === 'hi' ? 'bg-[#7C2D12] text-white' : 'text-[#7C2D12]'
                        }`}
                      >
                        हिंदी
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {activeExamTests.length === 0 ? (
                <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 sm:p-8 text-center space-y-3">
                  <p className="text-base font-bold text-[#29150B]">
                    {!isActiveExamLive
                      ? isHi
                        ? `${activeExam.titleHi} अभी LIVE नहीं है।`
                        : `${activeExam.title} is not LIVE yet.`
                      : isHi
                        ? 'इस श्रेणी में अभी कोई प्रकाशित मॉक टेस्ट उपलब्ध नहीं है।'
                        : 'No published tests available in this category yet.'}
                  </p>
                  <p className="text-xs text-[#5C3A28] max-w-lg mx-auto">
                    {!isActiveExamLive
                      ? isHi
                        ? 'केवल LIVE परीक्षाओं के मॉक टेस्ट ही दिखाई देते हैं। प्री-रजिस्टर करें ताकि लॉन्च होते ही सूचना मिल सके।'
                        : 'Mock tests are only shown for LIVE exams. Pre-register to get notified as soon as this exam launches.'
                      : isHi
                        ? 'सभी उपलब्ध टेस्ट देखने के लिए "सभी सेट" फ़िल्टर चुनें।'
                        : 'Switch back to All Sets to view the published tests for this live exam.'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    {!isActiveExamLive ? (
                      <>
                        {onJoinWatchlist && (
                          <button
                            type="button"
                            onClick={() => onJoinWatchlist(activeExam)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                          >
                            <Bell className="w-3.5 h-3.5" />
                            <span>{isHi ? 'प्री-रजिस्टर करें' : 'Pre-Register'}</span>
                          </button>
                        )}
                        {liveExams[0] && (
                          <button
                            type="button"
                            onClick={() => onChangeActiveExam(liveExams[0].id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                          >
                            <span>
                              {isHi
                                ? `${liveExams[0].code} (LIVE) टेस्ट देखें`
                                : `Switch to ${liveExams[0].code} (LIVE)`}
                            </span>
                          </button>
                        )}
                      </>
                    ) : (
                      testTypeFilter !== 'all' && (
                        <button
                          type="button"
                          onClick={() => setTestTypeFilter('all')}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                        >
                          <span>{t('allSets')}</span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {activeExamTests.map((test) => {
                    const isFreeTest = test.id === 'cet-g-mock-free-1' && test.isFree !== false;
                    const hasPro =
                      user.role === 'admin' || Boolean(user.plan && user.plan !== 'free');
                    const isLocked = !isFreeTest && !hasPro;
                    return (
                      <div
                        key={test.id}
                        className={`bg-white border rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                          isLocked ? 'border-[#D97706]/60' : 'border-[#FED7AA]'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs text-[#7C2D12]/80 gap-2">
                            <span className="font-semibold text-[#C2410C]">
                              {activeExam.code} ·{' '}
                              {test.type === 'pyq'
                                ? isHi
                                  ? 'PYQ सेट'
                                  : 'PYQ Set'
                                : test.type === 'sectional'
                                  ? isHi
                                    ? 'विषयवार टेस्ट'
                                    : 'Sectional Test'
                                  : test.type === 'remedial'
                                    ? isHi
                                      ? 'सुधार ड्रिल'
                                      : 'Remedial Drill'
                                    : isHi
                                      ? 'पूर्ण मॉक'
                                      : 'Full Mock'}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border inline-flex items-center gap-1 ${
                                isFreeTest
                                  ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                                  : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                              }`}
                            >
                              {!isFreeTest && <Lock className="w-2.5 h-2.5" />}
                              {isFreeTest ? t('free') : t('pro')} · {activeExam.mode}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-[#29150B]">
                            {localizeCommonText(testLang === 'hi' ? test.titleHi : test.title, testLang === 'hi')}
                          </h3>

                          {test.description && (
                            <FormattedText
                              content={localizeCommonText(test.description, isHi)}
                              className="text-[11px] text-[#5C3A28]"
                            />
                          )}

                          <div className="flex items-center gap-4 text-xs text-[#5C3A28] tabular-nums pt-1">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-3.5 h-3.5 text-[#C2410C]" />
                              {test.questionsCount} {isHi ? 'प्रश्न' : 'Qs'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                              {activeExam.mode === 'OMR'
                                ? isHi
                                  ? `${test.durationMinutes} मि (+10 मि OMR)`
                                  : `${test.durationMinutes}m (+10m OMR)`
                                : isHi
                                  ? `${test.durationMinutes} मि`
                                  : `${test.durationMinutes}m`}
                            </span>
                            <span className="flex items-center gap-1">
                              <Award className="w-3.5 h-3.5 text-[#C2410C]" />
                              {test.totalMarks} {isHi ? 'अंक' : 'Marks'}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onLaunchTest(test, testLang, activeExam)}
                          className={`w-full min-h-[42px] py-2.5 px-4 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                            isLocked
                              ? 'bg-[#B45309] hover:bg-[#92400E]'
                              : 'bg-[#C2410C] hover:bg-[#9A3412]'
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isLocked
                              ? isHi
                                ? 'प्रीमियम अनलॉक करें (PRO)'
                                : 'Unlock PRO to Start'
                              : `${activeExam.mode === 'OMR' ? t('startMockTest') : t('startCbtTest')} (${testLang === 'hi' ? 'हिंदी' : 'EN'})`}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'current-affairs' && (
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#7C2D12]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={newsSearch}
                    onChange={(e) => setNewsSearch(e.target.value)}
                    placeholder={
                      isHi
                        ? 'राजस्थान करेंट अफेयर्स खोजें (हिंदी / EN)...'
                        : 'Search Rajasthan Current Affairs (EN / हिंदी)...'
                    }
                    className="w-full pl-10 pr-4 py-2 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {newsCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewsCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        newsCategory === cat
                          ? 'bg-[#C2410C] text-white'
                          : 'bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12]'
                      }`}
                    >
                      {localizeCategory(cat, isHi)}
                    </button>
                  ))}
                </div>
              </div>

              {publishedNews.length === 0 ? (
                <div className="bg-white border border-dashed border-[#FED7AA] rounded-2xl p-8 sm:p-10 text-center space-y-2">
                  <Newspaper className="w-8 h-8 text-[#D97706] mx-auto opacity-80" />
                  <p className="text-sm font-bold text-[#29150B]">
                    {isHi
                      ? 'अभी कोई राजस्थान समसामयिकी प्रकाशित नहीं है'
                      : 'No Rajasthan Current Affairs published yet'}
                  </p>
                  <p className="text-xs text-[#7C2D12]/80 max-w-md mx-auto">
                    {isHi
                      ? 'एडमिन पैनल से सत्यापित समसामयिकी लेख और MCQ प्रकाशित होते ही वे यहाँ दिखेंगे।'
                      : 'Verified current affairs briefs and quizzes will appear here once published from the Admin Panel.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                  {publishedNews.map((article) => {
                    const bookmarked = bookmarkedArticleIds.includes(article.id);
                    return (
                      <article
                        key={article.id}
                        className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-44 overflow-hidden border-b border-[#FDE68A]">
                            <SafeImage
                              src={article.imageUrl}
                              alt={isHi ? article.titleHi || article.title : article.title}
                              fallbackLabel={localizeCategory(article.category, isHi)}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4 sm:p-5 space-y-2">
                            <div className="text-xs text-[#7C2D12]/80 flex items-center gap-2">
                              <span className="font-semibold text-[#C2410C]">
                                {localizeCategory(article.category, isHi)}
                              </span>
                              <span>·</span>
                              <span>{localizeCommonText(article.date, isHi)}</span>
                            </div>
                            <h3 className="text-base font-bold text-[#29150B] line-clamp-2">
                              {isHi ? article.titleHi || article.title : article.title}
                            </h3>
                            <div className="text-sm text-[#5C3A28] line-clamp-3">
                              <FormattedText
                                content={isHi ? article.summaryHi || article.summary : article.summary}
                                inline
                              />
                            </div>
                          </div>
                        </div>

                        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => onReadArticle(article)}
                            className="text-sm font-semibold text-[#C2410C] hover:text-[#7C2D12] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{t('readMore')}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(article.id)}
                            className="text-xs font-semibold text-[#7C2D12] hover:text-[#C2410C] cursor-pointer"
                          >
                            {bookmarked
                              ? isHi
                                ? 'सहेजा गया'
                                : 'Saved'
                              : t('save')}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#FED7AA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#29150B]">
                    {isHi
                      ? `${activeExam.code} लीडरबोर्ड (${activeExam.mode} मोड)`
                      : `${activeExam.code} Leaderboard (${activeExam.mode} Mode)`}
                  </h2>
                  <p className="text-xs text-[#7C2D12]/80">
                    {isHi
                      ? `सबमिट किए गए ${activeExam.titleHi} टेस्ट प्रयासों से लाइव रैंकिंग।`
                      : `Live rankings calculated directly from submitted ${activeExam.title} test attempts.`}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#C2410C] font-mono-num">
                  {activeRank !== null
                    ? isHi
                      ? `आपकी रैंक: #${activeRank}`
                      : `Your Rank: #${activeRank}`
                    : isHi
                      ? 'अरैंक (0 टेस्ट पूर्ण)'
                      : 'Unranked (0 tests completed)'}
                </span>
              </div>

              {combinedLeaderboard.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <Trophy className="w-8 h-8 text-[#D97706] mx-auto mb-2 opacity-80" />
                  <p className="text-sm font-bold text-[#29150B]">
                    {isHi
                      ? `अभी तक कोई ${activeExam.code} टेस्ट प्रयास रिकॉर्ड नहीं हुआ`
                      : `No ${activeExam.code} test attempts recorded yet`}
                  </p>
                  <p className="text-xs text-[#7C2D12]/80 mt-1 max-w-md mx-auto">
                    {isHi
                      ? `अपना लाइव स्कोर प्रकाशित करने और लीडरबोर्ड पर रैंक #1 प्राप्त करने के लिए पहला ${activeExam.titleHi} (${activeExam.mode}) मॉक टेस्ट पूरा करें।`
                      : `Complete your first ${activeExam.title} (${activeExam.mode}) mock test to publish your live score and claim Rank #1 on the leaderboard.`}
                  </p>
                </div>
              ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-xs font-semibold text-[#7C2D12]">
                      <th className="py-3 px-4 sm:px-5">{isHi ? 'रैंक' : 'Rank'}</th>
                      <th className="py-3 px-4 sm:px-5">{isHi ? 'अभ्यर्थी' : 'Aspirant'}</th>
                      <th className="py-3 px-4 sm:px-5">{isHi ? 'शहर' : 'City'}</th>
                      <th className="py-3 px-4 sm:px-5">{isHi ? 'परीक्षा ट्रैक' : 'Exam Track'}</th>
                      <th className="py-3 px-4 sm:px-5 text-right">{isHi ? 'स्कोर' : 'Score'}</th>
                      <th className="py-3 px-4 sm:px-5 text-right">{isHi ? 'सटीकता' : 'Accuracy'}</th>
                      <th className="py-3 px-4 sm:px-5 text-right">{isHi ? 'परसेंटाइल' : 'Percentile'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FDE68A] text-sm">
                    {combinedLeaderboard.map((row) => (
                      <tr
                        key={`${row.rank}-${row.name}`}
                        className={row.isCurrentUser ? 'bg-[#FEF3C7]/60 font-semibold' : 'hover:bg-[#FFFBEB]/60'}
                      >
                        <td className="py-3 px-4 sm:px-5 font-mono-num font-bold text-[#C2410C]">
                          #{row.rank}
                        </td>
                        <td className="py-3 px-4 sm:px-5 text-[#29150B]">{row.name}</td>
                        <td className="py-3 px-4 sm:px-5 text-[#5C3A28]">{row.city}</td>
                        <td className="py-3 px-4 sm:px-5 text-[#7C2D12]">{row.targetExam}</td>
                        <td className="py-3 px-4 sm:px-5 text-right font-mono-num">{row.score}</td>
                        <td className="py-3 px-4 sm:px-5 text-right font-mono-num">{row.accuracy}%</td>
                        <td className="py-3 px-4 sm:px-5 text-right font-mono-num text-[#15803D]">
                          {row.percentile}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              )}
            </div>
          )}

          {activeTab === 'doubt-solver' && (
            <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden flex flex-col h-[560px] sm:h-[620px]">
              <div className="px-4 sm:px-6 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#C2410C] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#29150B]">
                      {siteSettings.siteName} {isHi ? 'AI डाउट सॉल्वर' : 'AI Doubt Solver'}
                    </h2>
                    <p className="text-xs text-[#7C2D12]/80">
                      {isHi
                        ? `${activeExam.titleHi} के लिए हिंदी व अंग्रेज़ी में त्वरित मार्गदर्शन`
                        : `Instant ${activeExam.title} mentoring in Hindi & English`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {hasProAccess ? (
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] whitespace-nowrap">
                      {isHi ? 'PRO असीमित' : 'PRO Unlimited'}
                    </span>
                  ) : (
                    <span
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border whitespace-nowrap font-mono-num ${
                        isDoubtLimitReached
                          ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                          : 'bg-white border-[#FED7AA] text-[#7C2D12]'
                      }`}
                    >
                      {isHi
                        ? `आज ${doubtsRemainingToday}/${FREE_DAILY_DOUBT_LIMIT} शेष`
                        : `${doubtsRemainingToday}/${FREE_DAILY_DOUBT_LIMIT} left today`}
                    </span>
                  )}

                  <div className="flex items-center gap-1 p-1 bg-white border border-[#FED7AA] rounded-lg">
                    {(['bilingual', 'en', 'hi'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDoubtLang(mode)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                          doubtLang === mode
                            ? 'bg-[#C2410C] text-white'
                            : 'text-[#7C2D12]'
                        }`}
                      >
                        {mode === 'bilingual'
                          ? isHi
                            ? 'द्विभाषी'
                            : 'EN + हिंदी'
                          : mode === 'en'
                            ? 'English'
                            : 'हिंदी'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 sm:px-6 py-2.5 bg-white border-b border-[#FDE68A] flex items-center gap-2 overflow-x-auto">
                <span className="text-xs font-semibold text-[#7C2D12] shrink-0">
                  {isHi ? 'ये पूछें:' : 'Try asking:'}
                </span>
                {(isHi ? DOUBT_STARTERS_HI : DOUBT_STARTERS_EN).map((starter, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isDoubtLimitReached || doubtLoading}
                    onClick={() => handleSendDoubt(starter)}
                    className="px-3 py-1 text-xs bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-[#7C2D12] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {starter}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FFFBEB]/40">
                {chatHistory.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[92%] sm:max-w-[85%] min-w-0 rounded-2xl px-4 py-3 text-sm leading-relaxed break-words whitespace-normal ${
                        msg.role === 'user'
                          ? 'bg-[#C2410C] text-white'
                          : msg.isError
                            ? 'bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C]'
                            : 'bg-white border border-[#FED7AA] text-[#29150B]'
                      }`}
                    >
                      <FormattedText content={msg.content} />
                    </div>
                  </div>
                ))}
                {doubtLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#FED7AA] rounded-2xl px-4 py-3 text-xs text-[#7C2D12]">
                      {isHi
                        ? `${activeExam.code} सिलेबस नोट्स से उत्तर तैयार हो रहा है...`
                        : `Thinking through ${activeExam.code} syllabus notes...`}
                    </div>
                  </div>
                )}
              </div>

              {isDoubtLimitReached ? (
                <div className="p-3 sm:p-4 bg-[#FFFBEB] border-t border-[#FDBA74] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Lock className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#29150B]">
                      <p className="font-bold">
                        {isHi
                          ? `आज की ${FREE_DAILY_DOUBT_LIMIT} मुफ़्त डाउट सीमा समाप्त हो गई है।`
                          : `You’ve used all ${FREE_DAILY_DOUBT_LIMIT} free doubts for today.`}
                      </p>
                      <p className="text-[#7C2D12]/80 mt-0.5">
                        {isHi
                          ? 'असीमित AI डाउट्स, सभी मॉक टेस्ट और PYQs के लिए PRO अनलॉक करें।'
                          : 'Upgrade to PRO for unlimited AI doubts, all full mock tests, and PYQ sets.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (primaryPaidPlan) {
                        onSelectPaidPlanForCheckout(primaryPaidPlan);
                      } else {
                        setActiveTab('pricing');
                      }
                    }}
                    className="min-h-[40px] px-4 py-2 bg-[#6D1A2B] hover:bg-[#521320] text-white text-xs font-bold rounded-xl shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isHi ? 'PRO अनलॉक करें' : 'Upgrade to PRO'}</span>
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendDoubt();
                  }}
                  className="p-3 sm:p-4 bg-white border-t border-[#FED7AA] flex items-center gap-2 sm:gap-3"
                >
                  <input
                    type="text"
                    value={doubtInput}
                    onChange={(e) => setDoubtInput(e.target.value)}
                    placeholder={
                      isHi
                        ? 'राजस्थान GK, विधि, राजव्यवस्था, गणित या शिक्षा मनोविज्ञान का कोई भी डाउट पूछें...'
                        : 'Ask any Rajasthan GK, Law, Polity, Maths, or Pedagogy doubt...'
                    }
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                  <button
                    type="submit"
                    disabled={doubtLoading || !doubtInput.trim()}
                    className="min-h-[42px] px-4 py-2.5 bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isHi ? 'पूछें' : 'Ask'}</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Error Notebook Tab */}
          {activeTab === 'error-notebook' && (
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#29150B]">
                    {isHi ? `${activeExam.code} त्रुटि नोटबुक` : `${activeExam.code} Error Notebook`}
                  </h2>
                  <p className="text-xs text-[#5C3A28]">
                    {isHi
                      ? `आपके पूर्ण ${activeExam.mode} टेस्ट के गलत उत्तर त्वरित दोहराव हेतु यहाँ स्वतः सहेजे जाते हैं।`
                      : `Incorrect answers from your completed ${activeExam.mode} tests are saved here automatically for quick revision.`}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#C2410C] font-mono-num whitespace-nowrap">
                  {missedQuestions.length} {isHi ? 'दर्ज' : 'Logged'} ·{' '}
                  {masteredQuestionIds.filter((id) => missedQuestions.some((q) => q.id === id)).length}{' '}
                  {isHi ? 'निपुण' : 'Mastered'}
                </span>
              </div>

              {missedQuestions.length === 0 ? (
                <div className="bg-white border border-dashed border-[#FED7AA] rounded-2xl p-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFFBEB] border border-[#FED7AA] text-[#C2410C] flex items-center justify-center mx-auto">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#29150B]">
                      {isHi
                        ? `आपकी ${activeExam.code} त्रुटि नोटबुक खाली है`
                        : `Your ${activeExam.code} Error Notebook is clean`}
                    </h3>
                    <p className="text-xs text-[#5C3A28] max-w-md mx-auto leading-relaxed">
                      {isHi
                        ? `जब भी आप किसी ${activeExam.mode} मॉक टेस्ट या PYQ में प्रश्न गलत करते हैं, वह द्विभाषी व्याख्या सहित यहाँ दिखाई देता है।`
                        : `Whenever you miss a question in a ${activeExam.mode} mock test or PYQ, it appears here with bilingual explanations so you never repeat the same mistake.`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={launchPrimaryMock}
                    className="min-h-[42px] px-4 py-2 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {isHi
                        ? `${activeExam.code} ${activeExam.mode} टेस्ट शुरू करें`
                        : `Start ${activeExam.code} ${activeExam.mode} Test`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {missedQuestions.map((q) => {
                    const isMastered = masteredQuestionIds.includes(q.id);
                    return (
                      <div
                        key={q.id}
                        className={`bg-white border rounded-2xl p-4 sm:p-5 space-y-3 ${
                          isMastered ? 'border-[#86EFAC] bg-[#F0FDF4]/40' : 'border-[#FED7AA]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#C2410C]">
                            {localizeCategory(q.subject, isHi)} · {localizeStatus(q.difficulty, isHi)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setMasteredQuestionIds((prev) =>
                                prev.includes(q.id)
                                  ? prev.filter((item) => item !== q.id)
                                  : [...prev, q.id]
                              )
                            }
                            className={`px-3 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer border ${
                              isMastered
                                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                                : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12]'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {isMastered
                                ? isHi
                                  ? 'निपुण'
                                  : 'Mastered'
                                : isHi
                                  ? 'निपुण चिह्नित करें'
                                  : 'Mark Mastered'}
                            </span>
                          </button>
                        </div>

                        <div className="space-y-1">
                          <FormattedText
                            content={isHi ? q.questionHi || q.questionEn : q.questionEn}
                            className="text-sm font-bold text-[#29150B]"
                          />
                          <FormattedText
                            content={isHi ? q.questionEn : q.questionHi}
                            className="text-xs text-[#7C2D12]"
                          />
                        </div>

                        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 space-y-1.5 text-xs">
                          <p className="font-bold text-[#15803D] break-words whitespace-normal">
                            {isHi ? 'सही उत्तर: ' : 'Correct Answer: '}
                            {String.fromCharCode(65 + q.correctIndex)}.{' '}
                            <FormattedText
                              content={
                                isHi
                                  ? q.optionsHi?.[q.correctIndex] || q.optionsEn[q.correctIndex]
                                  : q.optionsEn[q.correctIndex]
                              }
                              inline
                            />
                          </p>
                          <FormattedText
                            content={isHi ? q.explanationHi || q.explanationEn : q.explanationEn}
                            className="text-[#3F2417]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wallet' && (
            <StudentWalletTab
              user={user}
              pricingPlans={pricingPlans}
              orders={orders}
              walletTransactions={walletTransactions}
              creatorCommissions={creatorCommissions}
              siteSettings={siteSettings}
              onUpgradePlanClick={(plan) => onSelectPaidPlanForCheckout(plan)}
              onRefreshWalletData={onRefreshWalletData}
            />
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-5 sm:space-y-6">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#29150B]">
                    {isHi ? 'सब्सक्रिप्शन प्लान' : 'Subscription Plans'}
                  </h2>
                  <p className="text-sm text-[#5C3A28]">
                    {isHi ? 'आपका वर्तमान सक्रिय प्लान: ' : 'Your current active tier: '}
                    <strong className="text-[#C2410C]">{planLabel}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('wallet')}
                  className="text-xs font-semibold text-[#C2410C] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Wallet className="w-3.5 h-3.5" />
                  <span>
                    {isHi
                      ? `वॉलेट बैलेंस: ₹${user.walletBalance} · भुगतान इतिहास`
                      : `Wallet Balance: ₹${user.walletBalance} · Payment History`}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {pricingPlans.map((rawPlan) => {
                  const plan = localizePlan(rawPlan, isHi);
                  const isCurrent = user.plan === rawPlan.id;
                  return (
                    <div
                      key={rawPlan.id}
                      className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6 border ${
                        plan.featured
                          ? 'bg-[#7C2D12] text-white border-[#7C2D12]'
                          : 'bg-white text-[#29150B] border-[#FED7AA]'
                      }`}
                    >
                      <div className="space-y-4">
                        <div>
                          <p className={`text-xs font-semibold ${plan.featured ? 'text-[#FDE68A]' : 'text-[#C2410C]'}`}>
                            {plan.audience}
                          </p>
                          <h3 className="text-xl font-bold mt-1">{plan.name}</h3>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-bold font-mono-num">₹{plan.priceInr}</span>
                          <span className={`text-xs ${plan.featured ? 'text-[#FED7AA]' : 'text-[#7C2D12]/80'}`}>
                            / {plan.cadence}
                          </span>
                        </div>
                        <ul className="space-y-2 text-sm pt-2 border-t border-current/15">
                          {plan.highlights.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.featured ? 'text-[#FDE68A]' : 'text-[#C2410C]'}`} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        disabled={isCurrent}
                        onClick={() => {
                          if (rawPlan.priceInr > 0) {
                            onSelectPaidPlanForCheckout(rawPlan);
                          } else {
                            onUpgradePlan(rawPlan.id);
                          }
                        }}
                        className={`w-full min-h-[42px] py-2.5 px-4 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-white/20 text-current opacity-80 cursor-default'
                            : plan.featured
                              ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                              : 'bg-[#C2410C] hover:bg-[#9A3412] text-white'
                        }`}
                      >
                        {isCurrent
                          ? isHi
                            ? 'वर्तमान सक्रिय प्लान'
                            : 'Current Active Plan'
                          : plan.ctaLabel}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Sticky Bottom Navigation Bar */}
      <nav
        aria-label={isHi ? 'मोबाइल निचला नेविगेशन' : 'Mobile bottom navigation'}
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/95 backdrop-blur-md border-t border-[#FED7AA] px-1 grid grid-cols-5 items-center"
      >
        {(
          [
            { id: 'overview', label: t('shortHome'), icon: Home },
            { id: 'tests', label: t('shortTests'), icon: FileText },
            { id: 'current-affairs', label: t('shortAffairs'), icon: Newspaper },
            { id: 'leaderboard', label: t('shortRanks'), icon: Trophy },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors cursor-pointer ${
                active ? 'text-[#C2410C]' : 'text-[#7C2D12]/75 hover:text-[#7C2D12]'
              }`}
            >
              <tab.icon className="w-[18px] h-[18px] shrink-0" />
              <span className={`text-[10px] leading-none whitespace-nowrap ${active ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors cursor-pointer ${
            drawerOpen ? 'text-[#C2410C]' : 'text-[#7C2D12]/75 hover:text-[#7C2D12]'
          }`}
        >
          <Menu className="w-[18px] h-[18px] shrink-0" />
          <span className="text-[10px] font-medium leading-none whitespace-nowrap">
            {isHi ? 'मेनू' : 'Menu'}
          </span>
        </button>
      </nav>
    </div>
  );
};

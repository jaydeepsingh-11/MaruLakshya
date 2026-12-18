import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Check,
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
  LogOut,
  MessageSquare,
  Newspaper,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import {
  CurrentAffairsArticle,
  ExamBoardCategory,
  ExamCode,
  ExamItem,
  ExamStatusBadge,
  LanguageMode,
  LeaderboardEntry,
  MockTestItem,
  PricingPlan,
  TestAttemptRecord,
  UserProfile,
} from '../../types';
import { JharokhaLogoMark, SafeImage } from '../ui/JharokhaMotif';

export type StudentTabId =
  | 'overview'
  | 'exams'
  | 'tests'
  | 'current-affairs'
  | 'leaderboard'
  | 'doubt-solver'
  | 'pricing';

interface StudentPortalViewProps {
  user: UserProfile;
  activeExam: ExamItem;
  attempts: TestAttemptRecord[];
  exams: ExamItem[];
  mockTests: MockTestItem[];
  currentAffairs: CurrentAffairsArticle[];
  leaderboard: LeaderboardEntry[];
  pricingPlans: PricingPlan[];
  bookmarkedArticleIds: string[];
  onChangeActiveExam: (examId: string) => void;
  onToggleBookmark: (id: string) => void;
  onReadArticle: (article: CurrentAffairsArticle) => void;
  onViewSyllabus: (exam: ExamItem) => void;
  onLaunchTest: (test: MockTestItem, lang: LanguageMode, exam: ExamItem) => void;
  onUpgradePlan: (planId: PricingPlan['id']) => void;
  onSwitchView: (view: 'guest' | 'admin') => void;
  onLogout: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

const DOUBT_STARTERS = [
  'Explain RAS Mains GS Paper I-III & Prelims negative marking pattern',
  'Explain BNSS Section 173 (FIR) & BNS highlights for RPSC APO',
  'रीट / ग्रेड-II शिक्षा मनोविज्ञान के प्रमुख सिद्धांत समझाएं',
  'Compare CET 12th Level & CET Graduation Level syllabus pattern',
];

const getStatusBadgeClasses = (status: ExamStatusBadge) => {
  if (status === 'Upcoming') {
    return 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40';
  }
  if (status === 'Completed') {
    return 'bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30';
  }
  return 'bg-[#F5F5F4] text-[#57534E] border-[#D6D3D1]';
};

export const StudentPortalView: React.FC<StudentPortalViewProps> = ({
  user,
  activeExam,
  attempts,
  exams,
  mockTests,
  currentAffairs,
  leaderboard,
  pricingPlans,
  bookmarkedArticleIds,
  onChangeActiveExam,
  onToggleBookmark,
  onReadArticle,
  onViewSyllabus,
  onLaunchTest,
  onUpgradePlan,
  onSwitchView,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<StudentTabId>('overview');
  const [examBoardFilter, setExamBoardFilter] = useState<'All' | ExamBoardCategory>('All');
  const [examSearch, setExamSearch] = useState('');
  const [testTypeFilter, setTestTypeFilter] = useState<'all' | 'mock' | 'pyq'>('all');
  const [testLang, setTestLang] = useState<LanguageMode>('en');
  const [newsSearch, setNewsSearch] = useState('');
  const [newsCategory, setNewsCategory] = useState('All');

  // AI Doubt Solver state
  const [doubtLang, setDoubtLang] = useState<'bilingual' | 'en' | 'hi'>('bilingual');
  const [doubtInput, setDoubtInput] = useState('');
  const [doubtLoading, setDoubtLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Namaste ${user.name}! I am your MaruLakshya Subject Mentor. Switch your active exam anytime in the top header—ask any doubt from Rajasthan GK, History, Polity, Law (BNS/BNSS), Economy, Pedagogy, or Technical subjects in Hindi or English.`,
    },
  ]);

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
      return true;
    });
  }, [exams, examBoardFilter, examSearch]);

  // Always ensure the active exam has playable mock & PYQ sets
  const activeExamTests = useMemo(() => {
    const publishedForExam = mockTests.filter(
      (t) => t.status === 'Published' && t.examCode === activeExam.code
    );
    const list: MockTestItem[] = [...publishedForExam];

    if (!list.some((t) => t.type === 'mock')) {
      list.push({
        id: `auto-mock-${activeExam.id}`,
        title: `${activeExam.title} ${activeExam.mode} Practice Mock #01 [Sample UI]`,
        titleHi: `${activeExam.titleHi} ${activeExam.mode} अभ्यास सेट #01 [Sample UI]`,
        examCode: activeExam.code,
        type: 'mock',
        questionsCount: 5,
        durationMinutes: Math.min(20, activeExam.durationMinutes || 15),
        totalMarks: 10,
        isFree: true,
        attemptsCount: 0,
        difficulty: 'Moderate',
        status: 'Published',
        questionIds: ['q-1', 'q-2', 'q-4', 'q-5', 'q-7'],
        isSample: true,
      });
    }

    if (!list.some((t) => t.type === 'pyq')) {
      list.push({
        id: `auto-pyq-${activeExam.id}`,
        title: `${activeExam.title} Previous Year Practice Set [Sample UI]`,
        titleHi: `${activeExam.titleHi} विगत वर्ष अभ्यास प्रश्नपत्र [Sample UI]`,
        examCode: activeExam.code,
        type: 'pyq',
        questionsCount: 5,
        durationMinutes: Math.min(20, activeExam.durationMinutes || 15),
        totalMarks: 10,
        isFree: true,
        attemptsCount: 0,
        difficulty: 'Moderate',
        status: 'Published',
        questionIds: ['q-4', 'q-6', 'q-1', 'q-2', 'q-7'],
        isSample: true,
      });
    }

    return list.filter((t) => testTypeFilter === 'all' || t.type === testTypeFilter);
  }, [mockTests, activeExam, testTypeFilter]);

  const publishedNews = useMemo(() => {
    return currentAffairs.filter((a) => {
      if (a.status !== 'Published') return false;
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

  const newsCategories = ['All', ...Array.from(new Set(currentAffairs.map((a) => a.category)))];

  const combinedLeaderboard = useMemo(() => {
    const matchingSample = leaderboard.filter((row) => row.targetExam === activeExam.code);
    const sampleRows = matchingSample.length > 0 ? matchingSample : leaderboard.slice(0, 2);
    const userRow: LeaderboardEntry = {
      rank: activeRank ?? sampleRows.length + 1,
      name: `${user.name} (You)`,
      city: user.city,
      targetExam: activeExam.code,
      score: activeTestsAttempted > 0 ? Number((activeAverageScore / 10).toFixed(1)) : 0,
      accuracy: activeAverageScore,
      percentile: activeTestsAttempted > 0 ? Math.min(99, Math.round(activeAverageScore)) : 0,
      testsCompleted: activeTestsAttempted,
      isCurrentUser: true,
    };
    return [...sampleRows, userRow].sort((a, b) => a.rank - b.rank);
  }, [leaderboard, user, activeExam, activeRank, activeTestsAttempted, activeAverageScore]);

  const handleSendDoubt = async (preset?: string) => {
    const text = (preset ?? doubtInput).trim();
    if (!text || doubtLoading) return;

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
      const response = await fetch('/api/doubt-solver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: text,
          targetExam: activeExam.code,
          language: doubtLang,
          history: updatedHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: data.error || 'Unable to get an answer right now. Please try again.',
            isError: true,
          },
        ]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: data.reply as string,
          },
        ]);
      }
    } catch {
      setChatHistory((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: 'Network error while connecting to AI Doubt Solver. Please check your connection.',
          isError: true,
        },
      ]);
    } finally {
      setDoubtLoading(false);
    }
  };

  const navItems: { id: StudentTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'exams', label: 'RPSC & RSSB Exams', icon: GraduationCap },
    { id: 'tests', label: 'Mock Tests & PYQs', icon: FileText },
    { id: 'current-affairs', label: 'Current Affairs', icon: Newspaper },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'doubt-solver', label: 'AI Doubt Solver', icon: MessageSquare },
    { id: 'pricing', label: 'Pricing Plans', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#29150B] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-[#FED7AA] shrink-0 justify-between">
        <div>
          <div className="h-16 px-5 border-b border-[#FED7AA] flex items-center gap-2.5">
            <JharokhaLogoMark className="w-8 h-8" />
            <span className="text-lg font-bold text-[#7C2D12] font-display">MaruLakshya</span>
          </div>

          <div className="p-4 border-b border-[#FDE68A] bg-[#FFFBEB] space-y-1">
            <p className="text-xs font-semibold text-[#C2410C]">Aspirant Profile</p>
            <p className="text-sm font-bold text-[#29150B] truncate">{user.name}</p>
            <p className="text-xs text-[#7C2D12]/80">
              {user.city} · Active: <strong>{activeExam.code}</strong>
            </p>
            <p className="text-[11px] font-semibold text-[#C2410C]">
              {activeExam.mode === 'OMR' ? 'OMR Mode • 5 Options' : 'CBT Mode • Online'}
            </p>
          </div>

          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C2410C] text-white'
                      : 'text-[#7C2D12] hover:bg-[#FFFBEB]'
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-[#FED7AA] space-y-1.5">
          <button
            type="button"
            onClick={() => onSwitchView('guest')}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#C2410C]" />
            <span>Back to Guest Home</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchView('admin')}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#C2410C]" />
            <span>Switch to Admin Panel</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-[#FED7AA] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <div className="lg:hidden">
              <JharokhaLogoMark className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-[#29150B] truncate">
                Namaste, {user.name}
              </h1>
              <p className="text-xs text-[#7C2D12]/80 truncate">
                {user.city} · Plan: <span className="capitalize font-medium">{user.plan}</span>
              </p>
            </div>
          </div>

          {/* Single Active Exam Switcher Dropdown + Subtle Mode Badge */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2">
              <label htmlFor="header-active-exam" className="hidden sm:inline text-xs font-semibold text-[#7C2D12]">
                Active Exam:
              </label>
              <select
                id="header-active-exam"
                value={activeExam.id}
                onChange={(e) => onChangeActiveExam(e.target.value)}
                aria-label="Switch Active Target Exam"
                className="px-3 py-1.5 text-xs font-bold bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] text-[#7C2D12] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C2410C]/25 max-w-[215px] sm:max-w-[260px] cursor-pointer"
              >
                {exams.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title} ({ex.mode})
                  </option>
                ))}
              </select>
            </div>

            <span
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border whitespace-nowrap ${
                activeExam.mode === 'OMR'
                  ? 'bg-[#FFFBEB] border-[#D97706]/50 text-[#7C2D12]'
                  : 'bg-[#F0FDF4] border-[#16A34A]/35 text-[#15803D]'
              }`}
            >
              {activeExam.mode === 'OMR' ? 'OMR Mode • 5 Options' : 'CBT Mode • Online'}
            </span>

            <button
              type="button"
              onClick={() => onSwitchView('guest')}
              className="lg:hidden px-2.5 py-1.5 text-xs font-semibold border border-[#FED7AA] rounded-lg text-[#7C2D12]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onSwitchView('admin')}
              className="px-3 py-1.5 text-xs font-semibold bg-[#7C2D12] text-white rounded-lg hover:bg-[#5B1F0B] whitespace-nowrap cursor-pointer"
            >
              Admin View
            </button>
          </div>
        </header>

        <div className="lg:hidden bg-white border-b border-[#FED7AA] px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                activeTab === item.id
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-[#FFFBEB] text-[#7C2D12] border border-[#FED7AA]'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>{activeExam.code} Tests Attempted</span>
                    <FileText className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <p className="text-2xl font-bold text-[#29150B] font-mono-num">
                    {activeTestsAttempted}
                  </p>
                  <p className="text-xs text-[#7C2D12]/70">
                    {activeTestsAttempted === 0
                      ? `Ready for ${activeExam.mode} mock`
                      : `${activeExam.mode} & PYQ attempts`}
                  </p>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>{activeExam.code} Avg Score</span>
                    <Target className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <p className="text-2xl font-bold text-[#29150B] font-mono-num">
                    {activeTestsAttempted > 0 ? `${activeAverageScore}%` : '—'}
                  </p>
                  <p className="text-xs text-[#7C2D12]/70">
                    {activeTestsAttempted > 0 ? 'From completed attempts' : 'Attempt a test to score'}
                  </p>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>{activeExam.code} Rank</span>
                    <Trophy className="w-4 h-4 text-[#D97706]" />
                  </div>
                  <p className="text-2xl font-bold text-[#29150B] font-mono-num">
                    {activeRank !== null ? `#${activeRank}` : 'Unranked'}
                  </p>
                  <p className="text-xs text-[#7C2D12]/70">Updated on test submit</p>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>Active Exam Mode</span>
                    <Flame className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <p className="text-2xl font-bold text-[#29150B] font-mono-num">
                    {activeExam.mode}
                  </p>
                  <p className="text-xs text-[#7C2D12]/70">
                    {activeExam.mode === 'OMR' ? '5 Options (+10m OMR)' : 'Online CBT Engine'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-[#29150B]">
                        {activeExam.code} {activeExam.mode} Score Progression
                      </h2>
                      <p className="text-xs text-[#7C2D12]/75">
                        Live chart populated strictly from your submitted {activeExam.title} tests
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#C2410C] font-mono-num">
                      {activeAttempts.length} Recorded
                    </span>
                  </div>

                  {activeAttempts.length === 0 ? (
                    <div className="h-48 border border-dashed border-[#FED7AA] bg-[#FFFBEB] rounded-xl flex flex-col items-center justify-center p-6 text-center space-y-3">
                      <p className="text-sm font-semibold text-[#7C2D12]">
                        No completed {activeExam.code} scores recorded yet
                      </p>
                      <p className="text-xs text-[#5C3A28] max-w-sm">
                        Launch a {activeExam.mode === 'OMR' ? 'Digital OMR Practice (5-option)' : 'Standard Online CBT'} test to track your real accuracy here.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const firstTest = activeExamTests[0];
                          if (firstTest) onLaunchTest(firstTest, testLang, activeExam);
                          else setActiveTab('tests');
                        }}
                        className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-lg hover:bg-[#9A3412] cursor-pointer"
                      >
                        Start {activeExam.code} {activeExam.mode} Mock Test
                      </button>
                    </div>
                  ) : (
                    <div className="h-48 flex items-end justify-start gap-4 pt-4 border-t border-[#FDE68A]">
                      {activeAttempts.slice(-7).map((att, i) => (
                        <div key={i} className="flex-1 max-w-[56px] flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[11px] font-semibold text-[#7C2D12] font-mono-num">
                            {att.scorePercent}%
                          </span>
                          <div className="w-full bg-[#FFFBEB] border border-[#FED7AA] rounded-t-lg h-32 flex items-end overflow-hidden">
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

                <div className="lg:col-span-5 bg-white border border-[#FED7AA] rounded-2xl p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#C2410C]">
                        {activeExam.boardCategory} · {activeExam.mode} Mode
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${getStatusBadgeClasses(
                          activeExam.status
                        )}`}
                      >
                        {activeExam.statusDetail || activeExam.status}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#29150B]">
                      {activeExam.title}
                    </h2>

                    <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 space-y-2 text-xs">
                      <div>
                        <span className="text-[#7C2D12]/75 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#C2410C]" />
                          Exam Dates
                        </span>
                        <p className="font-bold text-[#29150B] mt-0.5">
                          {activeExam.datesSummary}
                        </p>
                      </div>
                      <div>
                        <span className="text-[#7C2D12]/75">Pattern: </span>
                        <span className="font-semibold text-[#3F2417]">
                          {activeExam.patternSummary}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => onViewSyllabus(activeExam)}
                        className="font-semibold text-[#C2410C] hover:underline cursor-pointer"
                      >
                        View Syllabus &amp; Pattern
                      </button>
                      <a
                        href={activeExam.officialWebsiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#7C2D12] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Official Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const firstTest = activeExamTests[0];
                        if (firstTest) onLaunchTest(firstTest, testLang, activeExam);
                        else setActiveTab('tests');
                      }}
                      className="flex-1 py-2.5 px-4 text-xs font-semibold bg-[#C2410C] text-white rounded-xl hover:bg-[#9A3412] transition-colors cursor-pointer"
                    >
                      Start {activeExam.mode} Mock
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('doubt-solver')}
                      className="py-2.5 px-3 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] rounded-xl hover:bg-[#FEF3C7] cursor-pointer"
                    >
                      Ask AI Mentor
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-[#29150B]">
                    Rajasthan Current Affairs Briefs
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('current-affairs')}
                    className="text-xs font-semibold text-[#C2410C] hover:underline cursor-pointer"
                  >
                    View All &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentAffairs.slice(0, 3).map((article) => (
                    <div
                      key={article.id}
                      className="border border-[#FED7AA] bg-[#FFFBEB] rounded-xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-medium text-[#C2410C]">
                          {article.category} · {article.isSample ? '[Sample UI]' : article.date}
                        </p>
                        <h3 className="text-sm font-bold text-[#29150B] line-clamp-2">
                          {article.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onReadArticle(article)}
                        className="text-xs font-semibold text-[#7C2D12] hover:text-[#C2410C] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Read More</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* RPSC & RSSB Exams Catalog Tab */}
          {activeTab === 'exams' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-1 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl self-start">
                  {([
                    { id: 'All', label: 'All Exams' },
                    { id: 'RPSC', label: 'RPSC' },
                    { id: 'RSSB / RSMSSB', label: 'RSSB / RSMSSB' },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setExamBoardFilter(tab.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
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
                    placeholder="Search RPSC / RSSB exams..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCatalogExams.map((exam) => {
                  const isCurrentActive = exam.id === activeExam.id;
                  return (
                    <div
                      key={exam.id}
                      className={`bg-white rounded-2xl p-5 flex flex-col justify-between gap-4 border ${
                        isCurrentActive ? 'border-2 border-[#C2410C]' : 'border-[#FED7AA]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#C2410C]">
                            {exam.boardCategory} · {exam.mode}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${getStatusBadgeClasses(
                              exam.status
                            )}`}
                          >
                            {exam.statusDetail || exam.status}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[#29150B]">{exam.title}</h3>
                        <p className="text-xs text-[#3F2417] leading-snug">{exam.datesSummary}</p>
                        <p className="text-xs text-[#7C2D12]/80 line-clamp-2">{exam.patternSummary}</p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-[#FDE68A]">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewSyllabus(exam)}
                            className="flex-1 py-2 px-3 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] rounded-lg hover:bg-[#FEF3C7] cursor-pointer"
                          >
                            Syllabus &amp; Pattern
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onChangeActiveExam(exam.id);
                              setActiveTab('tests');
                            }}
                            className={`py-2 px-3 text-xs font-semibold rounded-lg cursor-pointer ${
                              isCurrentActive
                                ? 'bg-[#7C2D12] text-white'
                                : 'bg-[#C2410C] text-white hover:bg-[#9A3412]'
                            }`}
                          >
                            {isCurrentActive ? 'Active Track' : 'Set Active'}
                          </button>
                        </div>
                        <a
                          href={exam.officialWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-1.5 px-3 text-xs font-semibold border border-[#FDE68A] bg-white hover:bg-[#FFFBEB] text-[#7C2D12] rounded-lg flex items-center justify-center gap-1.5"
                        >
                          <span>Official Website</span>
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
            <div className="space-y-5">
              {/* Active Exam Mode Context Strip */}
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#C2410C]">
                    Active Exam Context: {activeExam.title} ({activeExam.mode} Mode)
                  </p>
                  <p className="text-xs text-[#5C3A28]">
                    {activeExam.mode === 'OMR'
                      ? 'Auto-configured for Digital OMR Practice Mode: Split-screen paper + 5-option (A–E) bubble sheet with +10m OMR time.'
                      : 'Auto-configured for Standard Online CBT Mode: Full-width question viewer, 4 options, and Question Palette.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl">
                    {([
                      { id: 'all', label: 'All Sets' },
                      { id: 'mock', label: 'Practice Mock Tests' },
                      { id: 'pyq', label: 'PYQs' },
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeExamTests.map((test) => (
                  <div
                    key={test.id}
                    className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                        <span className="font-semibold text-[#C2410C]">
                          {activeExam.code} · {test.type === 'pyq' ? 'PYQ Set' : 'Mock Test'}
                        </span>
                        <span className="font-semibold text-[#7C2D12]">
                          {activeExam.mode === 'OMR' ? 'OMR • 5 Options' : 'CBT • Online'}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#29150B]">
                        {testLang === 'hi' ? test.titleHi : test.title}
                      </h3>

                      <div className="flex items-center gap-4 text-xs text-[#5C3A28] tabular-nums pt-1">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#C2410C]" />
                          {test.questionsCount} Qs
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                          {activeExam.mode === 'OMR'
                            ? `${test.durationMinutes}m (+10m OMR)`
                            : `${test.durationMinutes}m`}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-[#C2410C]" />
                          {test.totalMarks} Marks
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onLaunchTest(test, testLang, activeExam)}
                      className="w-full py-2.5 px-4 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        Start {activeExam.mode === 'OMR' ? 'OMR Mock Test' : 'Online CBT Test'} (
                        {testLang === 'hi' ? 'हिंदी' : 'EN'})
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'current-affairs' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#7C2D12]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={newsSearch}
                    onChange={(e) => setNewsSearch(e.target.value)}
                    placeholder="Search Rajasthan Current Affairs (EN / हिंदी)..."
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
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                            alt={article.title}
                            fallbackLabel={article.category}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 space-y-2">
                          <div className="text-xs text-[#7C2D12]/80 flex items-center gap-2">
                            <span className="font-semibold text-[#C2410C]">{article.category}</span>
                            <span>·</span>
                            <span>{article.isSample ? '[Sample UI]' : article.date}</span>
                          </div>
                          <h3 className="text-base font-bold text-[#29150B] line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-sm text-[#5C3A28] line-clamp-3">{article.summary}</p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-2 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => onReadArticle(article)}
                          className="text-sm font-semibold text-[#C2410C] hover:text-[#7C2D12] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Read More</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(article.id)}
                          className="text-xs font-semibold text-[#7C2D12] hover:text-[#C2410C] cursor-pointer"
                        >
                          {bookmarked ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-[#FED7AA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#29150B]">
                    {activeExam.code} Leaderboard ({activeExam.mode} Mode)
                  </h2>
                  <p className="text-xs text-[#7C2D12]/80">
                    Your live score updates upon completing {activeExam.title} tests; placeholder rows are marked [Sample UI].
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#C2410C] font-mono-num">
                  {activeRank !== null ? `Your Rank: #${activeRank}` : 'Unranked (0 tests completed)'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-xs font-semibold text-[#7C2D12]">
                      <th className="py-3 px-5">Rank</th>
                      <th className="py-3 px-5">Aspirant</th>
                      <th className="py-3 px-5">City</th>
                      <th className="py-3 px-5">Exam Track</th>
                      <th className="py-3 px-5 text-right">Score</th>
                      <th className="py-3 px-5 text-right">Accuracy</th>
                      <th className="py-3 px-5 text-right">Percentile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FDE68A] text-sm">
                    {combinedLeaderboard.map((row) => (
                      <tr
                        key={`${row.rank}-${row.name}`}
                        className={row.isCurrentUser ? 'bg-[#FEF3C7]/60 font-semibold' : 'hover:bg-[#FFFBEB]/60'}
                      >
                        <td className="py-3 px-5 font-mono-num font-bold text-[#C2410C]">
                          #{row.rank}
                        </td>
                        <td className="py-3 px-5 text-[#29150B]">{row.name}</td>
                        <td className="py-3 px-5 text-[#5C3A28]">{row.city}</td>
                        <td className="py-3 px-5 text-[#7C2D12]">{row.targetExam}</td>
                        <td className="py-3 px-5 text-right font-mono-num">{row.score}</td>
                        <td className="py-3 px-5 text-right font-mono-num">{row.accuracy}%</td>
                        <td className="py-3 px-5 text-right font-mono-num text-[#15803D]">
                          {row.percentile}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'doubt-solver' && (
            <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden flex flex-col h-[620px]">
              <div className="px-6 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#C2410C] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#29150B]">
                      MaruLakshya AI Doubt Solver
                    </h2>
                    <p className="text-xs text-[#7C2D12]/80">
                      Instant {activeExam.title} mentoring in Hindi &amp; English
                    </p>
                  </div>
                </div>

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
                      {mode === 'bilingual' ? 'EN + हिंदी' : mode === 'en' ? 'English' : 'हिंदी'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-6 py-2.5 bg-white border-b border-[#FDE68A] flex items-center gap-2 overflow-x-auto">
                <span className="text-xs font-semibold text-[#7C2D12] shrink-0">Try asking:</span>
                {DOUBT_STARTERS.map((starter, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendDoubt(starter)}
                    className="px-3 py-1 text-xs bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] rounded-lg text-[#7C2D12] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {starter}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FFFBEB]/40">
                {chatHistory.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#C2410C] text-white'
                          : msg.isError
                            ? 'bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C]'
                            : 'bg-white border border-[#FED7AA] text-[#29150B]'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {doubtLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#FED7AA] rounded-2xl px-4 py-3 text-xs text-[#7C2D12]">
                      Thinking through {activeExam.code} syllabus notes...
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendDoubt();
                }}
                className="p-4 bg-white border-t border-[#FED7AA] flex items-center gap-3"
              >
                <input
                  type="text"
                  value={doubtInput}
                  onChange={(e) => setDoubtInput(e.target.value)}
                  placeholder="Ask any Rajasthan GK, Law, Polity, Maths, or Pedagogy doubt..."
                  className="flex-1 px-4 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
                <button
                  type="submit"
                  disabled={doubtLoading || !doubtInput.trim()}
                  className="px-4 py-2.5 bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Ask</span>
                </button>
              </form>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#29150B]">
                    Subscription Plans
                  </h2>
                  <p className="text-sm text-[#5C3A28]">
                    Your current active tier:{' '}
                    <strong className="text-[#C2410C] capitalize">{user.plan}</strong>
                  </p>
                </div>
                <span className="text-xs text-[#7C2D12]/80">
                  Plan pricing is configured from the Admin Panel
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingPlans.map((plan) => {
                  const isCurrent = user.plan === plan.id;
                  return (
                    <div
                      key={plan.id}
                      className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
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
                        onClick={() => onUpgradePlan(plan.id)}
                        className={`w-full py-2.5 px-4 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-white/20 text-current opacity-80 cursor-default'
                            : plan.featured
                              ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                              : 'bg-[#C2410C] hover:bg-[#9A3412] text-white'
                        }`}
                      >
                        {isCurrent ? 'Current Active Plan' : plan.ctaLabel}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  BannerItem,
  CurrentAffairsArticle,
  ExamBoardCategory,
  ExamCode,
  ExamItem,
  MockTestItem,
  PricingPlan,
  SiteSettings,
} from '../../types';
import { HERO_IMAGE_PATH } from '../../data/mockData';
import {
  BrandLogoMark,
  JharokhaDivider,
  SafeImage,
  sanitizeBrandUrl,
} from '../ui/JharokhaMotif';
import { FormattedText } from '../ui/FormattedText';
import { FeaturedCetCard } from '../exams/FeaturedCetCard';
import {
  LanguageToggle,
  localizeBanner,
  localizeCategory,
  localizeCommonText,
  localizePlan,
  localizeSiteText,
  localizeStatus,
  useLanguage,
} from '../../contexts/LanguageContext';

interface GuestHomeViewProps {
  exams: ExamItem[];
  currentAffairs: CurrentAffairsArticle[];
  mockTests: MockTestItem[];
  pricingPlans: PricingPlan[];
  activeBanners: BannerItem[];
  siteSettings: SiteSettings;
  onOpenAuth: (mode: 'login' | 'register', targetExam?: ExamCode) => void;
  onReadArticle: (article: CurrentAffairsArticle) => void;
  onViewSyllabus: (exam: ExamItem) => void;
  onLaunchTest: (test: MockTestItem, exam?: ExamItem) => void;
  onOpenCetHub?: () => void;
  onJoinWatchlist?: (exam: ExamItem) => void;
  hasProAccess?: boolean;
}

type TabRoute = 'home' | 'exams' | 'mocks' | 'pyqs' | 'current-affairs' | 'pricing';

export const GuestHomeView: React.FC<GuestHomeViewProps> = ({
  exams,
  currentAffairs,
  mockTests,
  pricingPlans,
  activeBanners,
  siteSettings,
  onOpenAuth,
  onReadArticle,
  onViewSyllabus,
  onLaunchTest,
  onOpenCetHub,
  onJoinWatchlist,
  hasProAccess = false,
}) => {
  const { t, isHi } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabRoute>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [examBoardFilter, setExamBoardFilter] = useState<'All' | ExamBoardCategory>('All');
  const [examStageFilter, setExamStageFilter] = useState<'All' | 'live' | 'coming_soon' | 'in_progress'>('All');
  const [examSearch, setExamSearch] = useState('');
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | 'refund' | null>(null);

  const priorityExam = useMemo(
    () => exams.find((ex) => ex.isPriority || ex.id === 'cet-graduate-2026') || null,
    [exams]
  );

  const navigateToTab = (tab: TabRoute) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredExams = useMemo(() => {
    return exams.filter((exam) => {
      if (examBoardFilter !== 'All' && exam.boardCategory !== examBoardFilter) {
        return false;
      }
      if (examStageFilter !== 'All') {
        const stage = exam.availabilityStatus || (exam.isLive === false ? 'coming_soon' : 'live');
        if (stage !== examStageFilter) {
          return false;
        }
      }
      if (examSearch.trim()) {
        const q = examSearch.toLowerCase();
        return (
          exam.title.toLowerCase().includes(q) ||
          exam.titleHi.includes(examSearch) ||
          exam.code.toLowerCase().includes(q) ||
          exam.category.toLowerCase().includes(q) ||
          exam.syllabusSummary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [exams, examBoardFilter, examStageFilter, examSearch]);

  const liveExams = useMemo(
    () =>
      exams.filter((ex) =>
        ex.availabilityStatus ? ex.availabilityStatus === 'live' : ex.isLive !== false
      ),
    [exams]
  );

  const liveExamIds = useMemo(() => new Set(liveExams.map((ex) => ex.id)), [liveExams]);
  const liveExamCodes = useMemo(
    () => new Set(liveExams.map((ex) => ex.code.toLowerCase())),
    [liveExams]
  );

  const liveMockTests = useMemo(
    () =>
      mockTests.filter(
        (m) =>
          m.status === 'Published' &&
          ((m.examId && liveExamIds.has(m.examId)) ||
            liveExamCodes.has(m.examCode.toLowerCase()))
      ),
    [mockTests, liveExamIds, liveExamCodes]
  );

  const publishedNews = currentAffairs.filter((a) => a.status === 'published');
  const publishedMocks = liveMockTests.filter(
    (m) => m.type === 'mock' || m.type === 'sectional'
  );
  const publishedPyqs = liveMockTests.filter((m) => m.type === 'pyq');

  const rawHeroBanner = activeBanners.find((b) => b.placement === 'Hero Ribbon' && b.active);
  const heroBanner = rawHeroBanner ? localizeBanner(rawHeroBanner, isHi) : undefined;

  const handleStartExamTest = (code: ExamCode) => {
    const targetExam = exams.find((ex) => ex.code === code) || liveExams[0];
    if (!targetExam) return;
    const isTargetLive = targetExam.availabilityStatus
      ? targetExam.availabilityStatus === 'live'
      : targetExam.isLive !== false;
    if (!isTargetLive) {
      if (onJoinWatchlist) {
        onJoinWatchlist(targetExam);
      } else {
        onOpenAuth('register', targetExam.code);
      }
      return;
    }
    const existing =
      liveMockTests.find(
        (t) =>
          (t.examId === targetExam.id || t.examCode === targetExam.code) &&
          t.type === 'mock' &&
          t.isFree
      ) ||
      liveMockTests.find(
        (t) => t.examId === targetExam.id || t.examCode === targetExam.code
      );
    if (existing) {
      onLaunchTest(existing, targetExam);
      return;
    }
    navigateToTab('mocks');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E6D3] via-[#EFE0C9] to-[#E8D5B7] text-[#2C1810] relative overflow-x-hidden selection:bg-[#C2410C]/20 selection:text-[#7C2D12]">
      {/* Subtle Jaipur Jaali / Geometric Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[radial-gradient(#9E3A1E_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Sticky Royal Navbar */}
      <header className="sticky top-0 z-40 w-full max-w-full overflow-x-hidden bg-[#FAF3E8]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-xs">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => navigateToTab('home')}
            className="flex items-center gap-2 whitespace-nowrap min-w-0 shrink-0 cursor-pointer text-left"
          >
            <BrandLogoMark
              logoUrl={siteSettings.logoUrl}
              siteName={siteSettings.siteName}
              className="w-8 h-8 shrink-0"
            />
            <span className="text-base sm:text-xl font-bold tracking-tight text-[#6D1A2B] font-display whitespace-nowrap">
              {siteSettings.siteName}
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-xs sm:text-sm font-semibold text-[#5C3A28]">
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className={`hover:text-[#9E3A1E] transition-colors cursor-pointer ${activeTab === 'home' ? 'text-[#9E3A1E] underline underline-offset-4' : ''}`}
            >
              {t('navHome')}
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('exams')}
              className={`hover:text-[#9E3A1E] transition-colors cursor-pointer ${activeTab === 'exams' ? 'text-[#9E3A1E] underline underline-offset-4' : ''}`}
            >
              {t('navExams')} ({exams.length})
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('mocks')}
              className={`hover:text-[#9E3A1E] transition-colors cursor-pointer ${activeTab === 'mocks' ? 'text-[#9E3A1E] underline underline-offset-4' : ''}`}
            >
              {t('navMockTests')}
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('pyqs')}
              className={`hover:text-[#9E3A1E] transition-colors cursor-pointer ${activeTab === 'pyqs' ? 'text-[#9E3A1E] underline underline-offset-4' : ''}`}
            >
              {t('navPyqs')}
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('current-affairs')}
              className={`hover:text-[#9E3A1E] transition-colors cursor-pointer ${activeTab === 'current-affairs' ? 'text-[#9E3A1E] underline underline-offset-4' : ''}`}
            >
              {t('navCurrentAffairs')}
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('pricing')}
              className={`hover:text-[#9E3A1E] transition-colors cursor-pointer ${activeTab === 'pricing' ? 'text-[#9E3A1E] underline underline-offset-4' : ''}`}
            >
              {t('navPricing')}
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-flex px-3 py-1.5 text-xs font-bold text-[#6D1A2B] hover:text-[#9E3A1E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('navLogin')}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="hidden sm:inline-flex px-3.5 py-1.5 text-xs font-bold bg-[#9E3A1E] hover:bg-[#853018] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {t('navRegister')}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden shrink-0 w-10 h-10 p-2 rounded-lg border border-[#D4AF37]/40 text-[#6D1A2B] bg-[#FAF3E8] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden w-full border-t border-[#D4AF37]/30 bg-[#FAF3E8] px-4 py-4 space-y-2 shadow-lg">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#5C3A28]">
              <button
                type="button"
                onClick={() => navigateToTab('home')}
                className={`min-h-[44px] flex items-center py-2 px-3 rounded-lg text-left ${activeTab === 'home' ? 'bg-[#9E3A1E] text-white' : 'bg-white border border-[#D4AF37]/30'}`}
              >
                {t('navHome')}
              </button>
              <button
                type="button"
                onClick={() => navigateToTab('exams')}
                className={`min-h-[44px] flex items-center py-2 px-3 rounded-lg text-left ${activeTab === 'exams' ? 'bg-[#9E3A1E] text-white' : 'bg-white border border-[#D4AF37]/30'}`}
              >
                {t('navExams')}
              </button>
              <button
                type="button"
                onClick={() => navigateToTab('mocks')}
                className={`min-h-[44px] flex items-center py-2 px-3 rounded-lg text-left ${activeTab === 'mocks' ? 'bg-[#9E3A1E] text-white' : 'bg-white border border-[#D4AF37]/30'}`}
              >
                {t('navMockTests')}
              </button>
              <button
                type="button"
                onClick={() => navigateToTab('pyqs')}
                className={`min-h-[44px] flex items-center py-2 px-3 rounded-lg text-left ${activeTab === 'pyqs' ? 'bg-[#9E3A1E] text-white' : 'bg-white border border-[#D4AF37]/30'}`}
              >
                {t('navPyqs')}
              </button>
              <button
                type="button"
                onClick={() => navigateToTab('current-affairs')}
                className={`min-h-[44px] flex items-center py-2 px-3 rounded-lg text-left ${activeTab === 'current-affairs' ? 'bg-[#9E3A1E] text-white' : 'bg-white border border-[#D4AF37]/30'}`}
              >
                {t('navCurrentAffairs')}
              </button>
              <button
                type="button"
                onClick={() => navigateToTab('pricing')}
                className={`min-h-[44px] flex items-center py-2 px-3 rounded-lg text-left ${activeTab === 'pricing' ? 'bg-[#9E3A1E] text-white' : 'bg-white border border-[#D4AF37]/30'}`}
              >
                {t('navPricing')}
              </button>
              {onOpenCetHub && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCetHub();
                  }}
                  className="min-h-[44px] col-span-2 flex items-center justify-center py-2 px-3 rounded-lg bg-[#6D1A2B] text-white font-bold cursor-pointer"
                >
                  {isHi ? 'CET 2026 नोट्स एवं स्टडी हब' : 'CET 2026 Study Hub'}
                </button>
              )}
            </div>

            <div className="pt-3 border-t border-[#D4AF37]/30 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('login');
                }}
                className="min-h-[44px] px-3 py-2 text-xs font-bold text-[#6D1A2B] bg-white border border-[#D4AF37]/40 rounded-lg flex items-center justify-center cursor-pointer"
              >
                {t('navLogin')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('register');
                }}
                className="min-h-[44px] px-3 py-2 text-xs font-bold bg-[#9E3A1E] hover:bg-[#853018] text-white rounded-lg flex items-center justify-center cursor-pointer"
              >
                {t('navRegister')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================== */}
      {/* 1. HOME TAB VIEW (SHORT & CRISP — MAX 2-3 COMPACT SECTIONS) */}
      {/* ========================================================== */}      {activeTab === 'home' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">

          {/* Section 1: Main Hero Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#FAF3E8]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-10 shadow-lg">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#9E3A1E]/15 text-[#9E3A1E] text-xs font-extrabold tracking-wide">
                  {localizeSiteText(siteSettings.tagline, 'tagline', isHi)}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#2C1810] leading-[1.15] tracking-tight text-balance font-display">
                  {localizeSiteText(siteSettings.heroHeadline, 'heroHeadline', isHi)}
                </h1>
                <p className="text-base sm:text-lg text-[#5C3A28] max-w-2xl leading-relaxed">
                  {localizeSiteText(siteSettings.heroSubheadline, 'heroSubheadline', isHi)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleStartExamTest(priorityExam?.code || 'CET-Grad')}
                  className="px-6 py-3.5 text-sm font-bold bg-[#9E3A1E] hover:bg-[#853018] text-white rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-md"
                >
                  <Play className="w-4 h-4" />
                  <span>{t('heroCtaRegister')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateToTab('exams')}
                  className="px-6 py-3.5 text-sm font-bold bg-[#FAF3E8] border border-[#D4AF37]/50 hover:border-[#9E3A1E] text-[#6D1A2B] rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>{t('heroCtaExplore')} ({exams.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex flex-col">
              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-white shadow-md flex-1 min-h-[320px]">
                <SafeImage
                  src={HERO_IMAGE_PATH}
                  alt="Jaipur sandstone heritage courtyard study center"
                  fallbackLabel={`${siteSettings.siteName} Royal Rajasthan Campus`}
                  className="w-full h-full object-cover min-h-[320px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/30 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 bg-[#FAF3E8]/95 backdrop-blur-sm border border-[#D4AF37]/50 rounded-xl p-4 shadow-lg space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#9E3A1E]">
                        {isHi ? 'CBT प्रदर्शन कार्ड [आधिकारिक]' : 'CBT Performance Card [Verified]'}
                      </p>
                      <p className="text-sm font-extrabold text-[#2C1810]">
                        {isHi ? 'RAS प्रीलिम्स & मेन्स 2026-27' : 'RAS Prelims & Mains 2026-27'}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#6D1A2B] bg-[#EFE0C9] px-2 py-0.5 rounded-md">
                      EN / हिंदी
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#D4AF37]/30 text-center">
                    <div className="bg-white/80 p-1.5 rounded-lg border border-[#D4AF37]/20">
                      <p className="text-[10px] text-[#5C3A28]">{isHi ? 'RPSC' : 'RPSC'}</p>
                      <p className="text-xs font-bold text-[#2C1810] font-mono-num">
                        {exams.filter((e) => e.boardCategory === 'RPSC').length} Active
                      </p>
                    </div>
                    <div className="bg-white/80 p-1.5 rounded-lg border border-[#D4AF37]/20">
                      <p className="text-[10px] text-[#5C3A28]">{isHi ? 'RSSB' : 'RSSB'}</p>
                      <p className="text-xs font-bold text-[#9E3A1E] font-mono-num">
                        {exams.filter((e) => e.boardCategory === 'RSSB / RSMSSB').length} Active
                      </p>
                    </div>
                    <div className="bg-white/80 p-1.5 rounded-lg border border-[#D4AF37]/20">
                      <p className="text-[10px] text-[#5C3A28]">{isHi ? 'सिंक' : 'Sync'}</p>
                      <p className="text-xs font-bold text-[#15803D]">100%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Compact 4-Card Quick Summary Row (Jumping to Dedicated Tabs) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => navigateToTab('exams')}
              className="bg-[#FAF3E8]/90 hover:bg-[#FAF3E8] border border-[#D4AF37]/40 hover:border-[#9E3A1E] rounded-2xl p-5 text-left transition-all cursor-pointer shadow-sm group space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EFE0C9] border border-[#D4AF37]/40 flex items-center justify-center text-[#9E3A1E]">
                <Layers className="w-5 h-5" />
              </div>
              <p className="text-lg font-extrabold text-[#2C1810] font-mono-num group-hover:text-[#9E3A1E] transition-colors">
                {exams.length} {isHi ? 'परीक्षा ट्रैक' : 'Exam Tracks'} &rarr;
              </p>
              <p className="text-xs text-[#5C3A28]">{t('trustCatalogSub')}</p>
            </button>

            <button
              type="button"
              onClick={() => navigateToTab('mocks')}
              className="bg-[#FAF3E8]/90 hover:bg-[#FAF3E8] border border-[#D4AF37]/40 hover:border-[#9E3A1E] rounded-2xl p-5 text-left transition-all cursor-pointer shadow-sm group space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EFE0C9] border border-[#D4AF37]/40 flex items-center justify-center text-[#9E3A1E]">
                <FileText className="w-5 h-5" />
              </div>
              <p className="text-lg font-extrabold text-[#2C1810] font-mono-num group-hover:text-[#9E3A1E] transition-colors">
                {publishedMocks.length} {t('trustSetsLabel')} &rarr;
              </p>
              <p className="text-xs text-[#5C3A28]">{t('trustSetsSub')}</p>
            </button>

            <button
              type="button"
              onClick={() => navigateToTab('pricing')}
              className="bg-[#FAF3E8]/90 hover:bg-[#FAF3E8] border border-[#D4AF37]/40 hover:border-[#9E3A1E] rounded-2xl p-5 text-left transition-all cursor-pointer shadow-sm group space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EFE0C9] border border-[#D4AF37]/40 flex items-center justify-center text-[#9E3A1E]">
                <Globe className="w-5 h-5" />
              </div>
              <p className="text-lg font-extrabold text-[#2C1810] group-hover:text-[#9E3A1E] transition-colors">
                {t('trustBilingualTitle')} &rarr;
              </p>
              <p className="text-xs text-[#5C3A28]">{t('trustBilingualSub')}</p>
            </button>

            <button
              type="button"
              onClick={() => navigateToTab('exams')}
              className="bg-[#FAF3E8]/90 hover:bg-[#FAF3E8] border border-[#D4AF37]/40 hover:border-[#9E3A1E] rounded-2xl p-5 text-left transition-all cursor-pointer shadow-sm group space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EFE0C9] border border-[#D4AF37]/40 flex items-center justify-center text-[#9E3A1E]">
                <Calendar className="w-5 h-5" />
              </div>
              <p className="text-lg font-extrabold text-[#2C1810] group-hover:text-[#9E3A1E] transition-colors">
                {t('trustOfficialTitle')} &rarr;
              </p>
              <p className="text-xs text-[#5C3A28]">{t('trustOfficialSub')}</p>
            </button>
          </div>
        </main>
      )}

      {/* ========================================================== */}
      {/* 2. EXAMS TAB VIEW (#exams)                                  */}
      {/* ========================================================== */}
      {activeTab === 'exams' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-[#FAF3E8]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 shadow-md">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#9E3A1E] uppercase tracking-wider">{t('verifiedExamDirectory')}</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C1810]">
                {t('examDirectoryTitle')}
              </h2>
              <p className="text-sm text-[#5C3A28] max-w-2xl">
                {t('examDirectorySub')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="flex items-center gap-1 p-1 bg-white border border-[#D4AF37]/40 rounded-xl overflow-x-auto">
                {([
                  { id: 'All', label: t('filterAllExams') },
                  { id: 'RPSC', label: 'RPSC' },
                  { id: 'RSSB / RSMSSB', label: 'RSSB / RSMSSB' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExamBoardFilter(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      examBoardFilter === tab.id
                        ? 'bg-[#9E3A1E] text-white'
                        : 'text-[#6D1A2B] hover:bg-[#FAF3E8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#5C3A28]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={examSearch}
                  onChange={(e) => setExamSearch(e.target.value)}
                  placeholder={t('searchExamPlaceholder')}
                  className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-white border border-[#D4AF37]/40 rounded-xl focus:outline-none focus:border-[#9E3A1E]"
                />
              </div>
            </div>
          </div>

          {priorityExam && !examSearch.trim() && examBoardFilter === 'All' && (
            <div className="space-y-4">
              <FeaturedCetCard
                exam={priorityExam}
                onReadMore={onViewSyllabus}
                onStartFreeTest={handleStartExamTest}
              />
            </div>
          )}

          {filteredExams.length === 0 ? (
            <div className="bg-[#FAF3E8] border border-[#D4AF37]/40 rounded-2xl p-12 text-center space-y-2">
              <p className="text-base font-bold text-[#2C1810]">{t('noMatchingExams')}</p>
              <p className="text-xs text-[#5C3A28]">{t('noMatchingExamsSub')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExams.map((exam) => {
                const examAvail = exam.availabilityStatus || (exam.isLive === false ? 'coming_soon' : 'live');
                const isLive = examAvail === 'live';

                return (
                  <div
                    key={exam.id}
                    className="bg-[#FAF3E8]/95 backdrop-blur-sm border border-[#D4AF37]/40 hover:border-[#9E3A1E] rounded-2xl p-6 shadow-md transition-all flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs text-[#5C3A28] min-w-0 truncate font-medium">
                          <span className="font-bold text-[#9E3A1E]">{exam.boardCategory}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold">{exam.mode}</span>
                        </div>
                        <div>
                          {isLive ? (
                            <span className="px-2 py-0.5 rounded-md border text-[11px] font-extrabold bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                              <span>{isHi ? 'लाइव' : 'LIVE'}</span>
                            </span>
                          ) : examAvail === 'in_progress' ? (
                            <span className="px-2 py-0.5 rounded-md border text-[11px] font-extrabold bg-[#FFEDD5] text-[#C2410C] border-[#FDBA74] inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] animate-pulse" />
                              <span>{isHi ? 'जल्द लॉन्च होगा' : 'Launching Soon'}</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md border text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/50">
                              <span>{isHi ? 'शीघ्र आ रहा है' : 'Coming Soon'}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-extrabold text-[#2C1810] leading-snug">
                          {isHi ? exam.titleHi : exam.title}
                        </h3>
                        <p className="text-xs text-[#5C3A28] mt-0.5 font-medium">
                          {isHi ? exam.title : exam.titleHi}
                        </p>
                      </div>

                      <div className="space-y-2 pt-3 border-t border-[#D4AF37]/30 text-xs">
                        <div>
                          <span className="text-[#5C3A28]/80 font-medium block">{t('examDates')}</span>
                          <span className="font-semibold text-[#2C1810] block mt-0.5">
                            {localizeCommonText(exam.datesSummary, isHi)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#5C3A28]/80 font-medium block">{t('patternMarks')}</span>
                          <span className="text-[#2C1810] block mt-0.5 line-clamp-2">
                            {localizeCommonText(exam.patternSummary, isHi)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewSyllabus(exam)}
                          className="flex-1 py-2.5 px-3 text-xs font-bold border border-[#D4AF37]/40 bg-white hover:bg-[#EFE0C9] text-[#6D1A2B] rounded-xl transition-colors cursor-pointer"
                        >
                          {t('viewSyllabusBtn')}
                        </button>
                        {isLive ? (
                          <button
                            type="button"
                            onClick={() => handleStartExamTest(exam.code)}
                            className="py-2.5 px-4 text-xs font-bold bg-[#9E3A1E] hover:bg-[#853018] text-white rounded-xl transition-colors cursor-pointer shadow-xs"
                          >
                            {t('freeTestBtn')}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => (onJoinWatchlist ? onJoinWatchlist(exam) : onOpenAuth('register', exam.code))}
                            className={`py-2.5 px-3.5 text-xs font-bold text-white rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs ${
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
                        className="w-full py-2 px-3 text-xs font-semibold border border-[#D4AF37]/30 bg-white hover:bg-[#FAF3E8] text-[#5C3A28] rounded-xl transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span>
                          {t('officialWebsite')} ({exam.boardCategory === 'RPSC' ? 'rpsc.rajasthan.gov.in' : 'rssb.rajasthan.gov.in'})
                        </span>
                        <ExternalLink className="w-3 h-3 text-[#9E3A1E]" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* ========================================================== */}
      {/* 3. MOCK TESTS TAB VIEW (#mocks)                             */}
      {/* ========================================================== */}
      {activeTab === 'mocks' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <div className="bg-[#FAF3E8]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 shadow-md space-y-3">
            <p className="text-xs font-bold text-[#9E3A1E] uppercase tracking-wider">
              {isHi ? 'इंटरएक्टिव CBT / OMR सिम्युलेटर' : 'Interactive CBT / OMR Simulator'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C1810]">
              {isHi ? 'निःशुल्क अभ्यास मॉक टेस्ट' : 'Free Practice Mock Tests'}
            </h2>
            <p className="text-sm text-[#5C3A28] max-w-3xl leading-relaxed">
              {isHi
                ? 'टाइमर आधारित परीक्षा इंटरफ़ेस, हिंदी/अंग्रेज़ी टॉगल और विस्तृत समाधान का अनुभव करें। स्कोर व रैंक सहेजने हेतु निःशुल्क पंजीकरण करें।'
                : 'Experience the timed exam interface, Hindi/English toggle, and solution review. Register free to save test attempts and percentile rank.'}
            </p>
          </div>

          {publishedMocks.length === 0 ? (
            <div className="bg-[#FAF3E8]/95 border border-[#D4AF37]/40 rounded-2xl p-8 text-center space-y-3 shadow-sm">
              <p className="text-base font-extrabold text-[#2C1810]">
                {isHi
                  ? 'अभी किसी लाइव परीक्षा के लिए मॉक टेस्ट प्रकाशित नहीं है।'
                  : 'No published mock tests are available for live exams right now.'}
              </p>
              <p className="text-xs text-[#5C3A28] max-w-lg mx-auto">
                {isHi
                  ? 'केवल LIVE परीक्षाओं के मॉक टेस्ट यहाँ दिखाई देते हैं। आगामी परीक्षाओं के लिए प्री-रजिस्टर करें।'
                  : 'Only mock tests belonging to LIVE exams are shown here. Pre-register for upcoming exams to get notified.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedMocks.map((test) => {
                const isFreeTest = test.id === 'cet-g-mock-free-1' && test.isFree !== false;
                const isLocked = !isFreeTest && !hasProAccess;
                return (
                  <div
                    key={test.id}
                    className={`bg-[#FAF3E8]/95 backdrop-blur-sm border rounded-2xl p-6 shadow-md flex flex-col justify-between gap-6 transition-all ${
                      isLocked
                        ? 'border-[#D4AF37]/70 hover:border-[#B45309]'
                        : 'border-[#D4AF37]/40 hover:border-[#9E3A1E]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#5C3A28] font-semibold gap-2">
                        <span className="text-[#9E3A1E] font-extrabold">
                          {test.examCode} ·{' '}
                          {test.type === 'sectional'
                            ? isHi
                              ? 'विषयवार टेस्ट'
                              : 'Sectional Test'
                            : isHi
                              ? 'द्विभाषी मॉक'
                              : 'Bilingual Mock'}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md inline-flex items-center gap-1 ${
                            isFreeTest
                              ? 'bg-[#DCFCE7] text-[#166534]'
                              : 'bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          {!isFreeTest && <Lock className="w-3 h-3" />}
                          {isFreeTest ? (isHi ? 'निःशुल्क' : 'FREE') : isHi ? 'प्रीमियम' : 'PRO'} ·{' '}
                          {localizeStatus(test.difficulty, isHi)}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#2C1810]">
                        {isHi ? test.titleHi : test.title}
                      </h3>
                      <div className="flex items-center gap-4 pt-2 text-xs text-[#5C3A28] tabular-nums font-semibold">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#9E3A1E]" />
                          {test.questionsCount} {isHi ? 'प्रश्न' : 'Qs'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#9E3A1E]" />
                          {test.durationMinutes} {isHi ? 'मिनट' : 'Mins'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-[#9E3A1E]" />
                          {test.totalMarks} {isHi ? 'अंक' : 'Marks'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 pt-2 border-t border-[#D4AF37]/30">
                      <button
                        type="button"
                        onClick={() =>
                          onLaunchTest(
                            test,
                            liveExams.find(
                              (ex) => ex.id === test.examId || ex.code === test.examCode
                            )
                          )
                        }
                        className={`flex-1 py-3 px-4 text-xs font-bold text-white rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                          isLocked
                            ? 'bg-[#B45309] hover:bg-[#92400E]'
                            : 'bg-[#9E3A1E] hover:bg-[#853018]'
                        }`}
                      >
                        {isLocked ? <Lock className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        <span>
                          {isLocked
                            ? isHi
                              ? 'अनलॉक करें (PRO)'
                              : 'Unlock PRO'
                            : isFreeTest
                              ? isHi
                                ? 'निःशुल्क हल करें'
                                : 'Attempt Free'
                              : isHi
                                ? 'टेस्ट खोलें'
                                : 'Open Test'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenAuth('register', test.examCode)}
                        className="py-3 px-3 text-xs font-bold border border-[#D4AF37]/40 bg-white hover:bg-[#EFE0C9] text-[#6D1A2B] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {isHi ? 'स्कोर सहेजें' : 'Save Score'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* ========================================================== */}
      {/* 4. PYQS TAB VIEW (#pyqs)                                     */}
      {/* ========================================================== */}
      {activeTab === 'pyqs' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <div className="bg-[#FAF3E8]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 shadow-md space-y-3">
            <p className="text-xs font-bold text-[#9E3A1E] uppercase tracking-wider">
              {isHi ? 'विगत वर्ष के प्रश्नपत्र (PYQs)' : 'Previous Year Papers Archive'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C1810]">
              {isHi ? 'RPSC & RSSB विगत वर्षों के प्रश्न बैंक' : 'RPSC & RSSB Official Question Archives'}
            </h2>
            <p className="text-sm text-[#5C3A28] max-w-3xl leading-relaxed">
              {isHi
                ? 'परीक्षा पैटर्न को समझने और ट्रेंड्स का विश्लेषण करने के लिए पिछले वर्षों के असली प्रश्नपत्र हल करें।'
                : 'Solve authentic previous year question sets to master exam weightage, question patterns, and board difficulty.'}
            </p>
          </div>

          {publishedPyqs.length === 0 ? (
            <div className="bg-[#FAF3E8]/95 border border-[#D4AF37]/40 rounded-2xl p-8 text-center space-y-3 shadow-sm">
              <p className="text-base font-extrabold text-[#2C1810]">
                {isHi
                  ? 'लाइव परीक्षाओं के लिए अलग PYQ टेस्ट सेट जल्द जोड़े जाएंगे।'
                  : 'Standalone PYQ test sets for live exams will be added soon.'}
              </p>
              <p className="text-xs text-[#5C3A28] max-w-lg mx-auto">
                {isHi
                  ? 'अन्य परीक्षाओं के PYQ अभी छिपाए गए हैं ताकि केवल LIVE परीक्षा के ही टेस्ट दिखें। CET 2026 अध्यायवार PYQ पढ़ने के लिए स्टडी हब खोलें।'
                  : 'PYQs for non-live exams are hidden so only LIVE exam tests appear. Open the CET 2026 Study Hub for chapter-wise PYQ practice.'}
              </p>
              {onOpenCetHub && (
                <button
                  type="button"
                  onClick={onOpenCetHub}
                  className="mt-2 inline-flex items-center gap-2 py-2.5 px-5 bg-[#9E3A1E] hover:bg-[#853018] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isHi ? 'CET 2026 स्टडी हब खोलें' : 'Open CET 2026 Study Hub'}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedPyqs.map((test) => {
                const isLocked = !hasProAccess && !test.isFree;
                return (
                  <div
                    key={test.id}
                    className="bg-[#FAF3E8]/95 backdrop-blur-sm border border-[#D4AF37]/40 hover:border-[#9E3A1E] rounded-2xl p-6 shadow-md flex flex-col justify-between gap-6 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#5C3A28] font-semibold gap-2">
                        <span className="text-[#9E3A1E] font-extrabold">{test.examCode} · PYQ Set</span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-bold ${
                              test.isFree
                                ? 'bg-[#DCFCE7] text-[#15803D]'
                                : 'bg-[#6D1A2B]/10 text-[#6D1A2B]'
                            }`}
                          >
                            {isLocked && <Lock className="w-3 h-3" />}
                            <span>{test.isFree ? (isHi ? 'मुफ़्त' : 'FREE') : 'PRO'}</span>
                          </span>
                          <span className="bg-[#EFE0C9] px-2 py-0.5 rounded-md text-[#2C1810]">
                            {localizeStatus(test.difficulty, isHi)}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#2C1810]">
                        {isHi ? test.titleHi : test.title}
                      </h3>
                      <div className="text-xs text-[#5C3A28] leading-relaxed">
                        <FormattedText inline content={test.description} />
                      </div>
                      <div className="flex items-center gap-4 pt-2 text-xs text-[#5C3A28] tabular-nums font-semibold">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#9E3A1E]" />
                          {test.questionsCount} {isHi ? 'प्रश्न' : 'Qs'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#9E3A1E]" />
                          {test.durationMinutes} {isHi ? 'मिनट' : 'Mins'}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#D4AF37]/30">
                      <button
                        type="button"
                        onClick={() =>
                          onLaunchTest(
                            test,
                            liveExams.find(
                              (ex) => ex.id === test.examId || ex.code === test.examCode
                            )
                          )
                        }
                        className={`w-full py-3 px-4 text-xs font-bold text-white rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                          isLocked
                            ? 'bg-[#6D1A2B] hover:bg-[#521320]'
                            : 'bg-[#9E3A1E] hover:bg-[#853018]'
                        }`}
                      >
                        {isLocked ? (
                          <>
                            <Lock className="w-4 h-4" />
                            <span>{isHi ? 'PRO अनलॉक करें' : 'Unlock PRO'}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            <span>{isHi ? 'PYQ सेट हल करें' : 'Attempt PYQ Set'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* ========================================================== */}
      {/* 5. CURRENT AFFAIRS TAB VIEW (#current-affairs)               */}
      {/* ========================================================== */}
      {activeTab === 'current-affairs' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <div className="bg-[#FAF3E8]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 shadow-md space-y-3">
            <p className="text-xs font-bold text-[#9E3A1E] uppercase tracking-wider">{t('caEyebrow')}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C1810]">
              {t('caTitle')}
            </h2>
            <p className="text-sm text-[#5C3A28] max-w-3xl leading-relaxed">
              {t('caSub')}
            </p>
          </div>

          {publishedNews.length === 0 ? (
            <div className="bg-[#FAF3E8]/95 border border-[#D4AF37]/40 rounded-2xl p-8 sm:p-10 text-center space-y-3 shadow-sm">
              <p className="text-base font-extrabold text-[#2C1810]">
                {isHi
                  ? 'अभी कोई राजस्थान समसामयिकी प्रकाशित नहीं हुई है।'
                  : 'No Rajasthan Current Affairs articles published yet.'}
              </p>
              <p className="text-xs text-[#5C3A28] max-w-lg mx-auto leading-relaxed">
                {isHi
                  ? 'हमारी टीम सत्यापित RPSC/RSSB समसामयिकी संक्षेप तैयार कर रही है। एडमिन पैनल से लाइव लेख प्रकाशित होते ही वे यहाँ दिखाई देंगे।'
                  : 'Verified RPSC/RSSB current affairs briefs will appear here as soon as they are published from the Admin Panel.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedNews.map((article) => (
                <article
                  key={article.id}
                  className="bg-[#FAF3E8]/95 backdrop-blur-sm border border-[#D4AF37]/40 rounded-2xl overflow-hidden flex flex-col justify-between shadow-md"
                >
                  <div>
                    <div className="h-48 w-full overflow-hidden border-b border-[#D4AF37]/30">
                      <SafeImage
                        src={article.imageUrl}
                        alt={isHi ? article.titleHi : article.title}
                        fallbackLabel={localizeCategory(article.category, isHi)}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#5C3A28] font-semibold">
                        <span className="text-[#9E3A1E] font-bold">
                          {localizeCategory(article.category, isHi)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{localizeCommonText(article.date, isHi)}</span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#2C1810] leading-snug line-clamp-2">
                        {isHi ? article.titleHi : article.title}
                      </h3>
                      <div className="text-sm text-[#5C3A28] line-clamp-3 leading-relaxed">
                        <FormattedText
                          inline
                          content={isHi ? article.summaryHi : article.summary}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => onReadArticle(article)}
                      className="text-sm font-bold text-[#9E3A1E] hover:text-[#6D1A2B] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{t('readMore')}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      )}

      {/* ========================================================== */}
      {/* 6. PRICING / PLANS TAB VIEW (#pricing)                       */}
      {/* ========================================================== */}
      {activeTab === 'pricing' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-bold text-[#9E3A1E] uppercase tracking-wider">{t('pricingEyebrow')}</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1810]">
              {t('pricingTitle')}
            </h2>
            <p className="text-sm text-[#5C3A28] leading-relaxed">{t('pricingSub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((rawPlan) => {
              const plan = localizePlan(rawPlan, isHi);
              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-8 flex flex-col justify-between gap-8 border shadow-xl transition-all ${
                    plan.featured
                      ? 'bg-[#6D1A2B] text-white border-[#D4AF37] ring-2 ring-[#D4AF37]/50 scale-105'
                      : 'bg-[#FAF3E8] text-[#2C1810] border-[#D4AF37]/40'
                  }`}
                >
                  <div className="space-y-6">
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${plan.featured ? 'text-[#FDE68A]' : 'text-[#9E3A1E]'}`}>
                        {plan.audience}
                      </p>
                      <h3 className="text-2xl font-extrabold mt-1 font-display">{plan.name}</h3>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold font-mono-num">
                        ₹{plan.priceInr}
                      </span>
                      <span className={`text-xs font-semibold ${plan.featured ? 'text-[#FDE68A]/80' : 'text-[#5C3A28]'}`}>
                        / {plan.cadence}
                      </span>
                    </div>

                    <FormattedText
                      content={plan.description}
                      className={`text-sm ${plan.featured ? 'text-[#FAF3E8]/90' : 'text-[#5C3A28]'}`}
                    />

                    <ul className="space-y-3 pt-4 border-t border-current/15">
                      {plan.highlights.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm font-medium">
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.featured ? 'text-[#FDE68A]' : 'text-[#9E3A1E]'}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className={`w-full py-3.5 px-6 text-sm font-bold rounded-xl transition-colors cursor-pointer shadow-md ${
                      plan.featured
                        ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                        : 'bg-[#9E3A1E] hover:bg-[#853018] text-white'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* Royal Jharokha Divider before footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <JharokhaDivider />
      </div>

      {/* Footer */}
      <footer className="bg-[#451A03] text-[#FFFBEB] py-12 border-t-2 border-[#D4AF37]/50 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogoMark
                logoUrl={siteSettings.logoUrl}
                siteName={siteSettings.siteName}
                className="w-8 h-8"
              />
              <span className="text-lg font-bold font-display">{siteSettings.siteName}</span>
            </div>
            <p className="text-xs text-[#FED7AA]/85 leading-relaxed">
              {localizeSiteText(siteSettings.footerAbout, 'footerAbout', isHi)}
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#FDE68A]">
              {isHi ? 'आधिकारिक पोर्टल' : 'Official Portals'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#FED7AA]/90 font-medium">
              <li>
                <a href="https://rpsc.rajasthan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white inline-flex items-center gap-1">
                  <span>{isHi ? 'RPSC पोर्टल' : 'RPSC Portal'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://rssb.rajasthan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white inline-flex items-center gap-1">
                  <span>{isHi ? 'RSSB / RSMSSB पोर्टल' : 'RSSB / RSMSSB Portal'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <button type="button" onClick={() => navigateToTab('exams')} className="hover:text-white cursor-pointer text-left">
                  {isHi ? 'परीक्षा निर्देशिका' : 'Exam Directory'}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#FDE68A]">
              {isHi ? 'पोर्टल एक्सेस' : 'Portal Access'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#FED7AA]/90 font-medium">
              <li>
                <button type="button" onClick={() => onOpenAuth('login')} className="hover:text-white cursor-pointer">
                  {isHi ? 'खाते में लॉगिन करें' : 'Login to Account'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenAuth('register')} className="hover:text-white cursor-pointer">
                  {isHi ? 'निःशुल्क छात्र पंजीकरण' : 'Free Student Registration'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToTab('mocks')} className="hover:text-white cursor-pointer">
                  {isHi ? 'मॉक टेस्ट व PYQs' : 'Mock Tests & PYQs'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateToTab('pricing')} className="hover:text-white cursor-pointer">
                  {isHi ? 'प्लान व शुल्क' : 'Plans & Pricing'}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[#FDE68A]">
              {isHi ? 'संपर्क एवं सहायता' : 'Contact & Support'}
            </h4>
            {siteSettings.officeAddress && (
              <p className="text-xs text-[#FED7AA]/90 leading-relaxed flex items-start gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                <span>{localizeSiteText(siteSettings.officeAddress, 'officeAddress', isHi)}</span>
              </p>
            )}
            {siteSettings.supportEmail && (
              <p className="text-xs text-[#FED7AA]/90">
                <a
                  href={`mailto:${siteSettings.supportEmail}`}
                  className="hover:text-white inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  <span>{siteSettings.supportEmail}</span>
                </a>
              </p>
            )}
            {siteSettings.supportPhone && (
              <p className="text-xs text-[#FED7AA]/90">
                <a
                  href={`tel:${siteSettings.supportPhone.replace(/[^\d+]/g, '')}`}
                  className="hover:text-white inline-flex items-center gap-1.5 font-mono-num"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  <span>{siteSettings.supportPhone}</span>
                </a>
              </p>
            )}
            {siteSettings.whatsappNumber && (
              <p className="text-xs text-[#FED7AA]/90">
                <a
                  href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1.5 font-mono-num"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  <span>WhatsApp: {siteSettings.whatsappNumber}</span>
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-[#7C2D12] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FED7AA]/80">
          <span>{localizeSiteText(siteSettings.copyrightText, 'copyright', isHi)}</span>

          <div className="flex flex-wrap items-center gap-4">
            {(
              [
                {
                  key: 'privacy' as const,
                  label: isHi ? 'गोपनीयता नीति' : 'Privacy Policy',
                  url: siteSettings.privacyPolicyUrl,
                },
                {
                  key: 'terms' as const,
                  label: isHi ? 'नियम एवं शर्तें' : 'Terms & Conditions',
                  url: siteSettings.termsUrl,
                },
                {
                  key: 'refund' as const,
                  label: isHi ? 'रिफंड नीति' : 'Refund Policy',
                  url: siteSettings.refundPolicyUrl,
                },
              ]
            ).map((item) => {
              const safeHref = sanitizeBrandUrl(item.url, false);
              if (safeHref && !safeHref.startsWith('#')) {
                return (
                  <a
                    key={item.key}
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline underline-offset-2"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveLegalModal(item.key)}
                  className="hover:text-white hover:underline underline-offset-2 cursor-pointer"
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      {activeLegalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveLegalModal(null)}
        >
          <div
            className="bg-[#FAF3E8] border border-[#D4AF37]/50 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#D4AF37]/30">
              <h3 className="text-base font-extrabold text-[#6D1A2B]">
                {siteSettings.siteName} —{' '}
                {activeLegalModal === 'privacy'
                  ? isHi
                    ? 'गोपनीयता नीति'
                    : 'Privacy Policy'
                  : activeLegalModal === 'terms'
                    ? isHi
                      ? 'नियम एवं शर्तें'
                      : 'Terms & Conditions'
                    : isHi
                      ? 'रिफंड नीति'
                      : 'Refund Policy'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="p-1.5 rounded-lg border border-[#D4AF37]/40 text-[#6D1A2B] hover:bg-white cursor-pointer"
                aria-label="Close policy dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#2C1810] leading-relaxed">
              {activeLegalModal === 'privacy' &&
                (isHi
                  ? `${siteSettings.siteName} अभ्यर्थियों की गोपनीयता का सम्मान करता है और पंजीकरण विवरण का उपयोग केवल परीक्षा तैयारी, टेस्ट विश्लेषण एवं सहायता के लिए करता है। गोपनीयता प्रश्नों के लिए संपर्क करें: ${siteSettings.supportEmail}`
                  : `${siteSettings.siteName} respects aspirant privacy and uses registration details solely for exam preparation workspaces, test analytics, and support communication. For privacy queries, contact ${siteSettings.supportEmail}.`)}
              {activeLegalModal === 'terms' &&
                (isHi
                  ? `${siteSettings.siteName} पर उपलब्ध सभी मॉक टेस्ट, सिलेबस सारांश एवं अध्ययन उपकरण प्रतियोगी परीक्षा अभ्यास हेतु हैं। आधिकारिक तिथियों की पुष्टि सीधे RPSC व RSSB पोर्टल से अवश्य करें।`
                  : `All mock tests, syllabus summaries, and study tools on ${siteSettings.siteName} are designed for competitive exam practice. Candidates should verify official schedules and notifications directly on RPSC and RSSB portals.`)}
              {activeLegalModal === 'refund' &&
                (isHi
                  ? `${siteSettings.siteName} पर सब्सक्रिप्शन सहायता या रिफंड अनुरोध के लिए कृपया ${siteSettings.supportEmail} पर लिखें${siteSettings.supportPhone ? ` या ${siteSettings.supportPhone} पर कॉल करें` : ''}।`
                  : `For subscription support or refund requests on ${siteSettings.siteName}, please write to ${siteSettings.supportEmail}${siteSettings.supportPhone ? ` or call ${siteSettings.supportPhone}` : ''}.`)}
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="px-4 py-2 text-xs font-bold bg-[#9E3A1E] text-white rounded-lg cursor-pointer"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

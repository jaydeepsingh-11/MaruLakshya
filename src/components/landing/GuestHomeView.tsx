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
  ExamStatusBadge,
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
}

const getStatusBadgeClasses = (status: ExamStatusBadge) => {
  if (status === 'Upcoming') {
    return 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40';
  }
  if (status === 'Completed') {
    return 'bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30';
  }
  return 'bg-[#F5F5F4] text-[#57534E] border-[#D6D3D1]';
};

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
}) => {
  const { t, isHi } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [teaserTab, setTeaserTab] = useState<'mock' | 'pyq'>('mock');
  const [examBoardFilter, setExamBoardFilter] = useState<'All' | ExamBoardCategory>('All');
  const [examStageFilter, setExamStageFilter] = useState<'All' | 'live' | 'coming_soon' | 'in_progress'>('All');
  const [examSearch, setExamSearch] = useState('');
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | 'refund' | null>(null);

  const priorityExam = useMemo(
    () =>
      exams.find((ex) => ex.isPriority || ex.id === 'cet-graduate-2026') || null,
    [exams]
  );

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
      // Show priority exam in the featured hero card above when browsing unfiltered by search
      if (
        priorityExam &&
        !examSearch.trim() &&
        exam.id === priorityExam.id &&
        (examBoardFilter === 'All' || priorityExam.boardCategory === examBoardFilter) &&
        (examStageFilter === 'All' || (priorityExam.availabilityStatus || 'live') === examStageFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [exams, examBoardFilter, examStageFilter, examSearch, priorityExam]);

  const publishedNews = currentAffairs.filter((a) => a.status === 'published').slice(0, 3);
  const teaserTests = mockTests.filter((t) => t.type === teaserTab && t.status === 'Published').slice(0, 3);
  const rawHeroBanner = activeBanners.find((b) => b.placement === 'Hero Ribbon' && b.active);
  const heroBanner = rawHeroBanner ? localizeBanner(rawHeroBanner, isHi) : undefined;

  const handleStartExamTest = (code: ExamCode) => {
    const targetExam = exams.find((ex) => ex.code === code) || exams[0];
    const existing = mockTests.find((t) => t.examCode === code);
    if (existing) {
      onLaunchTest(existing, targetExam);
      return;
    }
    const basePool = mockTests[0]?.questionIds || ['q-1', 'q-2', 'q-3', 'q-4', 'q-5'];
    if (targetExam) {
      onLaunchTest(
        {
          id: `guest-starter-${targetExam.id}`,
          title: `${targetExam.title} — Practice Mock Set`,
          titleHi: `${targetExam.titleHi} — अभ्यास मॉक सेट`,
          examCode: targetExam.code,
          type: 'mock',
          questionsCount: basePool.length,
          durationMinutes: 20,
          totalMarks: basePool.length * 2,
          difficulty: 'Moderate',
          attemptsCount: 0,
          isFree: true,
          status: 'Published',
          questionIds: basePool,
        },
        targetExam
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#29150B]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 w-full max-w-full overflow-x-hidden bg-[#FFFBEB]/95 backdrop-blur-sm border-b border-[#FED7AA]">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#home"
            title={siteSettings.tagline}
            className="flex items-center gap-2 whitespace-nowrap min-w-0 shrink-0"
          >
            <BrandLogoMark
              logoUrl={siteSettings.logoUrl}
              siteName={siteSettings.siteName}
              className="w-8 h-8 shrink-0"
            />
            <span className="text-base sm:text-xl font-bold tracking-tight text-[#7C2D12] font-display whitespace-nowrap">
              {siteSettings.siteName}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#7C2D12]">
            <a href="#home" className="hover:text-[#C2410C] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {t('navHome')}
            </a>
            <a href="#exams" className="hover:text-[#C2410C] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {t('navExams')}
            </a>
            <a href="#mock-tests" className="hover:text-[#C2410C] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {t('navMockTests')}
            </a>
            <a href="#mock-tests" onClick={() => setTeaserTab('pyq')} className="hover:text-[#C2410C] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {t('navPyqs')}
            </a>
            <a href="#current-affairs" className="hover:text-[#C2410C] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {t('navCurrentAffairs')}
            </a>
            <a href="#pricing" className="hover:text-[#C2410C] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              {t('navPricing')}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-flex px-3.5 py-2 text-sm font-semibold text-[#7C2D12] hover:text-[#C2410C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('navLogin')}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="hidden sm:inline-flex px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('navRegister')}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden shrink-0 min-w-[40px] min-h-[40px] p-2 rounded-lg border border-[#FED7AA] text-[#7C2D12] bg-white flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden w-full border-t border-[#FED7AA] bg-white px-3 sm:px-6 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#7C2D12]">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center py-2 px-3 rounded-lg hover:bg-[#FFFBEB]">{t('navHome')}</a>
              <a href="#exams" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center py-2 px-3 rounded-lg hover:bg-[#FFFBEB]">{t('navExams')}</a>
              <a href="#mock-tests" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center py-2 px-3 rounded-lg hover:bg-[#FFFBEB]">{t('navMockTests')}</a>
              <a href="#current-affairs" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center py-2 px-3 rounded-lg hover:bg-[#FFFBEB]">{t('navCurrentAffairs')}</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] flex items-center py-2 px-3 rounded-lg hover:bg-[#FFFBEB]">{t('navPricing')}</a>
              {onOpenCetHub && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCetHub();
                  }}
                  className="min-h-[44px] flex items-center text-left py-2 px-3 rounded-lg bg-[#FDFBF7] border border-[#E5D9C5] text-[#6D1A2B] font-semibold cursor-pointer"
                >
                  {isHi ? 'CET 2026 नोट्स' : 'CET 2026 Notes'}
                </button>
              )}
            </div>

            <div className="sm:hidden pt-3 border-t border-[#FED7AA] grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('login');
                }}
                className="min-h-[44px] px-3 py-2 text-sm font-semibold text-[#7C2D12] bg-[#FFFBEB] border border-[#FED7AA] rounded-lg flex items-center justify-center cursor-pointer"
              >
                {t('navLogin')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('register');
                }}
                className="min-h-[44px] px-3 py-2 text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-lg flex items-center justify-center cursor-pointer"
              >
                {t('navRegister')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="rajasthan-jaali-bg border-b border-[#FED7AA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {heroBanner && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white border border-[#FDE68A] rounded-xl text-xs sm:text-sm">
              <div className="text-[#7C2D12]">
                <strong className="text-[#C2410C]">{heroBanner.title}</strong>
                <span className="mx-2 text-[#D97706]" aria-hidden="true">·</span>
                <span>{heroBanner.subtitle}</span>
              </div>
              <button
                type="button"
                onClick={() => handleStartExamTest('RAS')}
                className="font-semibold text-[#C2410C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {heroBanner.ctaText} &rarr;
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-[#C2410C] tracking-wide">
                  {localizeSiteText(siteSettings.tagline, 'tagline', isHi)}
                </p>
                <h1 className="text-3xl sm:text-5xl font-bold text-[#29150B] leading-[1.12] tracking-tight text-balance">
                  {localizeSiteText(siteSettings.heroHeadline, 'heroHeadline', isHi)}
                </h1>
                <p className="text-base sm:text-lg text-[#5C3A28] max-w-2xl leading-relaxed">
                  {localizeSiteText(siteSettings.heroSubheadline, 'heroSubheadline', isHi)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleStartExamTest(priorityExam?.code || 'CET-Grad')}
                  className="px-6 py-3 text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>{t('heroCtaRegister')}</span>
                </button>
                <a
                  href="#exams"
                  className="px-6 py-3 text-sm font-semibold bg-white border border-[#FED7AA] hover:border-[#C2410C] text-[#7C2D12] rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{t('heroCtaExplore')} ({exams.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex flex-col">
              <div className="relative rounded-2xl overflow-hidden border border-[#FED7AA] bg-white flex-1 min-h-[340px]">
                <SafeImage
                  src={HERO_IMAGE_PATH}
                  alt="Jaipur sandstone heritage courtyard study center"
                  fallbackLabel={`${siteSettings.siteName} Royal Rajasthan Campus`}
                  className="w-full h-full object-cover min-h-[340px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29150B]/85 via-[#29150B]/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm border border-[#FDE68A] rounded-xl p-4 shadow-lg space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#C2410C]">
                        {isHi ? 'CBT प्रदर्शन कार्ड [सैंपल UI]' : 'CBT Performance Card [Sample UI]'}
                      </p>
                      <p className="text-sm font-bold text-[#29150B]">
                        {isHi
                          ? 'RAS मेन्स: 1 एवं 2 मई 2027 (आगामी)'
                          : 'RAS Mains: 1 & 2 May 2027 (Upcoming)'}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#7C2D12] font-mono-num">
                      EN / हिंदी
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#FDE68A]">
                    <div>
                      <p className="text-[11px] text-[#7C2D12]/75">
                        {isHi ? 'RPSC परीक्षाएं' : 'RPSC Exams'}
                      </p>
                      <p className="text-sm font-bold text-[#29150B] font-mono-num">
                        {exams.filter((e) => e.boardCategory === 'RPSC').length}{' '}
                        {isHi ? 'सक्रिय' : 'Active'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#7C2D12]/75">
                        {isHi ? 'RSSB परीक्षाएं' : 'RSSB Exams'}
                      </p>
                      <p className="text-sm font-bold text-[#C2410C] font-mono-num">
                        {exams.filter((e) => e.boardCategory === 'RSSB / RSMSSB').length}{' '}
                        {isHi ? 'सक्रिय' : 'Active'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#7C2D12]/75">
                        {isHi ? 'पोर्टल सिंक' : 'Portal Sync'}
                      </p>
                      <p className="text-sm font-bold text-[#29150B]">
                        {isHi ? 'सत्यापित' : 'Verified'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Trust Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-[#FED7AA] rounded-2xl p-5">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-[#C2410C]" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#29150B] font-mono-num">
                  {exams.length} {isHi ? 'परीक्षा ट्रैक' : 'Exam Tracks'}
                </p>
                <p className="text-xs text-[#7C2D12]/80">{t('trustCatalogSub')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-[#C2410C]" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#29150B] font-mono-num">
                  {mockTests.filter((tItem) => tItem.status === 'Published').length} {t('trustSetsLabel')}
                </p>
                <p className="text-xs text-[#7C2D12]/80">{t('trustSetsSub')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-[#C2410C]" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#29150B]">{t('trustBilingualTitle')}</p>
                <p className="text-xs text-[#7C2D12]/80">{t('trustBilingualSub')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-[#C2410C]" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#29150B]">{t('trustOfficialTitle')}</p>
                <p className="text-xs text-[#7C2D12]/80">{t('trustOfficialSub')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete RPSC & RSSB Exam Catalog with Filter Tabs & Search */}
      <section id="exams" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#C2410C]">{t('verifiedExamDirectory')}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#29150B] text-balance">
              {t('examDirectoryTitle')}
            </h2>
            <p className="text-sm text-[#5C3A28] max-w-2xl">
              {t('examDirectorySub')}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1 p-1 bg-white border border-[#FED7AA] rounded-xl overflow-x-auto">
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
                      : 'text-[#7C2D12] hover:bg-[#FFFBEB]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Stage Filter Tabs */}
            <div className="flex items-center gap-1 p-1 bg-white border border-[#FED7AA] rounded-xl overflow-x-auto">
              {([
                { id: 'All', label: isHi ? 'सभी स्थिति' : 'All Stages' },
                { id: 'live', label: isHi ? '🟢 लाइव' : '🟢 Live' },
                { id: 'coming_soon', label: isHi ? '⏳ शीघ्र' : '⏳ Coming Soon' },
                { id: 'in_progress', label: isHi ? '🛠️ प्रगति पर' : '🛠️ In Progress' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setExamStageFilter(tab.id)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    examStageFilter === tab.id
                      ? 'bg-[#7C2D12] text-white'
                      : 'text-[#7C2D12] hover:bg-[#FFFBEB]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Quick Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#7C2D12]/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={examSearch}
                onChange={(e) => setExamSearch(e.target.value)}
                placeholder={t('searchExamPlaceholder')}
                className="w-full sm:w-48 pl-9 pr-3 py-2 text-xs bg-white border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>
          </div>
        </div>

        {/* #1 Priority Featured Exam Card */}
        {priorityExam &&
          !examSearch.trim() &&
          (examBoardFilter === 'All' || priorityExam.boardCategory === examBoardFilter) &&
          (examStageFilter === 'All' || (priorityExam.availabilityStatus || 'live') === examStageFilter) && (
            <div className="mb-8 space-y-4">
              <FeaturedCetCard
                exam={priorityExam}
                onReadMore={onViewSyllabus}
                onStartFreeTest={handleStartExamTest}
              />

              {onOpenCetHub && (
                <div className="w-full rounded-2xl border-2 border-[#C59B27] bg-[#FDFBF7] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#6D1A2B] text-[#FDFBF7] text-[10px] font-bold">
                      {isHi ? 'नया • निःशुल्क संपूर्ण लाइब्रेरी' : 'NEW • COMPLETE STUDY LIBRARY'}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#1F2421] break-words whitespace-normal">
                      {isHi
                        ? 'CET 2026: 9 अध्याय नोट्स, सारणियां एवं 280 5-विकल्प OMR प्रश्न'
                        : 'CET 2026: Complete 9-Chapter Notes, Revision Tables & 280 OMR MCQs'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5346] break-words whitespace-normal">
                      {isHi
                        ? 'द्विभाषी बुक रीडर, PYQ बैज, अभ्यास व परीक्षा मोड (अनिवार्य 5वां विकल्प E), बुकमार्क और प्रगति ट्रैकर।'
                        : 'Bilingual book-style reader, PYQ badges, Practice & Exam modes (mandatory 5th Option E), bookmarks & progress tracker.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCetHub}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7] text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>{isHi ? 'अध्ययन केंद्र खोलें' : 'Open Study Hub'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          )}

        {filteredExams.length === 0 ? (
          <div className="bg-white border border-[#FED7AA] rounded-2xl p-10 text-center space-y-2">
            <p className="text-base font-bold text-[#29150B]">{t('noMatchingExams')}</p>
            <p className="text-xs text-[#5C3A28]">{t('noMatchingExamsSub')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredExams.map((exam) => {
              const examAvail = exam.availabilityStatus || (exam.isLive === false ? 'coming_soon' : 'live');
              const isLive = examAvail === 'live';

              return (
                <div
                  key={exam.id}
                  className="bg-white border border-[#FED7AA] hover:border-[#C2410C] rounded-2xl p-6 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs text-[#7C2D12]/85 min-w-0 truncate">
                        <span className="font-semibold text-[#C2410C]">{exam.boardCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#7C2D12]">{exam.mode}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{localizeCategory(exam.category, isHi)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isLive ? (
                          <span className="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                            <span>{isHi ? 'लाइव' : 'LIVE'}</span>
                          </span>
                        ) : examAvail === 'coming_soon' ? (
                          <span className="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/50 inline-flex items-center gap-1">
                            <span>⏳ {isHi ? 'शीघ्र उपलब्ध' : 'Coming Soon'}</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border-[#93C5FD] inline-flex items-center gap-1">
                            <span>🛠️ {isHi ? 'प्रगति पर' : 'In Progress'}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-[#29150B] leading-snug">
                        {isHi ? exam.titleHi : exam.title}
                      </h3>
                      <p className="text-xs text-[#7C2D12]/85 mt-0.5">
                        {isHi ? exam.title : exam.titleHi}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#FDE68A] text-xs">
                      <div>
                        <span className="text-[#7C2D12]/70 block">{t('examDates')}</span>
                        <span className="font-semibold text-[#29150B] leading-snug block mt-0.5">
                          {localizeCommonText(exam.datesSummary, isHi)}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#7C2D12]/70 block">{t('patternMarks')}</span>
                        <span className="text-[#3F2417] leading-snug block mt-0.5 line-clamp-2">
                          {localizeCommonText(exam.patternSummary, isHi)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewSyllabus(exam)}
                        className="flex-1 py-2 px-3 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#7C2D12] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {t('viewSyllabusBtn')}
                      </button>
                      {isLive ? (
                        <button
                          type="button"
                          onClick={() => handleStartExamTest(exam.code)}
                          className="py-2 px-3.5 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {t('freeTestBtn')}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onJoinWatchlist ? onJoinWatchlist(exam) : onOpenAuth('register', exam.code)
                          }
                          className={`py-2 px-3 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                            examAvail === 'coming_soon'
                              ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                              : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                          }`}
                        >
                          <Bell className="w-3.5 h-3.5" />
                          <span>{isHi ? 'वॉचलिस्ट में जुड़ें' : 'Join Watchlist'}</span>
                        </button>
                      )}
                    </div>

                    <a
                      href={exam.officialWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-1.5 px-3 text-xs font-semibold border border-[#FDE68A] bg-white hover:bg-[#FFFBEB] text-[#7C2D12] rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>
                        {t('officialWebsite')} ({exam.boardCategory === 'RPSC' ? 'rpsc.rajasthan.gov.in' : 'rssb.rajasthan.gov.in'})
                      </span>
                      <ExternalLink className="w-3 h-3 text-[#C2410C]" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <JharokhaDivider />
      </div>

      {/* Today's Rajasthan Current Affairs Preview */}
      <section id="current-affairs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#C2410C]">{t('caEyebrow')}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#29150B] text-balance">
              {t('caTitle')}
            </h2>
          </div>
          <p className="text-sm text-[#5C3A28]">{t('caSub')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publishedNews.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-48 w-full overflow-hidden border-b border-[#FDE68A]">
                  <SafeImage
                    src={article.imageUrl}
                    alt={isHi ? article.titleHi : article.title}
                    fallbackLabel={localizeCategory(article.category, isHi)}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#7C2D12]/80">
                    <span className="font-semibold text-[#C2410C]">
                      {localizeCategory(article.category, isHi)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {article.isSample
                        ? isHi
                          ? '[सैंपल UI]'
                          : '[Sample UI]'
                        : localizeCommonText(article.date, isHi)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {localizeCommonText(article.readTime, isHi)}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#29150B] leading-snug line-clamp-2">
                    {isHi ? article.titleHi : article.title}
                  </h3>
                  <p className="text-sm text-[#5C3A28] line-clamp-3 leading-relaxed">
                    {isHi ? article.summaryHi : article.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  className="text-sm font-semibold text-[#C2410C] hover:text-[#7C2D12] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t('readMore')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Free Mock Test & PYQ Teaser */}
      <section id="mock-tests" className="bg-white border-y border-[#FED7AA] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#C2410C]">
                {isHi ? 'इंटरएक्टिव CBT / OMR सिम्युलेटर' : 'Interactive CBT Simulator'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#29150B]">
                {isHi
                  ? 'निःशुल्क मॉक टेस्ट या PYQ अभ्यास सेट आज़माएं'
                  : 'Try a Free Mock Test or PYQ Practice Set'}
              </h2>
              <p className="text-sm text-[#5C3A28] max-w-2xl">
                {isHi
                  ? 'टाइमर आधारित परीक्षा इंटरफ़ेस, हिंदी/अंग्रेज़ी टॉगल और विस्तृत समाधान का अनुभव करें। स्कोर व रैंक सहेजने हेतु निःशुल्क पंजीकरण करें।'
                  : 'Experience the timed exam interface, Hindi/English toggle, and solution review. Register free to save your test attempts and rank.'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl self-start">
              <button
                type="button"
                onClick={() => setTeaserTab('mock')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  teaserTab === 'mock'
                    ? 'bg-[#C2410C] text-white'
                    : 'text-[#7C2D12] hover:bg-white'
                }`}
              >
                {isHi ? 'अभ्यास मॉक टेस्ट' : 'Practice Mock Tests'}
              </button>
              <button
                type="button"
                onClick={() => setTeaserTab('pyq')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  teaserTab === 'pyq'
                    ? 'bg-[#C2410C] text-white'
                    : 'text-[#7C2D12] hover:bg-white'
                }`}
              >
                {isHi ? 'विगत वर्ष के प्रश्नपत्र (PYQs)' : 'Previous Year Papers (PYQs)'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {teaserTests.map((test) => (
              <div
                key={test.id}
                className="bg-[#FFFBEB] border border-[#FED7AA] rounded-2xl p-5 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span className="font-semibold text-[#C2410C]">
                      {test.examCode} ·{' '}
                      {test.type === 'pyq'
                        ? isHi
                          ? 'PYQ संग्रह'
                          : 'PYQ Archive'
                        : isHi
                          ? 'द्विभाषी मॉक'
                          : 'Bilingual Mock'}
                    </span>
                    <span className="tabular-nums">{localizeStatus(test.difficulty, isHi)}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#29150B]">
                    {isHi ? test.titleHi : test.title}
                  </h3>
                  <p className="text-xs text-[#7C2D12]/85">
                    {isHi ? test.title : test.titleHi}
                  </p>
                  <div className="flex items-center gap-4 pt-1 text-xs text-[#5C3A28] tabular-nums">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#C2410C]" />
                      {test.questionsCount} {isHi ? 'प्रश्न' : 'Qs'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#C2410C]" />
                      {test.durationMinutes} {isHi ? 'मिनट' : 'Mins'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#C2410C]" />
                      {test.totalMarks} {isHi ? 'अंक' : 'Marks'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onLaunchTest(test)}
                    className="flex-1 py-2.5 px-4 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isHi ? 'निःशुल्क हल करें' : 'Attempt Free'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register', test.examCode)}
                    className="py-2.5 px-3 text-xs font-semibold border border-[#FED7AA] bg-white hover:bg-[#FEF3C7] text-[#7C2D12] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {isHi ? 'स्कोर सहेजें' : 'Save Score'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-semibold text-[#C2410C]">
            {isHi ? 'राजस्थान अभ्यर्थियों के लिए विशेष' : 'Designed for Rajasthan Aspirants'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#29150B] text-balance">
            {isHi
              ? 'आधिकारिक ब्लूप्रिंट पर आधारित व्यवस्थित तैयारी'
              : 'Structured Preparation Built Around Official Blueprints'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: '01.',
              title: isHi ? 'द्विभाषी टेस्ट' : 'Bilingual Tests',
              desc: isHi
                ? 'किसी भी प्रश्न पर टाइमर रोके बिना तुरंत हिंदी देवनागरी और अंग्रेज़ी के बीच स्विच करें।'
                : 'Switch seamlessly between clean Hindi Devanagari and English during any question without losing timer progress.',
              icon: Globe,
            },
            {
              num: '02.',
              title: isHi ? 'वास्तविक परीक्षा CBT / OMR' : 'Real Exam CBT Interface',
              desc: isHi
                ? 'असली RPSC व RSSB प्रश्न पैलेट, नेगेटिव मार्किंग मूल्यांकन, और 5वें विकल्प (E) के नियम का अभ्यास।'
                : 'Authentic RPSC & RSSB question palette, negative marking evaluation, and mark-for-review controls.',
              icon: ShieldCheck,
            },
            {
              num: '03.',
              title: isHi ? 'AI डाउट सॉल्वर' : 'AI Doubt Solver',
              desc: isHi
                ? 'राजस्थान इतिहास, राजव्यवस्था, गणित शॉर्टकट और शिक्षण मनोविज्ञान के लिए तुरंत द्विभाषी व्याख्या।'
                : 'Instant bilingual explanations for Rajasthan history, polity articles, maths shortcuts, and pedagogy theories.',
              icon: Sparkles,
            },
            {
              num: '04.',
              title: isHi ? 'ऑल-राजस्थान लीडरबोर्ड' : 'All-Rajasthan Leaderboard',
              desc: isHi
                ? 'अपने सहेजे गए प्रयासों में सटीकता, स्कोर प्रगति और पर्सेंटाइल रैंक ट्रैक करें।'
                : 'Track test accuracy, score progression, and percentile standings across your saved CBT attempts.',
              icon: Trophy,
            },
          ].map((item) => (
            <div
              key={item.num}
              className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#C2410C] font-mono-num">{item.num}</span>
                <item.icon className="w-5 h-5 text-[#D97706]" />
              </div>
              <h3 className="text-base font-bold text-[#29150B]">{item.title}</h3>
              <p className="text-sm text-[#5C3A28] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Summary */}
      <section id="pricing" className="bg-white border-t border-[#FED7AA] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <p className="text-xs font-semibold text-[#C2410C]">{t('pricingEyebrow')}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#29150B]">
              {t('pricingTitle')}
            </h2>
            <p className="text-sm text-[#5C3A28]">{t('pricingSub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((rawPlan) => {
              const plan = localizePlan(rawPlan, isHi);
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
                    plan.featured
                      ? 'bg-[#7C2D12] text-white border-[#7C2D12]'
                      : 'bg-[#FFFBEB] text-[#29150B] border-[#FED7AA]'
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
                      <span className="text-3xl font-bold font-mono-num">
                        ₹{plan.priceInr}
                      </span>
                      <span className={`text-xs ${plan.featured ? 'text-[#FED7AA]' : 'text-[#7C2D12]/80'}`}>
                        / {plan.cadence}
                      </span>
                    </div>

                    <p className={`text-sm leading-relaxed ${plan.featured ? 'text-[#FFFBEB]/90' : 'text-[#5C3A28]'}`}>
                      {plan.description}
                    </p>

                    <ul className="space-y-2.5 pt-2 border-t border-current/15">
                      {plan.highlights.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.featured ? 'text-[#FDE68A]' : 'text-[#C2410C]'}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className={`w-full py-2.5 px-4 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                      plan.featured
                        ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                        : 'bg-[#C2410C] hover:bg-[#9A3412] text-white'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#451A03] text-[#FFFBEB] py-12 border-t border-[#7C2D12]">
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
            <h4 className="text-sm font-semibold text-[#FDE68A]">
              {isHi ? 'आधिकारिक पोर्टल' : 'Official Portals'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#FED7AA]/90">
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
              <li><a href="#exams" className="hover:text-white">{isHi ? 'परीक्षा निर्देशिका' : 'Exam Directory'}</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-semibold text-[#FDE68A]">
              {isHi ? 'पोर्टल एक्सेस' : 'Portal Access'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#FED7AA]/90">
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
              <li><a href="#mock-tests" className="hover:text-white">{isHi ? 'मॉक टेस्ट व PYQs' : 'Mock Tests & PYQs'}</a></li>
              <li><a href="#pricing" className="hover:text-white">{isHi ? 'प्लान व शुल्क' : 'Plans & Pricing'}</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-semibold text-[#FDE68A]">
              {isHi ? 'संपर्क एवं सहायता' : 'Contact & Support'}
            </h4>
            {siteSettings.officeAddress && (
              <p className="text-xs text-[#FED7AA]/90 leading-relaxed flex items-start gap-1.5">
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

            {(() => {
              const socials = [
                { label: 'Telegram', url: sanitizeBrandUrl(siteSettings.telegramUrl, false) },
                { label: 'YouTube', url: sanitizeBrandUrl(siteSettings.youtubeUrl, false) },
                { label: 'Instagram', url: sanitizeBrandUrl(siteSettings.instagramUrl, false) },
                { label: 'Facebook / X', url: sanitizeBrandUrl(siteSettings.socialXUrl, false) },
              ].filter((s) => Boolean(s.url));

              if (socials.length === 0) {
                return (
                  <p className="text-[11px] text-[#FED7AA]/65 pt-1">
                    Telegram · YouTube · Instagram (Link URLs in Admin Settings)
                  </p>
                );
              }

              return (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-xs text-[#FDE68A]">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline underline-offset-2 inline-flex items-center gap-1"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              );
            })()}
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
            className="bg-white border border-[#FED7AA] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#FDE68A]">
              <h3 className="text-base font-bold text-[#7C2D12]">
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
                className="p-1.5 rounded-lg border border-[#FED7AA] text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
                aria-label="Close policy dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#3F2417] leading-relaxed">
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
                className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-lg cursor-pointer"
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

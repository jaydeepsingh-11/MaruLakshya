import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  FileText,
  Home,
  Lock,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PricingPlan, UserProfile } from '../../types';
import {
  ALL_CET_MCQS,
  CET_CHAPTERS,
  CetLangView,
  CetMcq,
  CetProgressState,
  TOTAL_CET_MCQS,
  getCetChapterById,
} from '../../data/cetStudy';
import {
  loadCetProgress,
  recordCetQuizScore,
  setLastReadChapter,
  toggleChapterComplete,
  toggleMcqBookmark,
} from '../../lib/cetProgress';
import { useLanguage } from '../../contexts/LanguageContext';
import { selectCustomTestQuestions } from '../../lib/cetDeduplicate';
import { CetChapterReader } from './CetChapterReader';
import { CetOmrQuizEngine } from './CetOmrQuizEngine';
import { CetSearchAndBookmarks } from './CetSearchAndBookmarks';

type HubScreen = 'home' | 'reader' | 'quiz' | 'search' | 'bookmarks';

interface CetStudyHubProps {
  currentUser?: UserProfile | null;
  onOpenAuth?: (mode: 'login' | 'register') => void;
  onSelectPaidPlanForCheckout?: (plan: PricingPlan) => void;
  pricingPlans?: PricingPlan[];
  onBackToApp?: () => void;
  embedded?: boolean;
}

export const CetStudyHub: React.FC<CetStudyHubProps> = ({
  currentUser,
  onOpenAuth,
  onSelectPaidPlanForCheckout,
  pricingPlans,
  onBackToApp,
  embedded = false,
}) => {
  const { isHi } = useLanguage();
  const [screen, setScreen] = useState<HubScreen>('home');
  const [langView, setLangView] = useState<CetLangView>(isHi ? 'hi' : 'both');
  const [progress, setProgress] = useState<CetProgressState>(() => loadCetProgress());
  const [activeChapterId, setActiveChapterId] = useState<number>(
    () => progress.lastReadChapterId || 1
  );
  const [lockedChapterTarget, setLockedChapterTarget] = useState<number | null>(null);

  const [quizPayload, setQuizPayload] = useState<{
    titleEn: string;
    titleHi: string;
    chapterId: number | 'all' | 'pyq' | 'bookmarks';
    mcqs: CetMcq[];
    mode: 'practice' | 'exam';
  } | null>(null);

  const showHi = langView === 'hi' || langView === 'both';

  const hasProAccess = Boolean(
    currentUser &&
      (currentUser.role === 'admin' || (currentUser.plan && currentUser.plan !== 'free'))
  );

  const safeContinueChapterId = hasProAccess ? progress.lastReadChapterId || 1 : 1;

  const activeChapter = useMemo(
    () =>
      getCetChapterById(hasProAccess ? activeChapterId : 1) || CET_CHAPTERS[0],
    [activeChapterId, hasProAccess]
  );

  const pyqCount = useMemo(
    () => ALL_CET_MCQS.filter((m) => Boolean(m.pyqBadge)).length,
    []
  );

  const openChapter = (id: number) => {
    // ONLY Chapter 1 is FREE. Chapters 2–9 strictly require a paid plan.
    if (id > 1 && !hasProAccess) {
      setLockedChapterTarget(id);
      return;
    }
    setActiveChapterId(id);
    setProgress((prev) => setLastReadChapter(prev, id));
    setScreen('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchQuiz = (
    titleEn: string,
    titleHi: string,
    mcqs: CetMcq[],
    chapterId: number | 'all' | 'pyq' | 'bookmarks',
    mode: 'practice' | 'exam'
  ) => {
    const hasLockedMcq = mcqs.some((m) => m.chapterId > 1);
    if (!hasProAccess && (chapterId === 'all' || chapterId === 'pyq' || hasLockedMcq || (typeof chapterId === 'number' && chapterId > 1))) {
      const targetCh = typeof chapterId === 'number' && chapterId > 1 ? chapterId : 2;
      setLockedChapterTarget(targetCh);
      return;
    }
    setQuizPayload({ titleEn, titleHi, chapterId, mcqs, mode });
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startChapterQuiz = (
    chapterId: number,
    mode: 'practice' | 'exam',
    customCount?: number,
    pyqOnly?: boolean
  ) => {
    if (chapterId > 1 && !hasProAccess) {
      setLockedChapterTarget(chapterId);
      return;
    }
    const ch = getCetChapterById(chapterId);
    if (!ch) return;
    const selected = selectCustomTestQuestions(
      ch.mcqs,
      customCount ?? 15,
      chapterId,
      pyqOnly ?? false
    );
    launchQuiz(
      `${ch.code}: ${ch.titleEn}${customCount ? ` (${selected.length} Qs Custom)` : ''}`,
      `${ch.code}: ${ch.titleHi}${customCount ? ` (${selected.length} प्रश्न)` : ''}`,
      selected,
      ch.id,
      mode
    );
  };

  const startFullPyqMock = () => {
    if (!hasProAccess) {
      setLockedChapterTarget(2);
      return;
    }
    const pyqs = ALL_CET_MCQS.filter((m) => Boolean(m.pyqBadge));
    launchQuiz(
      'Rajasthan CET 2026 — PYQ Special Mock',
      'राजस्थान CET 2026 — PYQ विशेष मॉक',
      pyqs.slice(0, 50),
      'pyq',
      'exam'
    );
  };

  const handleToggleChapterDone = (id: number) => {
    setProgress((prev) => toggleChapterComplete(prev, id));
  };

  const handleToggleBookmark = (mcqId: string) => {
    setProgress((prev) => toggleMcqBookmark(prev, mcqId));
  };

  const completedCount = progress.completedChapterIds.length;
  const pctDone = Math.round((completedCount / CET_CHAPTERS.length) * 100);

  return (
    <div
      className={`w-full max-w-full min-w-0 overflow-x-hidden bg-[#FDFBF7] text-[#1F2421] ${
        embedded ? 'rounded-2xl border border-[#E5D9C5] pb-20 md:pb-6' : 'min-h-screen pb-20 md:pb-10'
      }`}
    >
      {/* Clean Royal Rajasthan Header */}
      <header className="sticky top-0 z-30 w-full bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E5D9C5] px-3 sm:px-6">
        <div className="max-w-5xl mx-auto h-14 sm:h-16 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            {onBackToApp && (
              <button
                type="button"
                onClick={onBackToApp}
                className="min-h-[44px] min-w-[44px] -ml-1 rounded-xl border border-[#E5D9C5] bg-[#FFFFFF] hover:bg-[#F3ECE1] text-[#6D1A2B] flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Back to portal"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-extrabold text-[#6D1A2B] truncate">
                {showHi ? 'CET अध्ययन केंद्र 2026' : 'CET 2026 Study Hub'}
              </p>
              <p className="hidden sm:block text-[11px] font-medium text-[#5C5346] truncate">
                {showHi
                  ? `9 अध्याय • ${TOTAL_CET_MCQS} 5-विकल्प OMR प्रश्न`
                  : `9 Chapters • ${TOTAL_CET_MCQS} 5-Option OMR MCQs`}
              </p>
            </div>
          </div>

          {/* Desktop Tab Switcher */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl border border-[#E5D9C5] bg-[#F3ECE1]">
            {(
              [
                { id: 'home', label: showHi ? 'होम' : 'Home' },
                { id: 'reader', label: showHi ? 'पाठ्यक्रम' : 'Syllabus' },
                { id: 'search', label: showHi ? 'खोज / PYQ' : 'Search' },
                { id: 'bookmarks', label: showHi ? 'बुकमार्क' : 'Bookmarks' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScreen(tab.id)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  screen === tab.id
                    ? 'bg-[#6D1A2B] text-white'
                    : 'text-[#6D1A2B] hover:bg-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Compact Language Switcher */}
          <div className="inline-flex p-0.5 rounded-xl border border-[#E5D9C5] bg-[#F8F4EC] shrink-0">
            {(
              [
                { id: 'hi', label: 'हि' },
                { id: 'both', label: 'दोनों' },
                { id: 'en', label: 'EN' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLangView(opt.id)}
                className={`min-h-[36px] px-2 text-[11px] font-bold rounded-lg cursor-pointer ${
                  langView === opt.id
                    ? 'bg-[#6D1A2B] text-white'
                    : 'text-[#5C5346]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 space-y-5 w-full min-w-0">
        {screen === 'home' && (
          <div className="space-y-5 min-w-0">
            {/* Editorial Welcome Hero Card */}
            <section className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#6D1A2B] text-[#FDFBF7] text-[11px] font-bold">
                  MaruLakshya • RSSB CET 2026
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#C59B27]/15 border border-[#C59B27]/40 text-[#6D1A2B] text-[11px] font-bold">
                  {showHi ? '5-विकल्प OMR नियम' : '5-Option OMR Rule'}
                </span>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-lg sm:text-2xl font-extrabold text-[#1F2421] leading-snug break-words whitespace-normal">
                  {showHi
                    ? 'राजस्थान CET (स्नातक स्तर) 2026 — संपूर्ण अध्ययन सामग्री एवं 280 OMR प्रश्न'
                    : 'Rajasthan CET (Graduate Level) 2026 — Complete 9-Chapter Notes & 280 OMR MCQs'}
                </h1>
                <p className="text-sm sm:text-base text-[#5C5346] leading-relaxed break-words whitespace-normal">
                  {showHi
                    ? 'सभी 9 अध्यायों के द्विभाषी नोट्स, त्वरित दोहराव सारणियां, PYQ बैज और राजस्थान के अनिवार्य 5वें विकल्प (E) के साथ अभ्यास व परीक्षा मोड।'
                    : 'Distraction-free bilingual book reader with collapsible revision tables, PYQ pointers, and Rajasthan-rule 5-option OMR quizzes.'}
                </p>
              </div>

              {/* Compact Progress Bar */}
              <div className="rounded-xl border border-[#E5D9C5] bg-[#F3ECE1] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-[#6D1A2B]">
                    {showHi ? 'आपकी तैयारी प्रगति' : 'Syllabus Progress'}
                  </span>
                  <span className="font-mono-num text-[#1F2421]">
                    {completedCount}/9 ({pctDone}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#FFFFFF] border border-[#E5D9C5] overflow-hidden">
                  <div
                    className="h-full bg-[#6D1A2B] transition-all"
                    style={{ width: `${pctDone}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => openChapter(safeContinueChapterId)}
                  className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>
                    {showHi
                      ? hasProAccess
                        ? `अध्याय ${safeContinueChapterId} से पढ़ना जारी रखें`
                        : 'अध्याय 1 निःशुल्क पढ़ें (Free)'
                      : hasProAccess
                        ? `Continue Chapter ${safeContinueChapterId}`
                        : 'Read Chapter 1 (Free)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={startFullPyqMock}
                  className={`flex-1 min-h-[46px] px-4 rounded-xl border text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer ${
                    hasProAccess
                      ? 'border-[#B84A39] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-[#B84A39]'
                      : 'border-[#C59B27] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#854D0E]'
                  }`}
                >
                  {hasProAccess ? (
                    <Sparkles className="w-4 h-4 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {showHi
                      ? `PYQ विशेष OMR मॉक (${Math.min(50, pyqCount)} Qs)${hasProAccess ? '' : ' · PRO'}`
                      : `PYQ Special OMR Mock (${Math.min(50, pyqCount)} Qs)${hasProAccess ? '' : ' · PRO'}`}
                  </span>
                </button>
              </div>
            </section>

            {/* Quick Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3.5 text-center">
                <p className="text-[11px] font-bold text-[#5C5346]">
                  {showHi ? 'कुल अध्याय' : 'Chapters'}
                </p>
                <p className="text-xl font-extrabold text-[#6D1A2B] font-mono-num">9</p>
              </div>
              <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3.5 text-center">
                <p className="text-[11px] font-bold text-[#5C5346]">
                  {showHi ? '5-विकल्प MCQs' : 'OMR MCQs'}
                </p>
                <p className="text-xl font-extrabold text-[#B84A39] font-mono-num">
                  {TOTAL_CET_MCQS}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3.5 text-center">
                <p className="text-[11px] font-bold text-[#5C5346]">
                  {showHi ? 'PYQ प्रश्न' : 'PYQ Tagged'}
                </p>
                <p className="text-xl font-extrabold text-[#C59B27] font-mono-num">
                  {pyqCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3.5 text-center">
                <p className="text-[11px] font-bold text-[#5C5346]">
                  {showHi ? 'बुकमार्क' : 'Saved'}
                </p>
                <p className="text-xl font-extrabold text-[#1F5C3A] font-mono-num">
                  {progress.bookmarkedMcqIds.length}
                </p>
              </div>
            </div>

            {/* Complete 9-Chapter Cards Grid */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base sm:text-xl font-extrabold text-[#6D1A2B]">
                  {showHi ? 'संपूर्ण 9-अध्याय पाठ्यक्रम' : 'Complete 9-Chapter Syllabus'}
                </h2>
                <button
                  type="button"
                  onClick={() => setScreen('search')}
                  className="min-h-[40px] px-3 rounded-xl border border-[#E5D9C5] bg-[#FFFFFF] text-[#6D1A2B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{showHi ? 'खोजें' : 'Search'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {CET_CHAPTERS.map((ch) => {
                  const done = progress.completedChapterIds.includes(ch.id);
                  const isLocked = ch.id > 1 && !hasProAccess;
                  return (
                    <div
                      key={ch.id}
                      className={`rounded-2xl border bg-[#FFFFFF] p-4 flex flex-col justify-between gap-3.5 min-w-0 ${
                        done ? 'border-[#1F5C3A]/60' : isLocked ? 'border-[#C59B27]/60' : 'border-[#E5D9C5]'
                      }`}
                    >
                      <div className="space-y-2 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-[#F3ECE1] border border-[#E5D9C5] text-[#6D1A2B] text-[10px] font-bold">
                            {ch.code}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {ch.id === 1 ? (
                              <span className="px-2 py-0.5 rounded bg-[#1F5C3A]/15 text-[#1F5C3A] text-[10px] font-bold">
                                {showHi ? 'निःशुल्क (Free)' : 'FREE'}
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded bg-[#C59B27]/20 text-[#854D0E] text-[10px] font-bold inline-flex items-center gap-1">
                                <Lock className="w-3 h-3" />
                                {showHi ? 'प्रीमियम (Pro)' : 'PRO'}
                              </span>
                            )}
                            {done && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1F5C3A]">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              </span>
                            )}
                          </div>
                        </div>

                        <h3 className="text-sm sm:text-base font-extrabold text-[#1F2421] leading-snug break-words whitespace-normal">
                          {showHi ? ch.titleHi : ch.titleEn}
                        </h3>
                        <p className="text-xs text-[#5C5346] leading-relaxed line-clamp-2 break-words whitespace-normal">
                          {showHi ? ch.weightageHi : ch.weightageEn} ·{' '}
                          {ch.parts.length}{' '}
                          {showHi ? 'भाग' : ch.parts.length === 1 ? 'Note Section' : 'Parts'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-1 border-t border-[#E5D9C5]/70">
                        <button
                          type="button"
                          onClick={() => openChapter(ch.id)}
                          className={`flex-1 min-h-[44px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                            isLocked
                              ? 'bg-[#FFFBEB] border-[#C59B27] text-[#854D0E] hover:bg-[#FEF3C7]'
                              : 'border-[#E5D9C5] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-[#6D1A2B]'
                          }`}
                        >
                          {isLocked ? <Lock className="w-3.5 h-3.5 shrink-0" /> : <BookOpen className="w-3.5 h-3.5 shrink-0" />}
                          <span>
                            {isLocked
                              ? showHi
                                ? 'अनलॉक करें'
                                : 'Unlock'
                              : showHi
                                ? 'नोट्स'
                                : 'Read'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (isLocked) {
                              openChapter(ch.id);
                            } else {
                              startChapterQuiz(ch.id, 'practice');
                            }
                          }}
                          className={`flex-1 min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                            isLocked
                              ? 'bg-[#C59B27] hover:bg-[#B45309] text-white'
                              : 'bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7]'
                          }`}
                        >
                          {isLocked ? <Lock className="w-3.5 h-3.5 shrink-0" /> : <Play className="w-3.5 h-3.5 shrink-0" />}
                          <span>
                            {isLocked
                              ? showHi
                                ? 'प्रीमियम'
                                : 'Locked'
                              : showHi
                                ? 'क्विज़'
                                : 'OMR Quiz'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {screen === 'reader' && (
          <CetChapterReader
            chapter={activeChapter}
            completedChapterIds={progress.completedChapterIds}
            langView={langView}
            hasProAccess={hasProAccess}
            onChangeLangView={setLangView}
            onSelectChapter={openChapter}
            onToggleComplete={handleToggleChapterDone}
            onStartChapterQuiz={startChapterQuiz}
          />
        )}

        {screen === 'quiz' && quizPayload && (
          <CetOmrQuizEngine
            titleEn={quizPayload.titleEn}
            titleHi={quizPayload.titleHi}
            chapterId={quizPayload.chapterId}
            mcqs={quizPayload.mcqs}
            initialMode={quizPayload.mode}
            langView={langView}
            bookmarkedIds={progress.bookmarkedMcqIds}
            onToggleBookmark={handleToggleBookmark}
            onSaveScore={(score) =>
              setProgress((prev) => recordCetQuizScore(prev, score))
            }
            onExit={() => setScreen('home')}
          />
        )}

        {(screen === 'search' || screen === 'bookmarks') && (
          <CetSearchAndBookmarks
            mode={screen}
            langView={langView}
            progress={progress}
            hasProAccess={hasProAccess}
            onRequireUnlock={(chId) => setLockedChapterTarget(chId)}
            onOpenChapter={openChapter}
            onToggleBookmark={handleToggleBookmark}
            onLaunchCustomQuiz={launchQuiz}
          />
        )}
      </main>

      {/* Sticky Mobile Bottom Navigation Bar (md:hidden, >= 44px touch targets) */}
      <nav
        aria-label="CET Study Hub mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E5D9C5] px-1 grid grid-cols-4 items-center"
      >
        {(
          [
            { id: 'home', label: showHi ? 'होम' : 'Home', icon: Home },
            { id: 'reader', label: showHi ? 'सिलेबस' : 'Syllabus', icon: BookOpen },
            { id: 'search', label: showHi ? 'मॉक/PYQ' : 'Mocks', icon: FileText },
            { id: 'bookmarks', label: showHi ? 'बुकमार्क' : 'Bookmarks', icon: Bookmark },
          ] as const
        ).map((item) => {
          const active =
            item.id === 'search'
              ? screen === 'search' || screen === 'quiz'
              : screen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'reader') {
                  openChapter(activeChapterId);
                } else {
                  setScreen(item.id);
                }
              }}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors cursor-pointer ${
                active
                  ? 'text-[#6D1A2B] font-extrabold'
                  : 'text-[#5C5346] hover:text-[#6D1A2B]'
              }`}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Locked Chapter / Auth Prompt Modal */}
      {lockedChapterTarget !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border-2 border-[#D97706] bg-[#FFFBEB] shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#C2410C]/15 text-[#C2410C] flex items-center justify-center font-bold">
                <Lock className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={() => setLockedChapterTarget(null)}
                className="p-2 text-[#7C2D12] hover:bg-[#FEF3C7] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-[#7C2D12]">
                {showHi
                  ? `अध्याय ${lockedChapterTarget} एवं प्रीमियम सेट लॉक हैं`
                  : `Chapter ${lockedChapterTarget} & Premium Content Locked`}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C3A28] leading-relaxed">
                {showHi
                  ? 'केवल 1 मॉक टेस्ट (Mock #01) और केवल अध्याय 1 निःशुल्क है। अध्याय 2 से 9, सभी प्रीमियम मॉक टेस्ट, विषयवार टेस्ट और PYQ विशेष मॉक अनलॉक करने के लिए प्रीमियम प्लान अपग्रेड करें।'
                  : 'Only Mock Test #01 and Chapter 1 are free. Chapters 2 to 9, all additional mock tests, sectional tests, and the PYQ Special Mock require a Premium plan.'}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              {!currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setLockedChapterTarget(null);
                    if (onOpenAuth) onOpenAuth('login');
                  }}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{showHi ? 'अनलॉक हेतु लॉगिन / रजिस्टर करें' : 'Login / Register to Upgrade'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setLockedChapterTarget(null);
                    const paidPlan =
                      pricingPlans?.find((p) => p.priceInr > 0 && p.id === 'single') ||
                      pricingPlans?.find((p) => p.priceInr > 0) ||
                      pricingPlans?.[1];
                    if (onSelectPaidPlanForCheckout && paidPlan) {
                      onSelectPaidPlanForCheckout(paidPlan);
                    }
                  }}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{showHi ? 'प्लान अपग्रेड करें (Upgrade Plan)' : 'Upgrade Plan to Unlock'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

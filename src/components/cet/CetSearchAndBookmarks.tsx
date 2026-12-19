import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Lock,
  Play,
  Search,
  Trophy,
} from 'lucide-react';
import {
  ALL_CET_MCQS,
  CET_CHAPTERS,
  CetLangView,
  CetMcq,
  CetProgressState,
} from '../../data/cetStudy';
import { FormattedText } from '../ui/FormattedText';

interface CetSearchAndBookmarksProps {
  mode: 'search' | 'bookmarks';
  langView: CetLangView;
  progress: CetProgressState;
  hasProAccess?: boolean;
  onRequireUnlock?: (chapterId: number) => void;
  onOpenChapter: (chapterId: number) => void;
  onToggleBookmark: (mcqId: string) => void;
  onLaunchCustomQuiz: (
    titleEn: string,
    titleHi: string,
    mcqs: CetMcq[],
    chapterId: number | 'all' | 'pyq' | 'bookmarks',
    quizMode: 'practice' | 'exam'
  ) => void;
}

export const CetSearchAndBookmarks: React.FC<CetSearchAndBookmarksProps> = ({
  mode,
  langView,
  progress,
  hasProAccess = false,
  onRequireUnlock,
  onOpenChapter,
  onToggleBookmark,
  onLaunchCustomQuiz,
}) => {
  const showHi = langView === 'hi' || langView === 'both';
  const [query, setQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>('all');
  const [onlyPyqs, setOnlyPyqs] = useState(false);

  const matchingChapters = useMemo(() => {
    if (mode !== 'search' || !query.trim()) return [];
    const q = query.trim().toLowerCase();
    return CET_CHAPTERS.filter((ch) => {
      if (selectedChapter !== 'all' && ch.id !== selectedChapter) return false;
      const inTitle =
        ch.titleEn.toLowerCase().includes(q) ||
        ch.titleHi.toLowerCase().includes(q) ||
        ch.code.toLowerCase().includes(q);
      const inParts = ch.parts.some(
        (p) =>
          p.titleEn.toLowerCase().includes(q) ||
          p.titleHi.toLowerCase().includes(q) ||
          p.keyPoints.some(
            (kp) =>
              kp.en.toLowerCase().includes(q) || kp.hi.toLowerCase().includes(q)
          ) ||
          p.tables.some(
            (t) =>
              t.titleEn.toLowerCase().includes(q) ||
              t.titleHi.toLowerCase().includes(q) ||
              t.rows.some(
                (r) =>
                  r.en.some((c) => c.toLowerCase().includes(q)) ||
                  r.hi.some((c) => c.toLowerCase().includes(q))
              )
          )
      );
      return inTitle || inParts;
    });
  }, [mode, query, selectedChapter]);

  const filteredMcqs = useMemo(() => {
    const base =
      mode === 'bookmarks'
        ? ALL_CET_MCQS.filter((m) => progress.bookmarkedMcqIds.includes(m.id))
        : ALL_CET_MCQS;

    return base.filter((m) => {
      if (selectedChapter !== 'all' && m.chapterId !== selectedChapter) return false;
      if (onlyPyqs && !m.pyqBadge) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          m.questionEn.toLowerCase().includes(q) ||
          m.questionHi.toLowerCase().includes(q) ||
          m.explanationEn.toLowerCase().includes(q) ||
          m.explanationHi.toLowerCase().includes(q) ||
          (m.pyqBadge?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [mode, progress.bookmarkedMcqIds, selectedChapter, onlyPyqs, query]);

  const completedCount = progress.completedChapterIds.length;
  const pctDone = Math.round((completedCount / CET_CHAPTERS.length) * 100);

  return (
    <div className="w-full max-w-full min-w-0 space-y-5">
      {/* Bookmarks & Progress Header */}
      {mode === 'bookmarks' && (
        <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#6D1A2B]">
                {showHi ? 'प्रगति एवं बुकमार्क डैशबोर्ड' : 'Progress & Bookmarks Dashboard'}
              </h2>
              <p className="text-xs text-[#5C5346]">
                {showHi
                  ? 'स्थानीय रूप से सहेजा गया (Supabase सिंक हेतु तैयार)'
                  : 'Saved automatically on this device (Supabase-sync ready)'}
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-[#C59B27]/15 border border-[#C59B27]/40 text-[#6D1A2B] text-xs font-extrabold font-mono-num">
              {completedCount}/9 {showHi ? 'अध्याय पूर्ण' : 'Chapters'} ({pctDone}%)
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-[#F3ECE1] overflow-hidden border border-[#E5D9C5]">
            <div
              className="h-full bg-[#6D1A2B] transition-all duration-300"
              style={{ width: `${pctDone}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'पूर्ण अध्याय' : 'Completed Chapters'}
              </p>
              <p className="text-xl font-extrabold text-[#1F5C3A] font-mono-num">
                {completedCount} / 9
              </p>
            </div>
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'बुकमार्क प्रश्न' : 'Bookmarked MCQs'}
              </p>
              <p className="text-xl font-extrabold text-[#C59B27] font-mono-num">
                {progress.bookmarkedMcqIds.length}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 col-span-2 sm:col-span-1">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'सहेजे गए स्कोर' : 'Quiz Attempts'}
              </p>
              <p className="text-xl font-extrabold text-[#6D1A2B] font-mono-num">
                {progress.quizScores.length}
              </p>
            </div>
          </div>

          {progress.quizScores.length > 0 && (
            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold text-[#6D1A2B] flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#C59B27]" />
                {showHi ? 'हाल के क्विज़ स्कोर' : 'Recent Quiz Scores'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {progress.quizScores.slice(0, 4).map((sc) => (
                  <div
                    key={sc.id}
                    className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] px-3 py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-[#1F2421] truncate">
                        {sc.chapterId === 'all'
                          ? showHi
                            ? 'सभी 9 अध्याय'
                            : 'All 9 Chapters'
                          : sc.chapterId === 'pyq'
                            ? 'PYQ Special'
                            : sc.chapterId === 'bookmarks'
                              ? showHi
                                ? 'बुकमार्क'
                                : 'Bookmarks'
                              : `Ch ${sc.chapterId}`}
                        {' · '}
                        {sc.mode === 'exam' ? (showHi ? 'परीक्षा' : 'Exam') : showHi ? 'अभ्यास' : 'Practice'}
                      </p>
                      <p className="text-[11px] text-[#5C5346]">
                        {sc.accuracyPercent}% {showHi ? 'सटीकता' : 'Accuracy'}
                      </p>
                    </div>
                    <span className="font-mono-num font-extrabold text-[#6D1A2B] shrink-0">
                      {sc.scoreMarks}/{sc.totalMarks}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 space-y-3">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-[#5C5346] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              showHi
                ? 'अध्याय, तालिका, प्रश्न या PYQ खोजें...'
                : 'Search chapters, tables, MCQs, or PYQs...'
            }
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] text-sm text-[#1F2421] focus:outline-none focus:border-[#6D1A2B]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedChapter}
            onChange={(e) =>
              setSelectedChapter(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            aria-label="Filter by chapter"
            className="min-h-[44px] px-3 rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] text-xs font-bold text-[#6D1A2B] max-w-full"
          >
            <option value="all">{showHi ? 'सभी 9 अध्याय' : 'All 9 Chapters'}</option>
            {CET_CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>
                Ch {ch.id}: {showHi ? ch.titleHi : ch.titleEn}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyPyqs((v) => !v)}
            className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
              onlyPyqs
                ? 'bg-[#C59B27] border-[#C59B27] text-[#1F2421]'
                : 'bg-[#FDFBF7] border-[#E5D9C5] text-[#6D1A2B] hover:bg-[#F3ECE1]'
            }`}
          >
            {onlyPyqs
              ? showHi
                ? '✓ केवल PYQs'
                : '✓ Only PYQs'
              : showHi
                ? 'केवल PYQs फ़िल्टर'
                : 'Only PYQs'}
          </button>

          {filteredMcqs.length > 0 && (() => {
            const quizSlice = hasProAccess
              ? filteredMcqs.slice(0, 40)
              : filteredMcqs.filter((m) => m.chapterId === 1).slice(0, 40);
            const isQuizLocked = !hasProAccess && quizSlice.length === 0;
            return (
              <button
                type="button"
                onClick={() => {
                  if (isQuizLocked) {
                    const targetCh = selectedChapter === 'all' ? 2 : selectedChapter;
                    onRequireUnlock?.(targetCh);
                    return;
                  }
                  onLaunchCustomQuiz(
                    mode === 'bookmarks'
                      ? 'Bookmarked MCQs Practice'
                      : onlyPyqs
                        ? 'PYQ Special 5-Option Quiz'
                        : hasProAccess
                          ? 'Filtered MCQs Practice'
                          : 'Chapter 1 Free MCQs Practice',
                    mode === 'bookmarks'
                      ? 'बुकमार्क प्रश्न अभ्यास'
                      : onlyPyqs
                        ? 'PYQ विशेष 5-विकल्प क्विज़'
                        : hasProAccess
                          ? 'फ़िल्टर किए गए प्रश्न'
                          : 'अध्याय 1 निःशुल्क अभ्यास',
                    quizSlice,
                    mode === 'bookmarks'
                      ? 'bookmarks'
                      : onlyPyqs
                        ? 'pyq'
                        : hasProAccess
                          ? 'all'
                          : 1,
                    'practice'
                  );
                }}
                className={`min-h-[44px] px-4 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer sm:ml-auto ${
                  isQuizLocked
                    ? 'bg-[#C59B27] hover:bg-[#B45309]'
                    : 'bg-[#6D1A2B] hover:bg-[#541220]'
                }`}
              >
                {isQuizLocked ? (
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Play className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {isQuizLocked
                    ? showHi
                      ? 'अनलॉक कर क्विज़ दें (PRO)'
                      : 'Unlock Quiz (PRO)'
                    : showHi
                      ? `क्विज़ शुरू करें (${quizSlice.length})`
                      : `Launch Quiz (${quizSlice.length})`}
                </span>
              </button>
            );
          })()}
        </div>
      </div>

      {/* Matching Chapters in Search */}
      {matchingChapters.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-[#6D1A2B]">
            {showHi
              ? `संबंधित अध्याय व नोट्स (${matchingChapters.length})`
              : `Matching Chapters & Tables (${matchingChapters.length})`}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchingChapters.map((ch) => {
              const locked = ch.id > 1 && !hasProAccess;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenChapter(ch.id)}
                  className={`min-h-[56px] p-4 rounded-2xl border text-left space-y-1 cursor-pointer min-w-0 ${
                    locked
                      ? 'border-[#C59B27]/60 bg-[#FFFBEB] hover:border-[#B45309]'
                      : 'border-[#E5D9C5] bg-[#FFFFFF] hover:border-[#6D1A2B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#B84A39]">{ch.code}</span>
                    {locked ? (
                      <span className="px-1.5 py-0.5 rounded bg-[#C59B27]/20 text-[#854D0E] text-[10px] font-bold inline-flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> PRO
                      </span>
                    ) : (
                      progress.completedChapterIds.includes(ch.id) && (
                        <CheckCircle2 className="w-4 h-4 text-[#1F5C3A] shrink-0" />
                      )
                    )}
                  </div>
                  <p className="text-sm font-bold text-[#1F2421] break-words whitespace-normal">
                    {showHi ? ch.titleHi : ch.titleEn}
                  </p>
                  <p className="text-xs text-[#5C5346] inline-flex items-center gap-1">
                    {locked ? (
                      <Lock className="w-3.5 h-3.5 text-[#854D0E]" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5 text-[#6D1A2B]" />
                    )}
                    {locked
                      ? showHi
                        ? 'प्रीमियम अनलॉक करें'
                        : 'Unlock Chapter (PRO)'
                      : showHi
                        ? 'नोट्स पढ़ें'
                        : 'Open Chapter Reader'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filtered MCQs List */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold text-[#5C5346]">
          {filteredMcqs.length}{' '}
          {showHi ? '5-विकल्प OMR प्रश्न मिले' : '5-Option OMR MCQs Found'}
        </p>

        {filteredMcqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#E5D9C5] bg-[#FFFFFF] p-8 text-center space-y-2">
            <Bookmark className="w-7 h-7 text-[#C59B27] mx-auto opacity-80" />
            <p className="text-sm font-bold text-[#6D1A2B]">
              {mode === 'bookmarks'
                ? showHi
                  ? 'अभी कोई प्रश्न बुकमार्क नहीं है।'
                  : 'No bookmarked MCQs yet.'
                : showHi
                  ? 'कोई मेल खाने वाला प्रश्न नहीं मिला।'
                  : 'No matching questions found.'}
            </p>
            <p className="text-xs text-[#5C5346]">
              {mode === 'bookmarks'
                ? showHi
                  ? 'क्विज़ अभ्यास के दौरान कठिन प्रश्नों पर बुकमार्क दबाकर यहाँ सहेजें।'
                  : 'Tap the Bookmark button during any quiz to save tricky questions here.'
                : showHi
                  ? 'खोज शब्द बदलकर या "केवल PYQs" हटाकर प्रयास करें।'
                  : 'Try another keyword or clear the chapter/PYQ filter.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredMcqs.slice(0, 50).map((m) => {
              const saved = progress.bookmarkedMcqIds.includes(m.id);
              const isMcqLocked = m.chapterId > 1 && !hasProAccess;
              return (
                <div
                  key={m.id}
                  className={`rounded-2xl border bg-[#FFFFFF] p-4 space-y-2 min-w-0 ${
                    isMcqLocked ? 'border-[#C59B27]/60' : 'border-[#E5D9C5]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-[#6D1A2B]">
                        Ch {m.chapterId}
                      </span>
                      {m.chapterId === 1 ? (
                        <span className="px-2 py-0.5 rounded-md bg-[#1F5C3A]/15 text-[#1F5C3A] text-[10px] font-bold">
                          FREE
                        </span>
                      ) : isMcqLocked ? (
                        <span className="px-2 py-0.5 rounded-md bg-[#C59B27]/20 text-[#854D0E] text-[10px] font-bold inline-flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" /> PRO
                        </span>
                      ) : null}
                      {m.pyqBadge && (
                        <span className="px-2 py-0.5 rounded-md bg-[#C59B27]/15 border border-[#C59B27]/40 text-[#6D1A2B] text-[10px] font-bold">
                          {m.pyqBadge}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(m.id)}
                      className="min-h-[38px] px-2.5 rounded-lg border border-[#E5D9C5] text-xs font-bold text-[#6D1A2B] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          saved ? 'fill-[#C59B27] text-[#C59B27]' : ''
                        }`}
                      />
                      <span>{saved ? (showHi ? 'सहेजा' : 'Saved') : showHi ? 'सहेजें' : 'Save'}</span>
                    </button>
                  </div>
                  <FormattedText
                    content={showHi ? m.questionHi : m.questionEn}
                    className="text-sm font-bold text-[#1F2421]"
                  />
                  {isMcqLocked ? (
                    <button
                      type="button"
                      onClick={() => onRequireUnlock?.(m.chapterId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#C59B27] text-[#854D0E] text-xs font-bold cursor-pointer hover:bg-[#FEF3C7]"
                    >
                      <Lock className="w-3 h-3" />
                      <span>
                        {showHi
                          ? 'उत्तर व व्याख्या देखने हेतु PRO अनलॉक करें'
                          : 'Unlock PRO to view answer & explanation'}
                      </span>
                    </button>
                  ) : (
                    <p className="text-xs text-[#1F5C3A] font-semibold break-words whitespace-normal">
                      {showHi ? 'सही उत्तर: ' : 'Ans: '}
                      <FormattedText
                        inline
                        content={showHi ? m.optionsHi[m.correctIndex] : m.optionsEn[m.correctIndex]}
                      />
                    </p>
                  )}
                </div>
              );
            })}
            {filteredMcqs.length > 50 && (
              <p className="text-xs text-center text-[#5C5346] py-2">
                {showHi
                  ? `शीर्ष 50 प्रश्न दिखाए गए हैं (कुल ${filteredMcqs.length})। अधिक सटीक परिणाम के लिए खोज शब्द या अध्याय चुनें।`
                  : `Showing first 50 of ${filteredMcqs.length} results. Narrow with a chapter or search term.`}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

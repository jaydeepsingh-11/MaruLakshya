import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Grid3X3,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { CetLangView, CetMcq, CetQuizScoreRecord } from '../../data/cetStudy';
import { FormattedText } from '../ui/FormattedText';

interface CetOmrQuizEngineProps {
  titleEn: string;
  titleHi: string;
  chapterId: number | 'all' | 'pyq' | 'bookmarks';
  mcqs: CetMcq[];
  initialMode: 'practice' | 'exam';
  langView: CetLangView;
  bookmarkedIds: string[];
  onToggleBookmark: (mcqId: string) => void;
  onSaveScore: (record: CetQuizScoreRecord) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const CetOmrQuizEngine: React.FC<CetOmrQuizEngineProps> = ({
  titleEn,
  titleHi,
  chapterId,
  mcqs,
  initialMode,
  langView,
  bookmarkedIds,
  onToggleBookmark,
  onSaveScore,
  onExit,
}) => {
  const showHi = langView === 'hi' || langView === 'both';
  const showEn = langView === 'en' || langView === 'both';

  const [mode, setMode] = useState<'practice' | 'exam'>(initialMode);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showPalette, setShowPalette] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showBlankWarning, setShowBlankWarning] = useState(false);

  // 1.2 min/Q + 10 min OMR 5th-option verification buffer in Exam Mode
  const initialSeconds = useMemo(
    () => Math.max(5 * 60, Math.round(mcqs.length * 72 + 600)),
    [mcqs.length]
  );
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, submitted]);

  const currentMcq = mcqs[currentIdx];

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unattemptedE = 0;
    let blankUnmarked = 0;

    mcqs.forEach((q) => {
      const sel = answers[q.id];
      if (sel === undefined) {
        blankUnmarked += 1;
      } else if (sel === 4) {
        unattemptedE += 1;
      } else if (sel === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const totalMarks = mcqs.length * 2;
    // Rajasthan CET 2026 rule: +2 correct, -1/3 of 2 = -0.667 wrong, 0 Option E
    const scoreMarks = Number((correct * 2 - wrong * (2 / 3)).toFixed(2));
    const attemptedCount = correct + wrong;
    const accuracyPercent =
      attemptedCount > 0 ? Number(((correct / attemptedCount) * 100).toFixed(1)) : 0;
    const blankPercent = mcqs.length > 0 ? (blankUnmarked / mcqs.length) * 100 : 0;
    const disqualifiedByBlankRule = blankPercent > 10;

    return {
      correct,
      wrong,
      unattemptedE,
      blankUnmarked,
      totalMarks,
      scoreMarks,
      accuracyPercent,
      blankPercent,
      disqualifiedByBlankRule,
    };
  }, [answers, mcqs]);

  const finalizeSubmit = () => {
    setShowBlankWarning(false);
    setSubmitted(true);
    onSaveScore({
      id: `cet-quiz-${Date.now()}`,
      chapterId,
      mode,
      scoreMarks: stats.scoreMarks,
      totalMarks: stats.totalMarks,
      correct: stats.correct,
      wrong: stats.wrong,
      unattemptedE: stats.unattemptedE,
      blankUnmarked: stats.blankUnmarked,
      accuracyPercent: stats.accuracyPercent,
      disqualifiedByBlankRule: stats.disqualifiedByBlankRule,
      completedAt: new Date().toISOString(),
    });
  };

  const handleRequestSubmit = () => {
    if (mode === 'exam' && stats.blankUnmarked > 0) {
      setShowBlankWarning(true);
      return;
    }
    finalizeSubmit();
  };

  const handleSelectOption = (mcqId: string, optIdx: number) => {
    if (submitted) return;
    if (mode === 'practice' && answers[mcqId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [mcqId]: optIdx }));
  };

  const handleMarkAllBlankAsE = () => {
    const next = { ...answers };
    mcqs.forEach((q) => {
      if (next[q.id] === undefined) next[q.id] = 4;
    });
    setAnswers(next);
    setShowBlankWarning(false);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    setShowBlankWarning(false);
    setSecondsLeft(initialSeconds);
  };

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return h > 0
      ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (mcqs.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-6 text-center space-y-3">
        <p className="text-sm font-bold text-[#6D1A2B]">
          {showHi ? 'इस सूची में कोई प्रश्न उपलब्ध नहीं है।' : 'No questions available in this set.'}
        </p>
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6D1A2B] text-white text-sm font-bold cursor-pointer"
        >
          {showHi ? 'वापस जाएं' : 'Go Back'}
        </button>
      </div>
    );
  }

  // Submitted Scorecard & Review Screen
  if (submitted) {
    return (
      <div className="w-full max-w-full min-w-0 space-y-5">
        <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#B84A39]">
                {mode === 'exam'
                  ? showHi
                    ? 'OMR परीक्षा परिणाम (नेगेटिव मार्किंग: 1/3)'
                    : 'OMR Exam Scorecard (1/3 Negative Marking)'
                  : showHi
                    ? 'अभ्यास सत्र सारांश'
                    : 'Practice Summary'}
              </p>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#1F2421] break-words whitespace-normal">
                {showHi ? titleHi : titleEn}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E5D9C5] bg-[#F3ECE1] text-[#6D1A2B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{showHi ? 'पुनः प्रयास करें' : 'Retry'}</span>
            </button>
          </div>

          {stats.disqualifiedByBlankRule && (
            <div className="rounded-xl border border-[#B84A39] bg-[#B84A39]/10 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#6D1A2B]">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#B84A39]" />
              <div className="space-y-0.5 break-words whitespace-normal">
                <p className="font-bold">
                  {showHi
                    ? 'चेतावनी: 10% से अधिक प्रश्न खाली छोड़ने पर अयोग्यता नियम!'
                    : 'Disqualification Alert: >10% Questions Left Completely Blank!'}
                </p>
                <p>
                  {showHi
                    ? `आपने ${stats.blankUnmarked} प्रश्न (${stats.blankPercent.toFixed(1)}%) बिना विकल्प (E) भरे खाली छोड़े। वास्तविक RSSB परीक्षा में >10% खाली छोड़ने पर अयोग्य घोषित किया जाता है।`
                    : `You left ${stats.blankUnmarked} questions (${stats.blankPercent.toFixed(1)}%) blank without bubbling Option (E). Real RSSB rules disqualify candidates exceeding 10% blank items.`}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 text-center">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'कुल अंक' : 'Final Score'}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#6D1A2B] font-mono-num">
                {stats.scoreMarks}/{stats.totalMarks}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 text-center">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'सही / गलत' : 'Right / Wrong'}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold font-mono-num">
                <span className="text-[#1F5C3A]">{stats.correct}</span>
                <span className="text-[#5C5346]"> / </span>
                <span className="text-[#B84A39]">{stats.wrong}</span>
              </p>
            </div>
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 text-center">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'सटीकता' : 'Accuracy'}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#C59B27] font-mono-num">
                {stats.accuracyPercent}%
              </p>
            </div>
            <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 text-center">
              <p className="text-[11px] font-bold text-[#5C5346]">
                {showHi ? 'विकल्प E / खाली' : 'Opt E / Blank'}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold text-[#1F2421] font-mono-num">
                {stats.unattemptedE} / {stats.blankUnmarked}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Bilingual Solutions */}
        <div className="space-y-3">
          {mcqs.map((q, idx) => {
            const sel = answers[q.id];
            const isCorrect = sel === q.correctIndex;
            const isE = sel === 4;
            const isSaved = bookmarkedIds.includes(q.id);

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 space-y-2.5 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-[#6D1A2B] font-mono-num">
                      Q{idx + 1}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        sel === undefined
                          ? 'bg-[#B84A39]/15 text-[#B84A39]'
                          : isE
                            ? 'bg-[#C59B27]/20 text-[#6D1A2B]'
                            : isCorrect
                              ? 'bg-[#1F5C3A]/15 text-[#1F5C3A]'
                              : 'bg-[#B84A39]/15 text-[#B84A39]'
                      }`}
                    >
                      {sel === undefined
                        ? showHi
                          ? 'खाली (E नहीं भरा)'
                          : 'Blank'
                        : isE
                          ? showHi
                            ? 'विकल्प (E) अनुत्तरित'
                            : 'Option (E)'
                          : isCorrect
                            ? showHi
                              ? 'सही (+2)'
                              : 'Correct (+2)'
                            : showHi
                              ? 'गलत (-0.67)'
                              : 'Wrong (-0.67)'}
                    </span>
                    {q.pyqBadge && (
                      <span className="px-2 py-0.5 rounded-md bg-[#F3ECE1] border border-[#E5D9C5] text-[#6D1A2B] text-[10px] font-bold">
                        {q.pyqBadge}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    className="min-h-[38px] px-2.5 rounded-lg border border-[#E5D9C5] text-xs font-bold text-[#6D1A2B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#C59B27] text-[#C59B27]' : ''}`}
                    />
                    <span>{isSaved ? (showHi ? 'सहेजा' : 'Saved') : showHi ? 'सहेजें' : 'Save'}</span>
                  </button>
                </div>

                <FormattedText
                  content={showHi ? q.questionHi : q.questionEn}
                  className="text-sm font-bold text-[#1F2421]"
                />
                {showHi && showEn && (
                  <FormattedText
                    content={q.questionEn}
                    className="text-xs text-[#5C5346]"
                  />
                )}

                <div className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 text-xs sm:text-sm space-y-1.5">
                  <p className="font-bold text-[#1F5C3A] break-words whitespace-normal">
                    {showHi ? 'सही उत्तर: ' : 'Correct Answer: '}({OPTION_LETTERS[q.correctIndex]}){' '}
                    <FormattedText
                      inline
                      content={showHi ? q.optionsHi[q.correctIndex] : q.optionsEn[q.correctIndex]}
                    />
                  </p>
                  <FormattedText
                    content={showHi ? q.explanationHi : q.explanationEn}
                    className="text-[#1F2421]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onExit}
          className="w-full min-h-[46px] rounded-xl bg-[#6D1A2B] text-white text-sm font-bold cursor-pointer"
        >
          {showHi ? 'स्टडी हब पर लौटें' : 'Back to Study Hub'}
        </button>
      </div>
    );
  }

  const selectedOpt = answers[currentMcq.id];
  const isAnswered = selectedOpt !== undefined;
  const isBookmarked = bookmarkedIds.includes(currentMcq.id);

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      {/* Quiz Top Bar */}
      <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] text-[#6D1A2B] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Exit quiz"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#6D1A2B] truncate">
              {showHi ? titleHi : titleEn}
            </p>
            <p className="text-[11px] text-[#5C5346] font-mono-num">
              Q {currentIdx + 1} / {mcqs.length}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Toggle */}
          <div className="inline-flex p-0.5 rounded-xl border border-[#E5D9C5] bg-[#F8F4EC]">
            <button
              type="button"
              onClick={() => setMode('practice')}
              className={`min-h-[38px] px-2.5 text-xs font-bold rounded-lg cursor-pointer ${
                mode === 'practice' ? 'bg-[#6D1A2B] text-white' : 'text-[#5C5346]'
              }`}
            >
              {showHi ? 'अभ्यास' : 'Practice'}
            </button>
            <button
              type="button"
              onClick={() => setMode('exam')}
              className={`min-h-[38px] px-2.5 text-xs font-bold rounded-lg cursor-pointer ${
                mode === 'exam' ? 'bg-[#B84A39] text-white' : 'text-[#5C5346]'
              }`}
            >
              {showHi ? 'परीक्षा' : 'Exam'}
            </button>
          </div>

          {mode === 'exam' && (
            <span className="min-h-[40px] px-3 rounded-xl border border-[#C59B27]/50 bg-[#F3ECE1] text-[#6D1A2B] text-xs font-bold font-mono-num inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              {formatTimer(secondsLeft)}
            </span>
          )}

          <button
            type="button"
            onClick={() => setShowPalette((p) => !p)}
            className="min-h-[44px] px-3 rounded-xl border border-[#E5D9C5] bg-[#F3ECE1] text-[#6D1A2B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Grid3X3 className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{showHi ? 'पैलेट' : 'Palette'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Question Palette */}
      {showPalette && (
        <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-[#5C5346]">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-[#1F5C3A]" /> {showHi ? 'उत्तर A–D' : 'A–D Marked'}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-[#C59B27]" /> {showHi ? 'विकल्प E' : 'Option E'}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-[#F3ECE1] border border-[#E5D9C5]" />{' '}
              {showHi ? 'खाली' : 'Blank'} ({stats.blankUnmarked})
            </span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
            {mcqs.map((q, i) => {
              const ans = answers[q.id];
              const isCurrent = i === currentIdx;
              const cls =
                ans === 4
                  ? 'bg-[#C59B27] text-white border-[#C59B27]'
                  : ans !== undefined
                    ? 'bg-[#1F5C3A] text-white border-[#1F5C3A]'
                    : 'bg-[#F3ECE1] text-[#1F2421] border-[#E5D9C5]';
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(i);
                    setShowPalette(false);
                  }}
                  className={`min-h-[44px] rounded-xl border text-xs font-bold font-mono-num cursor-pointer ${cls} ${
                    isCurrent ? 'ring-2 ring-[#6D1A2B] ring-offset-1' : ''
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Question Card */}
      <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 sm:p-6 space-y-5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#6D1A2B] text-white text-xs font-bold font-mono-num">
              Q{currentIdx + 1}
            </span>
            {currentMcq.pyqBadge && (
              <span className="px-2.5 py-1 rounded-lg bg-[#C59B27]/15 border border-[#C59B27]/45 text-[#6D1A2B] text-[11px] font-bold">
                {currentMcq.pyqBadge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(currentMcq.id)}
            className="min-h-[44px] px-3 rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-[#6D1A2B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Bookmark
              className={`w-4 h-4 shrink-0 ${
                isBookmarked ? 'fill-[#C59B27] text-[#C59B27]' : ''
              }`}
            />
            <span>
              {isBookmarked
                ? showHi
                  ? 'बुकमार्क'
                  : 'Bookmarked'
                : showHi
                  ? 'बुकमार्क करें'
                  : 'Bookmark'}
            </span>
          </button>
        </div>

        {/* Question Stem */}
        <div className="space-y-1.5">
          {showHi && (
            <FormattedText
              content={currentMcq.questionHi}
              className="text-base sm:text-lg font-bold text-[#1F2421]"
            />
          )}
          {showEn && (
            <FormattedText
              content={currentMcq.questionEn}
              className={
                showHi
                  ? 'text-sm font-medium text-[#5C5346]'
                  : 'text-base sm:text-lg font-bold text-[#1F2421]'
              }
            />
          )}
        </div>

        {/* Mandatory 5-Option OMR Bubble List (A–E) */}
        <div className="space-y-2.5">
          {OPTION_LETTERS.map((letter, optIdx) => {
            const isSelected = selectedOpt === optIdx;
            const isOptionE = optIdx === 4;
            const isCorrectOpt = optIdx === currentMcq.correctIndex;

            let rowClass =
              'border-[#E5D9C5] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-[#1F2421]';
            let bubbleClass = 'border-[#6D1A2B] text-[#6D1A2B] bg-[#FFFFFF]';

            if (mode === 'practice' && isAnswered) {
              if (isCorrectOpt) {
                rowClass = 'border-[#1F5C3A] bg-[#1F5C3A]/10 text-[#1F2421]';
                bubbleClass = 'border-[#1F5C3A] bg-[#1F5C3A] text-white';
              } else if (isSelected && !isOptionE) {
                rowClass = 'border-[#B84A39] bg-[#B84A39]/10 text-[#1F2421]';
                bubbleClass = 'border-[#B84A39] bg-[#B84A39] text-white';
              } else if (isSelected && isOptionE) {
                rowClass = 'border-[#C59B27] bg-[#C59B27]/15 text-[#1F2421]';
                bubbleClass = 'border-[#C59B27] bg-[#C59B27] text-white';
              }
            } else if (isSelected) {
              rowClass = isOptionE
                ? 'border-[#C59B27] bg-[#C59B27]/15 text-[#1F2421]'
                : 'border-[#6D1A2B] bg-[#6D1A2B]/8 text-[#1F2421]';
              bubbleClass = isOptionE
                ? 'border-[#C59B27] bg-[#C59B27] text-white'
                : 'border-[#6D1A2B] bg-[#6D1A2B] text-white';
            }

            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleSelectOption(currentMcq.id, optIdx)}
                className={`w-full min-h-[52px] p-3 rounded-xl border-2 text-left flex items-center gap-3 transition-colors cursor-pointer min-w-0 ${rowClass}`}
              >
                <span
                  className={`w-11 h-11 rounded-full border-2 font-mono-num text-sm font-extrabold flex items-center justify-center shrink-0 transition-colors ${bubbleClass}`}
                >
                  {letter}
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  {showHi && (
                    <div
                      className={`text-sm sm:text-base leading-snug break-words whitespace-normal ${
                        isOptionE ? 'font-bold text-[#6D1A2B]' : 'font-semibold text-[#1F2421]'
                      }`}
                    >
                      <FormattedText inline content={currentMcq.optionsHi[optIdx]} />
                    </div>
                  )}
                  {showEn && (!showHi || currentMcq.optionsEn[optIdx] !== currentMcq.optionsHi[optIdx]) && (
                    <div
                      className={
                        showHi
                          ? 'text-xs text-[#5C5346] leading-snug break-words whitespace-normal'
                          : `text-sm sm:text-base leading-snug break-words whitespace-normal ${
                              isOptionE ? 'font-bold text-[#6D1A2B]' : 'font-semibold text-[#1F2421]'
                            }`
                      }
                    >
                      <FormattedText inline content={currentMcq.optionsEn[optIdx]} />
                    </div>
                  )}
                </div>
                {mode === 'practice' && isAnswered && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-[#1F5C3A] shrink-0" />
                )}
                {mode === 'practice' && isAnswered && isSelected && !isCorrectOpt && !isOptionE && (
                  <XCircle className="w-5 h-5 text-[#B84A39] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Practice Explanation */}
        {mode === 'practice' && isAnswered && (
          <div className="rounded-xl border border-[#C59B27]/50 bg-[#F3ECE1] p-4 space-y-1.5">
            <p className="text-xs font-extrabold text-[#6D1A2B]">
              {selectedOpt === currentMcq.correctIndex
                ? showHi
                  ? '✓ सही उत्तर! व्याख्या:'
                  : '✓ Correct! Explanation:'
                : selectedOpt === 4
                  ? showHi
                    ? 'विकल्प (E) चयनित — कोई नेगेटिव अंक नहीं। सही उत्तर देखें:'
                    : 'Option (E) selected — No negative mark. Review explanation:'
                  : showHi
                    ? `✗ गलत उत्तर। सही विकल्प (${OPTION_LETTERS[currentMcq.correctIndex]}) है:`
                    : `✗ Incorrect. Correct option is (${OPTION_LETTERS[currentMcq.correctIndex]}):`}
            </p>
            {showHi && (
              <FormattedText
                content={currentMcq.explanationHi}
                className="text-sm text-[#1F2421]"
              />
            )}
            {showEn && (
              <FormattedText
                content={currentMcq.explanationEn}
                className="text-xs sm:text-sm text-[#5C5346]"
              />
            )}
          </div>
        )}

        {/* Bottom Prev / Next / Submit Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#E5D9C5]">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="min-h-[44px] px-4 rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] disabled:opacity-40 text-[#6D1A2B] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{showHi ? 'पिछला' : 'Prev'}</span>
          </button>

          <button
            type="button"
            onClick={handleRequestSubmit}
            className="min-h-[44px] px-4 rounded-xl bg-[#B84A39] hover:bg-[#9C3B2C] text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            {showHi ? 'सबमिट करें' : 'Submit Quiz'}
          </button>

          <button
            type="button"
            disabled={currentIdx >= mcqs.length - 1}
            onClick={() => setCurrentIdx((i) => Math.min(mcqs.length - 1, i + 1))}
            className="min-h-[44px] px-4 rounded-xl bg-[#6D1A2B] hover:bg-[#541220] disabled:opacity-40 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{showHi ? 'अगला' : 'Next'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* Mandatory 5th Option (E) Warning Dialog */}
      {showBlankWarning && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/65 backdrop-blur-xs p-4"
          role="alertdialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border-2 border-[#C59B27] bg-[#FDFBF7] p-5 space-y-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#B84A39] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-[#6D1A2B]">
                  {showHi
                    ? '5वां विकल्प (E) अनिवार्य चेतावनी'
                    : 'Mandatory 5th Option (E) Warning'}
                </h3>
                <p className="text-sm text-[#1F2421] leading-relaxed break-words whitespace-normal">
                  {showHi
                    ? `आपके ${stats.blankUnmarked} प्रश्न (${stats.blankPercent.toFixed(1)}%) पूरी तरह खाली हैं। RSSB नियम के अनुसार 10% से अधिक खाली छोड़ने पर अयोग्यता होती है।`
                    : `You have ${stats.blankUnmarked} blank questions (${stats.blankPercent.toFixed(1)}%). Leaving >10% unmarked causes disqualification under RSSB rules.`}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleMarkAllBlankAsE}
                className="min-h-[44px] w-full rounded-xl bg-[#C59B27] hover:bg-[#AE861E] text-[#1F2421] text-sm font-extrabold cursor-pointer"
              >
                {showHi
                  ? 'सभी खाली प्रश्नों में विकल्प (E) भरें'
                  : 'Auto-Fill Option (E) for Blank Items'}
              </button>
              <button
                type="button"
                onClick={finalizeSubmit}
                className="min-h-[44px] w-full rounded-xl bg-[#6D1A2B] text-white text-sm font-bold cursor-pointer"
              >
                {showHi ? 'फिर भी सबमिट करें' : 'Submit Anyway'}
              </button>
              <button
                type="button"
                onClick={() => setShowBlankWarning(false)}
                className="min-h-[44px] w-full rounded-xl border border-[#E5D9C5] bg-[#FFFFFF] text-[#5C5346] text-sm font-bold cursor-pointer"
              >
                {showHi ? 'वापस लौटें' : 'Return to Quiz'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

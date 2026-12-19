import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Grid,
  Languages,
  Monitor,
  Play,
  RotateCcw,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import {
  ExamAttemptMode,
  LanguageMode,
  MockTestItem,
  MockTestSection,
  PaperLanguageMode,
  QuestionItem,
} from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { FormattedText } from '../ui/FormattedText';

interface CbtTestModalProps {
  test: MockTestItem | null;
  questions: QuestionItem[];
  examMode?: ExamAttemptMode;
  initialLanguage?: LanguageMode;
  isGuest?: boolean;
  onClose: () => void;
  onCompleteTest?: (result: {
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
    missedQuestionIds: string[];
  }) => void;
  onPromptRegister?: () => void;
}

const OPTION_E_INDEX = 4;

type ExamPhase = 'instructions' | 'live' | 'result';

interface ResolvedSection {
  id: string;
  title: string;
  titleHi: string;
  languageMode: PaperLanguageMode;
  plannedCount: number;
  questionIndices: number[];
}

function formatNumber(val: number): string {
  return Number.isInteger(val) ? String(val) : val.toFixed(2).replace(/\.?0+$/, '');
}

function formatTimer(secs: number): string {
  const hrs = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  const rem = secs % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function getEffectiveLanguageMode(
  testMode: PaperLanguageMode | undefined,
  sectionMode: PaperLanguageMode | undefined,
  questionMode: PaperLanguageMode | undefined
): PaperLanguageMode {
  if (sectionMode === 'hindi_only' || sectionMode === 'english_only') return sectionMode;
  if (questionMode === 'hindi_only' || questionMode === 'english_only') return questionMode;
  if (testMode === 'hindi_only' || testMode === 'english_only') return testMode;
  return 'bilingual';
}

export const CbtTestModal: React.FC<CbtTestModalProps> = ({
  test,
  questions,
  examMode = 'OMR',
  initialLanguage = 'en',
  isGuest = false,
  onClose,
  onCompleteTest,
  onPromptRegister,
}) => {
  const { lang: globalLang } = useLanguage();
  const [phase, setPhase] = useState<ExamPhase>('instructions');
  const [instructionsAccepted, setInstructionsAccepted] = useState(false);
  const [bilingualDisplay, setBilingualDisplay] = useState<'both' | 'hi' | 'en'>('both');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visited, setVisited] = useState<Record<number, boolean>>({ 0: true });
  // 0..3 = A..D, 4 = Option E (OMR 5th option)
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [showOptionEWarning, setShowOptionEWarning] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'unattempted' | 'correct'>('all');
  const autoSubmittedRef = useRef(false);

  const uiLang: LanguageMode = globalLang || initialLanguage;
  const isUiHi = uiLang === 'hi';

  // Exact mapped questions (never silently dropped)
  const testQuestions = useMemo(() => {
    if (!test) return [];
    const mapped = test.questionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is QuestionItem => Boolean(q));
    if (mapped.length > 0) return mapped;
    return questions.filter((q) => q.examCode === test.examCode).slice(0, test.questionsCount || 10);
  }, [test, questions]);

  // Blueprint config with accurate fallbacks
  const hasFifthOptionE = test
    ? typeof test.hasFifthOptionE === 'boolean'
      ? test.hasFifthOptionE
      : examMode === 'OMR'
    : true;
  const blankPenaltyEnabled = Boolean(
    test && hasFifthOptionE && test.blankPenaltyEnabled !== false
  );
  const testLanguageMode: PaperLanguageMode = test?.languageMode || 'bilingual';
  const marksPerCorrect = useMemo(() => {
    if (!test) return 1;
    if (typeof test.marksPerCorrect === 'number' && test.marksPerCorrect > 0) {
      return test.marksPerCorrect;
    }
    const denom = Math.max(1, test.questionsCount || testQuestions.length || 1);
    return Number((test.totalMarks / denom).toFixed(2)) || 1;
  }, [test, testQuestions.length]);

  const negativeMarking = useMemo(() => {
    if (!test) return 0;
    if (typeof test.negativeMarking === 'number' && test.negativeMarking >= 0) {
      return test.negativeMarking;
    }
    return 0;
  }, [test]);

  const totalTimerMinutes = useMemo(() => {
    if (!test) return 60;
    return hasFifthOptionE ? test.durationMinutes + 10 : test.durationMinutes;
  }, [test, hasFifthOptionE]);

  const paperTotalMarks = useMemo(() => {
    if (!test) return 0;
    return Number((testQuestions.length * marksPerCorrect).toFixed(2));
  }, [test, testQuestions.length, marksPerCorrect]);

  // Partition questions into configured sections cleanly
  const resolvedSections = useMemo<ResolvedSection[]>(() => {
    if (!test || testQuestions.length === 0) return [];
    const configured: MockTestSection[] =
      Array.isArray(test.sections) && test.sections.length > 0 ? test.sections : [];

    if (configured.length === 0) {
      return [
        {
          id: 'all',
          title: 'All Questions',
          titleHi: 'सभी प्रश्न',
          languageMode: testLanguageMode,
          plannedCount: test.questionsCount || testQuestions.length,
          questionIndices: testQuestions.map((_, i) => i),
        },
      ];
    }

    const buckets = configured.map((sec) => ({
      id: sec.id,
      title: sec.title,
      titleHi: sec.titleHi || sec.title,
      languageMode: sec.languageMode || testLanguageMode,
      plannedCount: sec.questionCount,
      questionIndices: [] as number[],
    }));

    const unassigned: number[] = [];
    testQuestions.forEach((q, idx) => {
      const exactIdx = q.sectionId ? buckets.findIndex((b) => b.id === q.sectionId) : -1;
      if (exactIdx >= 0) {
        buckets[exactIdx].questionIndices.push(idx);
        return;
      }
      const subjLower = q.subject.toLowerCase();
      const subjIdx = buckets.findIndex(
        (b) =>
          b.title.toLowerCase().includes(subjLower.split(' ')[0]) ||
          subjLower.includes(b.title.toLowerCase().split(' ')[0])
      );
      if (subjIdx >= 0 && q.subject.length > 2) {
        buckets[subjIdx].questionIndices.push(idx);
        return;
      }
      unassigned.push(idx);
    });

    if (unassigned.length > 0) {
      // Distribute remaining questions proportionally across sections
      const totalPlanned = Math.max(
        1,
        buckets.reduce((acc, b) => acc + Math.max(1, b.plannedCount), 0)
      );
      let cursor = 0;
      buckets.forEach((bucket, bIdx) => {
        if (cursor >= unassigned.length) return;
        const share =
          bIdx === buckets.length - 1
            ? unassigned.length - cursor
            : Math.max(1, Math.round((Math.max(1, bucket.plannedCount) / totalPlanned) * unassigned.length));
        const slice = unassigned.slice(cursor, cursor + share);
        bucket.questionIndices.push(...slice);
        cursor += slice.length;
      });
    }

    return buckets.map((b) => ({
      ...b,
      questionIndices: b.questionIndices.sort((a, z) => a - z),
    }));
  }, [test, testQuestions, testLanguageMode]);

  const activeSection = useMemo(() => {
    return (
      resolvedSections.find((sec) => sec.questionIndices.includes(currentIdx)) ||
      resolvedSections[0]
    );
  }, [resolvedSections, currentIdx]);

  // Reset modal cleanly when a new test opens
  useEffect(() => {
    if (test) {
      setPhase('instructions');
      setInstructionsAccepted(false);
      setBilingualDisplay('both');
      setCurrentIdx(0);
      setVisited({ 0: true });
      setAnswers({});
      setMarked({});
      setSecondsLeft(totalTimerMinutes * 60);
      setShowOptionEWarning(false);
      setShowMobilePalette(false);
      setReviewFilter('all');
      autoSubmittedRef.current = false;
    }
  }, [test, totalTimerMinutes]);

  const computeScoreReport = useCallback(() => {
    let correct = 0;
    let wrong = 0;
    let optionECount = 0;
    let blankUnattempted = 0;
    const missedQuestionIds: string[] = [];

    const sectionStats = resolvedSections.map((sec) => ({
      id: sec.id,
      title: sec.title,
      titleHi: sec.titleHi,
      total: sec.questionIndices.length,
      correct: 0,
      wrong: 0,
      optionE: 0,
      blank: 0,
      netScore: 0,
    }));

    testQuestions.forEach((q, idx) => {
      const picked = answers[idx];
      const secStat = sectionStats.find((s) =>
        resolvedSections.find((rs) => rs.id === s.id)?.questionIndices.includes(idx)
      );

      if (picked === undefined) {
        blankUnattempted += 1;
        missedQuestionIds.push(q.id);
        if (secStat) secStat.blank += 1;
      } else if (picked === OPTION_E_INDEX) {
        optionECount += 1;
        if (secStat) secStat.optionE += 1;
      } else if (picked === q.correctIndex) {
        correct += 1;
        if (secStat) secStat.correct += 1;
      } else {
        wrong += 1;
        missedQuestionIds.push(q.id);
        if (secStat) secStat.wrong += 1;
      }
    });

    const blankPenalizedCount = blankPenaltyEnabled ? blankUnattempted : 0;
    const positiveMarks = Number((correct * marksPerCorrect).toFixed(2));
    const wrongDeduction = Number((wrong * negativeMarking).toFixed(2));
    const blankDeduction = Number((blankPenalizedCount * negativeMarking).toFixed(2));
    const negativeDeduction = Number((wrongDeduction + blankDeduction).toFixed(2));
    const netScore = Number((positiveMarks - negativeDeduction).toFixed(2));
    const attemptedAD = correct + wrong;
    const accuracy =
      attemptedAD > 0 ? Number(((correct / attemptedAD) * 100).toFixed(1)) : 0;
    const scorePercent =
      paperTotalMarks > 0
        ? Math.max(0, Math.min(100, Math.round((netScore / paperTotalMarks) * 100)))
        : 0;

    sectionStats.forEach((st) => {
      const secPos = st.correct * marksPerCorrect;
      const secNeg =
        st.wrong * negativeMarking +
        (blankPenaltyEnabled ? st.blank * negativeMarking : 0);
      st.netScore = Number((secPos - secNeg).toFixed(2));
    });

    return {
      correct,
      wrong,
      optionECount,
      blankUnattempted,
      unattempted: optionECount + blankUnattempted,
      attemptedAD,
      positiveMarks,
      wrongDeduction,
      blankDeduction,
      negativeDeduction,
      netScore,
      accuracy,
      scorePercent,
      missedQuestionIds,
      sectionStats,
    };
  }, [
    answers,
    blankPenaltyEnabled,
    marksPerCorrect,
    negativeMarking,
    paperTotalMarks,
    resolvedSections,
    testQuestions,
  ]);

  const finalizeSubmit = useCallback(() => {
    if (!test) return;
    setShowOptionEWarning(false);
    setShowMobilePalette(false);
    setPhase('result');
    const report = computeScoreReport();
    onCompleteTest?.({
      testId: test.id,
      examCode: test.examCode,
      mode: hasFifthOptionE ? 'OMR' : 'CBT',
      scorePercent: report.scorePercent,
      correct: report.correct,
      wrong: report.wrong,
      optionECount: report.optionECount,
      unattempted: report.blankUnattempted,
      total: testQuestions.length,
      totalMarks: paperTotalMarks,
      positiveMarks: report.positiveMarks,
      negativeDeduction: report.negativeDeduction,
      netScore: report.netScore,
      accuracy: report.accuracy,
      missedQuestionIds: report.missedQuestionIds,
    });
  }, [computeScoreReport, hasFifthOptionE, onCompleteTest, paperTotalMarks, test, testQuestions.length]);

  // Live Countdown Timer with STRICT Auto-Submit at 00:00
  useEffect(() => {
    if (!test || phase !== 'live') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            window.setTimeout(() => finalizeSubmit(), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [test, phase, finalizeSubmit]);

  if (!test || testQuestions.length === 0) return null;

  const currentQuestion = testQuestions[currentIdx];
  const effectiveLangMode = getEffectiveLanguageMode(
    testLanguageMode,
    activeSection?.languageMode,
    currentQuestion?.languageMode
  );

  // Palette Counts (5 states)
  const paletteStats = testQuestions.reduce(
    (acc, _, idx) => {
      const hasAns = answers[idx] !== undefined;
      const isMark = Boolean(marked[idx]);
      const isVis = Boolean(visited[idx]);
      if (hasAns && isMark) acc.answeredAndMarked += 1;
      else if (hasAns) acc.answered += 1;
      else if (isMark) acc.marked += 1;
      else if (isVis) acc.notAnswered += 1;
      else acc.notVisited += 1;
      return acc;
    },
    { answered: 0, notAnswered: 0, marked: 0, answeredAndMarked: 0, notVisited: 0 }
  );

  const blankRowsCount = testQuestions.reduce(
    (acc, _, idx) => (answers[idx] === undefined ? acc + 1 : acc),
    0
  );

  const goToQuestion = (nextIdx: number) => {
    const safeIdx = Math.max(0, Math.min(testQuestions.length - 1, nextIdx));
    setCurrentIdx(safeIdx);
    setVisited((prev) => ({ ...prev, [safeIdx]: true }));
  };

  const handleSelectAnswer = (qIdx: number, optIndex: number) => {
    if (phase !== 'live') return;
    setAnswers((prev) => {
      if (hasFifthOptionE && prev[qIdx] === optIndex) {
        const next = { ...prev };
        delete next[qIdx];
        return next;
      }
      return { ...prev, [qIdx]: optIndex };
    });
  };

  const handleClearResponse = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentIdx];
      return next;
    });
    setMarked((prev) => {
      const next = { ...prev };
      delete next[currentIdx];
      return next;
    });
  };

  const handleSaveAndNext = () => {
    if (currentIdx < testQuestions.length - 1) {
      goToQuestion(currentIdx + 1);
    } else {
      handleSubmitClick();
    }
  };

  const handleMarkAndNext = () => {
    setMarked((prev) => ({ ...prev, [currentIdx]: true }));
    if (currentIdx < testQuestions.length - 1) {
      goToQuestion(currentIdx + 1);
    }
  };

  const handleSubmitClick = () => {
    if (hasFifthOptionE && blankRowsCount > 0) {
      setShowOptionEWarning(true);
      return;
    }
    finalizeSubmit();
  };

  const handleRestart = () => {
    setPhase('instructions');
    setInstructionsAccepted(false);
    setCurrentIdx(0);
    setVisited({ 0: true });
    setAnswers({});
    setMarked({});
    setSecondsLeft(totalTimerMinutes * 60);
    setShowOptionEWarning(false);
    setShowMobilePalette(false);
    autoSubmittedRef.current = false;
  };

  const getPaletteTileClass = (idx: number) => {
    const hasAns = answers[idx] !== undefined;
    const isOptE = answers[idx] === OPTION_E_INDEX;
    const isMark = Boolean(marked[idx]);
    const isVis = Boolean(visited[idx]);
    const isActive = idx === currentIdx;

    let base = 'bg-[#FAF3E8] border-[#C89F72]/50 text-[#5C3A28]'; // Not Visited
    if (hasAns && isMark) {
      base = 'bg-[#6D28D9] border-[#5B21B6] text-white'; // Answered & Marked
    } else if (isMark) {
      base = 'bg-[#7C3AED] border-[#6D28D9] text-white'; // Marked for Review
    } else if (isOptE) {
      base = 'bg-[#475569] border-[#334155] text-white'; // Option E Unattempted
    } else if (hasAns) {
      base = 'bg-[#15803D] border-[#166534] text-white'; // Answered
    } else if (isVis) {
      base = 'bg-[#DC2626] border-[#B91C1C] text-white'; // Not Answered
    }

    return `${base} ${isActive ? 'ring-2 ring-[#9E3A1E] ring-offset-1' : ''}`;
  };

  const renderPaletteContent = (onPick?: () => void) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded bg-[#15803D] text-white flex items-center justify-center font-bold tabular-nums shrink-0">
            {paletteStats.answered}
          </span>
          <span className="text-[#2C1810] truncate">{isUiHi ? 'उत्तर दिए' : 'Answered'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded bg-[#DC2626] text-white flex items-center justify-center font-bold tabular-nums shrink-0">
            {paletteStats.notAnswered}
          </span>
          <span className="text-[#2C1810] truncate">{isUiHi ? 'अनुत्तरित' : 'Not Answered'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded bg-[#7C3AED] text-white flex items-center justify-center font-bold tabular-nums shrink-0">
            {paletteStats.marked}
          </span>
          <span className="text-[#2C1810] truncate">{isUiHi ? 'समीक्षा' : 'Marked'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded bg-[#6D28D9] text-white flex items-center justify-center font-bold tabular-nums shrink-0 relative">
            {paletteStats.answeredAndMarked}
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] absolute -top-0.5 -right-0.5" />
          </span>
          <span className="text-[#2C1810] truncate">
            {isUiHi ? 'उत्तर + समीक्षा' : 'Ans & Marked'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 col-span-2">
          <span className="w-5 h-5 rounded bg-[#FAF3E8] border border-[#C89F72]/60 text-[#5C3A28] flex items-center justify-center font-bold tabular-nums shrink-0">
            {paletteStats.notVisited}
          </span>
          <span className="text-[#2C1810]">{isUiHi ? 'देखा नहीं गया' : 'Not Visited'}</span>
        </div>
      </div>

      <div className="space-y-3">
        {resolvedSections.map((sec) => (
          <div key={sec.id} className="space-y-1.5">
            <p className="text-[11px] font-bold text-[#6D1A2B] truncate">
              {isUiHi ? sec.titleHi : sec.title} ({sec.questionIndices.length})
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {sec.questionIndices.map((qIdx) => (
                <button
                  key={qIdx}
                  type="button"
                  onClick={() => {
                    goToQuestion(qIdx);
                    onPick?.();
                  }}
                  className={`h-8 rounded-lg border text-xs font-bold tabular-nums relative transition-transform active:scale-95 cursor-pointer ${getPaletteTileClass(
                    qIdx
                  )}`}
                >
                  {qIdx + 1}
                  {answers[qIdx] !== undefined && marked[qIdx] && (
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80] border border-white absolute -top-0.5 -right-0.5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {hasFifthOptionE && (
        <div className="rounded-xl bg-[#FFFBEB] border border-[#D4AF37]/50 p-2.5 text-[11px] text-[#6D1A2B]">
          <strong>{isUiHi ? 'रिक्त पंक्तियाँ:' : 'Blank Rows:'}</strong>{' '}
          <span className="font-bold tabular-nums">{blankRowsCount}</span>
          {blankPenaltyEnabled && blankRowsCount > 0 && (
            <p className="text-[#B91C1C] mt-0.5">
              {isUiHi
                ? 'A–D या E चुनना अनिवार्य है।'
                : 'Select A–D or Option (E) to avoid blank penalty.'}
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={handleSubmitClick}
        className="w-full py-2.5 text-xs font-bold bg-[#6D1A2B] hover:bg-[#521220] text-[#FAF3E8] rounded-xl cursor-pointer transition-colors"
      >
        {isUiHi ? 'परीक्षा सबमिट करें' : 'Submit Test'}
      </button>
    </div>
  );

  // ==================== PHASE 1: MANDATORY PRE-EXAM INSTRUCTIONS ====================
  if (phase === 'instructions') {
    const langBadge =
      testLanguageMode === 'hindi_only'
        ? 'केवल हिंदी (Hindi Only)'
        : testLanguageMode === 'english_only'
          ? 'English Only'
          : 'द्विभाषी (Hindi + English)';

    return (
      <div className="fixed inset-0 z-50 bg-[#2C1810]/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-x-hidden">
        <div className="w-full max-w-4xl max-h-[96vh] bg-gradient-to-b from-[#FAF3E8] to-[#EFE0C9] border border-[#D4AF37]/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#6D1A2B] text-[#FAF3E8] px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b-2 border-[#D4AF37]">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F3D99B]">
                Official Rajasthan Examination Simulator · {test.examCode}
              </p>
              <h2 className="text-base sm:text-xl font-bold truncate mt-0.5">
                {test.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF3E8] cursor-pointer shrink-0"
              aria-label="Close instructions"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-[#2C1810]">
            <div className="text-center space-y-1">
              <h3 className="text-lg font-bold text-[#6D1A2B]">
                महत्वपूर्ण परीक्षा निर्देश / General Exam Instructions
              </h3>
              <p className="text-xs text-[#5C3A28]">
                Please read every rule carefully before starting the timer.
              </p>
            </div>

            {/* Key Exam Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 p-3">
                <p className="text-[11px] font-semibold text-[#6D1A2B]">Total Questions</p>
                <p className="text-xl font-bold tabular-nums mt-0.5">
                  {testQuestions.length}
                  {test.questionsCount > testQuestions.length && (
                    <span className="text-xs font-normal text-[#7C2D12]/80">
                      {' '}
                      / {test.questionsCount}
                    </span>
                  )}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 p-3">
                <p className="text-[11px] font-semibold text-[#6D1A2B]">Total Marks</p>
                <p className="text-xl font-bold tabular-nums mt-0.5">
                  {formatNumber(paperTotalMarks)}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 p-3">
                <p className="text-[11px] font-semibold text-[#6D1A2B]">Duration</p>
                <p className="text-xl font-bold tabular-nums mt-0.5">
                  {totalTimerMinutes} min
                </p>
                {hasFifthOptionE && (
                  <p className="text-[10px] text-[#9E3A1E] font-semibold">
                    Incl. +10m Option E time
                  </p>
                )}
              </div>
              <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 p-3">
                <p className="text-[11px] font-semibold text-[#6D1A2B]">Paper Language</p>
                <p className="text-xs font-bold mt-1.5 leading-tight">{langBadge}</p>
              </div>
            </div>

            {/* Marking Scheme */}
            <div className="rounded-xl bg-[#FAF3E8] border border-[#D4AF37]/50 p-4 space-y-2.5">
              <h4 className="text-sm font-bold text-[#6D1A2B]">
                Marking Scheme / अंक योजना
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-lg bg-[#F0FDF4] border border-[#86EFAC] p-2.5">
                  <p className="font-bold text-[#15803D]">
                    +{formatNumber(marksPerCorrect)} Marks
                  </p>
                  <p className="text-[#14532D]/80 mt-0.5">For each correct answer</p>
                </div>
                <div className="rounded-lg bg-[#FEF2F2] border border-[#FCA5A5] p-2.5">
                  <p className="font-bold text-[#B91C1C]">
                    {negativeMarking > 0 ? `-${formatNumber(negativeMarking)} Marks` : 'No Negative Marking (0)'}
                  </p>
                  <p className="text-[#7F1D1D]/80 mt-0.5">For each incorrect answer</p>
                </div>
                <div className="rounded-lg bg-[#F1F5F9] border border-[#CBD5E1] p-2.5">
                  <p className="font-bold text-[#334155]">0 Marks</p>
                  <p className="text-[#475569] mt-0.5">
                    {hasFifthOptionE
                      ? 'Option (E) — Unattempted'
                      : 'Unattempted question'}
                  </p>
                </div>
              </div>
            </div>

            {/* Rajasthan 5th Option Rule Warning */}
            {hasFifthOptionE && (
              <div className="rounded-xl bg-[#FEF2F2] border-2 border-[#FCA5A5] p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1 text-[#7F1D1D]">
                  <p className="font-bold text-sm">
                    Rajasthan 5th Option (E) Mandatory Rule / पांचवां विकल्प (E) नियम
                  </p>
                  <p>
                    Each question has five options: <strong>(A), (B), (C), (D)</strong> and{' '}
                    <strong>(E) अनुत्तरित प्रश्न / Unattempted</strong>. If you do not wish to
                    answer a question, you must mark Option <strong>(E)</strong>.
                  </p>
                  {blankPenaltyEnabled && negativeMarking > 0 && (
                    <p className="font-semibold">
                      Leaving a row completely blank (none of A–E selected) attracts a{' '}
                      -{formatNumber(negativeMarking)} mark penalty.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Sections Breakdown */}
            <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#EFE0C9] border-b border-[#C89F72]/50 text-[#6D1A2B]">
                    <th className="py-2.5 px-3 font-bold">Section / खंड</th>
                    <th className="py-2.5 px-3 font-bold text-center">Questions</th>
                    <th className="py-2.5 px-3 font-bold">Language</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C89F72]/30">
                  {resolvedSections.map((sec) => (
                    <tr key={sec.id}>
                      <td className="py-2.5 px-3">
                        <p className="font-semibold">{sec.title}</p>
                        {sec.titleHi !== sec.title && (
                          <p className="text-[11px] text-[#5C3A28]">{sec.titleHi}</p>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold tabular-nums">
                        {sec.questionIndices.length}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] font-semibold">
                        {sec.languageMode === 'hindi_only'
                          ? 'Hindi Only'
                          : sec.languageMode === 'english_only'
                            ? 'English Only'
                            : 'Bilingual (HI + EN)'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Question Palette Legend */}
            <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 p-4 space-y-2.5">
              <h4 className="text-xs font-bold text-[#6D1A2B] uppercase tracking-wider">
                Question Palette Legend / प्रश्न पैलेट संकेत
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#15803D] text-white font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>Answered / उत्तर दिया गया</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#DC2626] text-white font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>Not Answered / अनुत्तरित</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#7C3AED] text-white font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>Marked for Review / समीक्षा हेतु</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#6D28D9] text-white font-bold flex items-center justify-center shrink-0 relative">
                    4
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80] absolute -top-0.5 -right-0.5" />
                  </span>
                  <span>Answered &amp; Marked / उत्तर + समीक्षा</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#FAF3E8] border border-[#C89F72]/60 text-[#5C3A28] font-bold flex items-center justify-center shrink-0">
                    5
                  </span>
                  <span>Not Visited / देखा नहीं गया</span>
                </div>
              </div>
            </div>
          </div>

          {/* Declaration Footer */}
          <div className="bg-[#FAF3E8] border-t-2 border-[#D4AF37]/50 px-4 sm:px-6 py-4 space-y-3">
            <label className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#2C1810] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={instructionsAccepted}
                onChange={(e) => setInstructionsAccepted(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#9E3A1E] shrink-0"
              />
              <span>
                I have read and understood all instructions. / मैंने सभी निर्देश पढ़ और समझ लिए हैं।
              </span>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-[#C89F72]/60 bg-white text-[#5C3A28] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!instructionsAccepted}
                onClick={() => {
                  setSecondsLeft(totalTimerMinutes * 60);
                  setVisited({ 0: true });
                  setPhase('live');
                }}
                className="px-6 py-2.5 text-xs sm:text-sm font-bold rounded-xl bg-[#9E3A1E] hover:bg-[#7D2C15] disabled:opacity-45 disabled:cursor-not-allowed text-[#FAF3E8] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Start Mock Test / परीक्षा शुरू करें</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== PHASE 3: ACCURATE SCORING & RESULT SUMMARY ====================
  if (phase === 'result') {
    const report = computeScoreReport();
    const filteredReview = testQuestions
      .map((q, idx) => ({ q, idx, picked: answers[idx] }))
      .filter(({ q, picked }) => {
        if (reviewFilter === 'correct') return picked === q.correctIndex;
        if (reviewFilter === 'wrong') return picked !== undefined && picked !== OPTION_E_INDEX && picked !== q.correctIndex;
        if (reviewFilter === 'unattempted') return picked === undefined || picked === OPTION_E_INDEX;
        return true;
      });

    return (
      <div className="fixed inset-0 z-50 bg-[#2C1810]/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-x-hidden">
        <div className="w-full max-w-5xl max-h-[96vh] bg-gradient-to-b from-[#FAF3E8] to-[#EFE0C9] border border-[#D4AF37]/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-[#6D1A2B] text-[#FAF3E8] px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b-2 border-[#D4AF37]">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F3D99B]">
                Scorecard &amp; Detailed Analysis · {test.examCode}
              </p>
              <h2 className="text-base sm:text-lg font-bold truncate">{test.title}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF3E8] cursor-pointer shrink-0"
              aria-label="Close result"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-[#2C1810]">
            {/* Hero Score Banner */}
            <div className="rounded-2xl bg-[#FAF3E8] border-2 border-[#D4AF37]/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-[#6D1A2B] text-[#F3D99B] flex items-center justify-center shrink-0">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6D1A2B]">Final Net Score</p>
                  <p className="text-3xl font-extrabold tabular-nums text-[#2C1810]">
                    {formatNumber(report.netScore)}{' '}
                    <span className="text-base font-semibold text-[#5C3A28]">
                      / {formatNumber(paperTotalMarks)}
                    </span>
                  </p>
                  <p className="text-xs text-[#5C3A28]">
                    Accuracy: <strong>{report.accuracy}%</strong> · Attempted (A–D):{' '}
                    <strong>{report.attemptedAD}/{testQuestions.length}</strong>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-[#C89F72] bg-white text-[#6D1A2B] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reattempt</span>
                </button>
                {isGuest && onPromptRegister && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onPromptRegister();
                    }}
                    className="px-4 py-2 text-xs font-bold rounded-xl bg-[#9E3A1E] text-[#FAF3E8] cursor-pointer"
                  >
                    Save Score (Free Signup)
                  </button>
                )}
              </div>
            </div>

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-center">
              <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 p-2.5">
                <p className="text-[10px] font-semibold text-[#5C3A28]">Attempted</p>
                <p className="text-lg font-bold tabular-nums">{report.attemptedAD}</p>
              </div>
              <div className="rounded-xl bg-[#F0FDF4] border border-[#86EFAC] p-2.5">
                <p className="text-[10px] font-semibold text-[#15803D]">Correct</p>
                <p className="text-lg font-bold text-[#15803D] tabular-nums">{report.correct}</p>
              </div>
              <div className="rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] p-2.5">
                <p className="text-[10px] font-semibold text-[#B91C1C]">Wrong</p>
                <p className="text-lg font-bold text-[#B91C1C] tabular-nums">{report.wrong}</p>
              </div>
              <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] p-2.5">
                <p className="text-[10px] font-semibold text-[#334155]">Option (E)</p>
                <p className="text-lg font-bold text-[#334155] tabular-nums">{report.optionECount}</p>
              </div>
              <div className="rounded-xl bg-[#FFFBEB] border border-[#FCD34D] p-2.5">
                <p className="text-[10px] font-semibold text-[#B45309]">Unattempted</p>
                <p className="text-lg font-bold text-[#B45309] tabular-nums">{report.blankUnattempted}</p>
              </div>
              <div className="rounded-xl bg-[#F0FDF4] border border-[#86EFAC] p-2.5">
                <p className="text-[10px] font-semibold text-[#15803D]">Positive Marks</p>
                <p className="text-lg font-bold text-[#15803D] tabular-nums">
                  +{formatNumber(report.positiveMarks)}
                </p>
              </div>
              <div className="rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] p-2.5">
                <p className="text-[10px] font-semibold text-[#B91C1C]">Negative Deduction</p>
                <p className="text-lg font-bold text-[#B91C1C] tabular-nums">
                  -{formatNumber(report.negativeDeduction)}
                </p>
              </div>
            </div>

            {/* Section-Wise Breakdown */}
            <div className="rounded-xl bg-[#FAF3E8] border border-[#C89F72]/50 overflow-x-auto">
              <div className="px-4 py-2.5 bg-[#EFE0C9] border-b border-[#C89F72]/50 text-xs font-bold text-[#6D1A2B]">
                Section-wise Performance Breakdown
              </div>
              <table className="w-full min-w-[520px] text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#C89F72]/30 text-[#5C3A28]">
                    <th className="py-2 px-3">Section</th>
                    <th className="py-2 px-2 text-center">Qs</th>
                    <th className="py-2 px-2 text-center text-[#15803D]">Right</th>
                    <th className="py-2 px-2 text-center text-[#B91C1C]">Wrong</th>
                    <th className="py-2 px-2 text-center text-[#334155]">Opt E</th>
                    <th className="py-2 px-2 text-center text-[#B45309]">Blank</th>
                    <th className="py-2 px-3 text-right">Net Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C89F72]/25 tabular-nums">
                  {report.sectionStats.map((st) => (
                    <tr key={st.id}>
                      <td className="py-2 px-3 font-semibold">{st.title}</td>
                      <td className="py-2 px-2 text-center">{st.total}</td>
                      <td className="py-2 px-2 text-center font-bold text-[#15803D]">{st.correct}</td>
                      <td className="py-2 px-2 text-center font-bold text-[#B91C1C]">{st.wrong}</td>
                      <td className="py-2 px-2 text-center">{st.optionE}</td>
                      <td className="py-2 px-2 text-center">{st.blank}</td>
                      <td className="py-2 px-3 text-right font-bold">{formatNumber(st.netScore)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Detailed Question Review */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#6D1A2B]">
                  Question-by-Question Review &amp; Explanations
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {(['all', 'wrong', 'unattempted', 'correct'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setReviewFilter(tab)}
                      className={`px-2.5 py-1 rounded-lg font-semibold capitalize cursor-pointer border ${
                        reviewFilter === tab
                          ? 'bg-[#6D1A2B] text-[#FAF3E8] border-[#6D1A2B]'
                          : 'bg-[#FAF3E8] text-[#5C3A28] border-[#C89F72]/50'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReview.map(({ q, idx, picked }) => {
                const isCorrect = picked === q.correctIndex;
                const isOptE = picked === OPTION_E_INDEX;
                const isBlank = picked === undefined;
                const qSec = resolvedSections.find((rs) => rs.questionIndices.includes(idx));
                const qMode = getEffectiveLanguageMode(testLanguageMode, qSec?.languageMode, q.languageMode);
                const showEn = qMode === 'bilingual' || qMode === 'english_only';
                const showHi = qMode === 'bilingual' || qMode === 'hindi_only';

                return (
                  <div
                    key={`${q.id}-${idx}`}
                    className={`rounded-xl p-4 border space-y-2.5 bg-[#FAF3E8] ${
                      isCorrect
                        ? 'border-[#86EFAC]'
                        : isOptE || isBlank
                          ? 'border-[#CBD5E1]'
                          : 'border-[#FCA5A5]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#6D1A2B]">
                        Q{idx + 1} · {q.subject}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold text-[11px] ${
                          isCorrect
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : isOptE
                              ? 'bg-[#E2E8F0] text-[#334155]'
                              : isBlank
                                ? 'bg-[#FEF3C7] text-[#B45309]'
                                : 'bg-[#FEE2E2] text-[#B91C1C]'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isCorrect
                            ? `Correct (+${formatNumber(marksPerCorrect)})`
                            : isOptE
                              ? 'Option (E) (0)'
                              : isBlank
                                ? `Blank (${blankPenaltyEnabled && negativeMarking > 0 ? `-${formatNumber(negativeMarking)}` : '0'})`
                                : `Wrong (${negativeMarking > 0 ? `-${formatNumber(negativeMarking)}` : '0'})`}
                        </span>
                      </span>
                    </div>

                    <div className="space-y-1 text-sm font-semibold text-[#2C1810]">
                      {showHi && <FormattedText content={q.questionHi} />}
                      {showEn && q.questionEn !== q.questionHi && (
                        <FormattedText
                          content={q.questionEn}
                          className={showHi ? 'text-xs font-medium text-[#5C3A28]' : ''}
                        />
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                      {[0, 1, 2, 3].map((optIdx) => {
                        const isPickedOpt = picked === optIdx;
                        const isRightOpt = q.correctIndex === optIdx;
                        return (
                          <div
                            key={optIdx}
                            className={`px-3 py-2 rounded-lg border break-words whitespace-normal ${
                              isRightOpt
                                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#14532D] font-bold'
                                : isPickedOpt
                                  ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#7F1D1D] font-semibold'
                                  : 'bg-white/80 border-[#C89F72]/35 text-[#5C3A28]'
                            }`}
                          >
                            <span className="font-bold mr-1.5">
                              ({String.fromCharCode(65 + optIdx)})
                            </span>
                            {showHi && <FormattedText inline content={q.optionsHi[optIdx]} />}
                            {showHi && showEn && q.optionsEn[optIdx] !== q.optionsHi[optIdx] && (
                              <span className="opacity-75"> / </span>
                            )}
                            {showEn && (!showHi || q.optionsEn[optIdx] !== q.optionsHi[optIdx]) && (
                              <FormattedText inline content={q.optionsEn[optIdx]} />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-lg bg-[#EFE0C9]/70 border border-[#C89F72]/40 p-2.5 text-xs text-[#2C1810] space-y-1">
                      <strong className="text-[#6D1A2B] block">Explanation:</strong>
                      {showHi && <FormattedText content={q.explanationHi} />}
                      {showHi && showEn && q.explanationEn !== q.explanationHi && (
                        <FormattedText content={q.explanationEn} className="text-[#5C3A28]" />
                      )}
                      {!showHi && showEn && <FormattedText content={q.explanationEn} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== PHASE 2: LIVE EXAM INTERFACE ====================
  const showQuestionHi =
    effectiveLangMode === 'hindi_only' ||
    (effectiveLangMode === 'bilingual' && (bilingualDisplay === 'both' || bilingualDisplay === 'hi'));
  const showQuestionEn =
    effectiveLangMode === 'english_only' ||
    (effectiveLangMode === 'bilingual' && (bilingualDisplay === 'both' || bilingualDisplay === 'en'));

  const isTimeCritical = secondsLeft <= 300;

  return (
    <div className="fixed inset-0 z-50 bg-[#EFE0C9] flex flex-col overflow-x-hidden text-[#2C1810]">
      {/* Top Bar */}
      <header className="bg-[#6D1A2B] text-[#FAF3E8] border-b-2 border-[#D4AF37] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0 flex items-center gap-2.5">
          <div className="hidden sm:flex w-8 h-8 rounded-lg bg-white/10 items-center justify-center shrink-0">
            <Monitor className="w-4 h-4 text-[#F3D99B]" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#F3D99B] truncate">
              {test.examCode} · {hasFifthOptionE ? 'OMR 5-Option' : 'CBT 4-Option'}
            </p>
            <h2 className="text-xs sm:text-sm font-bold truncate">{test.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-bold tabular-nums flex items-center gap-1.5 ${
              isTimeCritical
                ? 'bg-[#DC2626] border-[#FCA5A5] text-white animate-pulse'
                : 'bg-[#451A03] border-[#D4AF37]/60 text-[#FDE68A]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>

          <button
            type="button"
            onClick={() => setShowMobilePalette(true)}
            className="lg:hidden p-2 rounded-lg bg-white/15 hover:bg-white/25 text-[#FAF3E8] cursor-pointer"
            aria-label="Open question palette"
          >
            <Grid className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF3E8] cursor-pointer"
            aria-label="Exit exam"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Section Tabs (horizontal scroll on mobile, zero page overflow) */}
      <div className="bg-[#FAF3E8] border-b border-[#C89F72]/50 px-3 sm:px-5 py-2 flex items-center justify-between gap-3 overflow-x-hidden shrink-0">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0 flex-1">
          {resolvedSections.map((sec) => {
            const isActive = activeSection?.id === sec.id;
            const answeredInSec = sec.questionIndices.filter((i) => answers[i] !== undefined).length;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  if (sec.questionIndices.length > 0) {
                    goToQuestion(sec.questionIndices[0]);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#9E3A1E] border-[#9E3A1E] text-[#FAF3E8]'
                    : 'bg-white border-[#C89F72]/45 text-[#5C3A28] hover:bg-[#EFE0C9]/60'
                }`}
              >
                {isUiHi ? sec.titleHi : sec.title}{' '}
                <span className="opacity-80 tabular-nums">
                  ({answeredInSec}/{sec.questionIndices.length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Strict Language Mode Indicator / Bilingual Switcher */}
        <div className="shrink-0 flex items-center gap-1.5">
          {effectiveLangMode === 'bilingual' ? (
            <div className="flex items-center rounded-lg border border-[#C89F72]/50 bg-white overflow-hidden text-[11px] font-bold">
              {(['both', 'hi', 'en'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setBilingualDisplay(m)}
                  className={`px-2 py-1 cursor-pointer ${
                    bilingualDisplay === m
                      ? 'bg-[#6D1A2B] text-[#FAF3E8]'
                      : 'text-[#5C3A28] hover:bg-[#EFE0C9]/60'
                  }`}
                >
                  {m === 'both' ? 'HI+EN' : m === 'hi' ? 'हि' : 'EN'}
                </button>
              ))}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EFE0C9] border border-[#C89F72]/60 text-[11px] font-bold text-[#6D1A2B]">
              <Languages className="w-3 h-3" />
              <span>{effectiveLangMode === 'hindi_only' ? 'केवल हिंदी' : 'English Only'}</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Split Area */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Question Canvas */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-3 sm:p-6">
            <div className="max-w-3xl mx-auto bg-[#FAF3E8] border border-[#C89F72]/50 rounded-2xl p-4 sm:p-6 shadow-sm space-y-5">
              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#C89F72]/35 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#6D1A2B] text-[#FAF3E8] font-bold tabular-nums">
                    Question {currentIdx + 1} / {testQuestions.length}
                  </span>
                  <span className="font-semibold text-[#9E3A1E]">{currentQuestion.subject}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold tabular-nums">
                  <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D]">
                    +{formatNumber(marksPerCorrect)}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#FEE2E2] text-[#B91C1C]">
                    -{formatNumber(negativeMarking)}
                  </span>
                </div>
              </div>

              {/* Question Stem */}
              <div className="space-y-2.5">
                {showQuestionHi && (
                  <FormattedText
                    content={currentQuestion.questionHi}
                    className="text-base sm:text-lg font-bold text-[#2C1810]"
                  />
                )}
                {showQuestionEn &&
                  (!showQuestionHi || currentQuestion.questionEn !== currentQuestion.questionHi) && (
                    <FormattedText
                      content={currentQuestion.questionEn}
                      className={
                        showQuestionHi
                          ? 'text-sm sm:text-base font-medium text-[#5C3A28] border-t border-[#C89F72]/30 pt-2'
                          : 'text-base sm:text-lg font-bold text-[#2C1810]'
                      }
                    />
                  )}
              </div>

              {/* OMR Options */}
              <div className="space-y-2.5">
                {[0, 1, 2, 3].map((optIdx) => {
                  const selected = answers[currentIdx] === optIdx;
                  const letter = String.fromCharCode(65 + optIdx);
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectAnswer(currentIdx, optIdx)}
                      className={`w-full text-left flex items-start gap-3 p-3 sm:p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#FFFBEB] border-[#9E3A1E] shadow-sm'
                          : 'bg-white border-[#C89F72]/40 hover:border-[#9E3A1E]/50'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shrink-0 transition-colors ${
                          selected
                            ? 'bg-[#9E3A1E] border-[#9E3A1E] text-[#FAF3E8]'
                            : 'bg-[#FAF3E8] border-[#C89F72] text-[#6D1A2B]'
                        }`}
                      >
                        {letter}
                      </span>
                      <div className="flex-1 min-w-0 space-y-0.5 pt-1 text-sm">
                        {showQuestionHi && (
                          <div className="font-semibold text-[#2C1810] break-words whitespace-normal">
                            <FormattedText inline content={currentQuestion.optionsHi[optIdx]} />
                          </div>
                        )}
                        {showQuestionEn &&
                          (!showQuestionHi ||
                            currentQuestion.optionsEn[optIdx] !==
                              currentQuestion.optionsHi[optIdx]) && (
                            <div
                              className={
                                showQuestionHi
                                  ? 'text-xs text-[#5C3A28] break-words whitespace-normal'
                                  : 'font-semibold text-[#2C1810] break-words whitespace-normal'
                              }
                            >
                              <FormattedText inline content={currentQuestion.optionsEn[optIdx]} />
                            </div>
                          )}
                      </div>
                    </button>
                  );
                })}

                {hasFifthOptionE && (
                  <button
                    type="button"
                    onClick={() => handleSelectAnswer(currentIdx, OPTION_E_INDEX)}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      answers[currentIdx] === OPTION_E_INDEX
                        ? 'bg-[#E2E8F0] border-[#334155]'
                        : 'bg-[#F8FAFC] border-dashed border-[#94A3B8] hover:border-[#475569]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        answers[currentIdx] === OPTION_E_INDEX
                          ? 'bg-[#334155] border-[#334155] text-white'
                          : 'bg-white border-[#64748B] text-[#334155]'
                      }`}
                    >
                      E
                    </span>
                    <div className="text-xs sm:text-sm font-semibold text-[#334155]">
                      अनुत्तरित प्रश्न / Unattempted (No Negative Mark)
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <footer className="bg-[#FAF3E8] border-t-2 border-[#C89F72]/50 px-3 sm:px-6 py-2.5 shrink-0">
            <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => goToQuestion(currentIdx - 1)}
                  className="px-3 py-2 text-xs font-semibold rounded-xl border border-[#C89F72]/60 bg-white disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleClearResponse}
                  className="px-3 py-2 text-xs font-semibold rounded-xl border border-[#C89F72]/60 bg-white text-[#6D1A2B] cursor-pointer"
                >
                  Clear Response
                </button>
                <button
                  type="button"
                  onClick={handleMarkAndNext}
                  className="px-3 py-2 text-xs font-semibold rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mark for Review &amp; Next</span>
                  <span className="sm:hidden">Mark &amp; Next</span>
                </button>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={handleSaveAndNext}
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-[#15803D] hover:bg-[#166534] text-white cursor-pointer"
                >
                  {currentIdx === testQuestions.length - 1 ? 'Save & Submit' : 'Save & Next'}
                </button>
              </div>
            </div>
          </footer>
        </div>

        {/* Desktop Side Question Palette */}
        <aside className="hidden lg:flex w-72 xl:w-80 bg-[#FAF3E8] border-l border-[#C89F72]/50 flex-col overflow-hidden shrink-0">
          <div className="px-4 py-3 bg-[#EFE0C9] border-b border-[#C89F72]/50 text-xs font-bold text-[#6D1A2B]">
            Question Palette / प्रश्न पैलेट
          </div>
          <div className="flex-1 overflow-y-auto p-4">{renderPaletteContent()}</div>
        </aside>
      </div>

      {/* Mobile Collapsible Question Palette Drawer */}
      {showMobilePalette && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-[#2C1810]/60 flex justify-end">
          <div className="w-[85vw] max-w-xs h-full bg-[#FAF3E8] border-l-2 border-[#D4AF37] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-[#6D1A2B] text-[#FAF3E8] flex items-center justify-between">
              <span className="text-xs font-bold">Question Palette</span>
              <button
                type="button"
                onClick={() => setShowMobilePalette(false)}
                className="p-1.5 rounded bg-white/10 cursor-pointer"
                aria-label="Close palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {renderPaletteContent(() => setShowMobilePalette(false))}
            </div>
          </div>
        </div>
      )}

      {/* Blank Option E Pre-Submit Warning */}
      {showOptionEWarning && (
        <div className="fixed inset-0 z-[70] bg-[#2C1810]/70 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#FAF3E8] border-2 border-[#D4AF37] p-5 space-y-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#B45309] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm">
                <h3 className="font-bold text-[#6D1A2B]">
                  {blankRowsCount} Blank OMR Row{blankRowsCount === 1 ? '' : 's'} Remaining
                </h3>
                <p className="text-[#5C3A28]">
                  Under the Rajasthan 5th Option (E) rule, please mark Option (E) for unattempted
                  questions.
                  {blankPenaltyEnabled && negativeMarking > 0 && (
                    <>
                      {' '}
                      Submitting now will deduct{' '}
                      <strong className="text-[#B91C1C]">
                        -{formatNumber(blankRowsCount * negativeMarking)}
                      </strong>{' '}
                      marks.
                    </>
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const firstBlank = testQuestions.findIndex((_, i) => answers[i] === undefined);
                  if (firstBlank >= 0) goToQuestion(firstBlank);
                  setShowOptionEWarning(false);
                }}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-[#C89F72] bg-white text-[#6D1A2B] cursor-pointer"
              >
                Review Blank Rows
              </button>
              <button
                type="button"
                onClick={finalizeSubmit}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-[#9E3A1E] text-[#FAF3E8] cursor-pointer"
              >
                Submit Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

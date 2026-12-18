import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Languages,
  Monitor,
  RotateCcw,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import { ExamAttemptMode, LanguageMode, MockTestItem, QuestionItem } from '../../types';
import { localizeStatus, useLanguage } from '../../contexts/LanguageContext';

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
    total: number;
    missedQuestionIds: string[];
  }) => void;
  onPromptRegister?: () => void;
}

const OPTION_E_INDEX = 4;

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
  const [lang, setLang] = useState<LanguageMode>(globalLang || initialLanguage);
  const [currentIdx, setCurrentIdx] = useState(0);
  // 0..3 = A..D, 4 = Option E (OMR 5th option)
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [submitted, setSubmitted] = useState(false);
  const [showOptionEWarning, setShowOptionEWarning] = useState(false);

  const isHi = lang === 'hi';

  const testQuestions = test
    ? test.questionIds
        .map((id) => questions.find((q) => q.id === id))
        .filter((q): q is QuestionItem => Boolean(q))
    : [];

  useEffect(() => {
    if (test) {
      setLang(globalLang || initialLanguage);
      setCurrentIdx(0);
      setAnswers({});
      setMarked({});
      // RPSC/RSSB OMR mode grants +10 minutes extra OMR time
      const baseMinutes = examMode === 'OMR' ? test.durationMinutes + 10 : test.durationMinutes;
      setSecondsLeft(baseMinutes * 60);
      setSubmitted(false);
      setShowOptionEWarning(false);
    }
  }, [test, initialLanguage, globalLang, examMode]);

  useEffect(() => {
    if (!test || submitted) return;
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
  }, [test, submitted]);

  if (!test || testQuestions.length === 0) return null;

  const currentQuestion = testQuestions[currentIdx];
  const isOmr = examMode === 'OMR';

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleSelectAnswer = (qIdx: number, optIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => {
      if (isOmr && prev[qIdx] === optIndex) {
        const next = { ...prev };
        delete next[qIdx];
        return next;
      }
      return { ...prev, [qIdx]: optIndex };
    });
  };

  const handleClearResponse = () => {
    if (submitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentIdx];
      return next;
    });
  };

  const handleToggleMark = () => {
    setMarked((prev) => ({ ...prev, [currentIdx]: !prev[currentIdx] }));
  };

  const getBlankIndices = () =>
    testQuestions
      .map((_, idx) => (answers[idx] === undefined ? idx : -1))
      .filter((idx) => idx >= 0);

  const calculateStats = () => {
    let correct = 0;
    let wrong = 0;
    let attemptedAD = 0;
    let optionECount = 0;
    let blankCount = 0;

    testQuestions.forEach((q, idx) => {
      const ans = answers[idx];
      if (ans === undefined) {
        blankCount += 1;
      } else if (ans === OPTION_E_INDEX) {
        optionECount += 1;
      } else {
        attemptedAD += 1;
        if (ans === q.correctIndex) {
          correct += 1;
        } else {
          wrong += 1;
        }
      }
    });

    const marksPerQ = test.totalMarks / testQuestions.length;
    const blankPenaltyUnits = isOmr ? blankCount : 0;
    const rawScore =
      correct * marksPerQ - wrong * (marksPerQ / 3) - blankPenaltyUnits * (marksPerQ / 3);
    const score = Math.max(0, Number(rawScore.toFixed(2)));
    const scorePercent = Math.max(0, Math.round((score / test.totalMarks) * 100));
    const accuracy = attemptedAD > 0 ? Math.round((correct / attemptedAD) * 100) : 0;

    return {
      correct,
      wrong,
      attemptedAD,
      optionECount,
      blankCount,
      score,
      scorePercent,
      accuracy,
    };
  };

  const finalizeSubmit = () => {
    const stats = calculateStats();
    const missedQuestionIds = testQuestions
      .filter((q, idx) => {
        const ans = answers[idx];
        return ans !== undefined && ans !== OPTION_E_INDEX && ans !== q.correctIndex;
      })
      .map((q) => q.id);

    setShowOptionEWarning(false);
    setSubmitted(true);
    if (onCompleteTest) {
      onCompleteTest({
        testId: test.id,
        examCode: test.examCode,
        mode: examMode,
        scorePercent: stats.scorePercent,
        correct: stats.correct,
        total: testQuestions.length,
        missedQuestionIds,
      });
    }
  };

  const handleRequestSubmit = () => {
    if (isOmr) {
      const blankIndices = getBlankIndices();
      if (blankIndices.length > 0) {
        setShowOptionEWarning(true);
        return;
      }
    }
    finalizeSubmit();
  };

  const handleAutoFillOptionE = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      testQuestions.forEach((_, idx) => {
        if (next[idx] === undefined) {
          next[idx] = OPTION_E_INDEX;
        }
      });
      return next;
    });
    setShowOptionEWarning(false);
  };

  const stats = calculateStats();
  const blankCountNow = getBlankIndices().length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/70 backdrop-blur-xs p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cbt-test-title"
    >
      <div className="bg-[#FFFBEB] border border-[#FED7AA] rounded-2xl w-full max-w-6xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden relative">
        {/* Top Bar */}
        <div className="px-5 py-3.5 bg-[#7C2D12] text-white flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#FDE68A]">
              <span>
                {test.examCode} ·{' '}
                {test.type === 'pyq'
                  ? `PYQ ${test.year || ''}`
                  : isHi
                    ? 'अभ्यास मॉक'
                    : 'Practice Mock'}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#5B1F0B] border border-[#D97706]/50 font-semibold text-white">
                {isOmr
                  ? isHi
                    ? 'डिजिटल OMR मोड • 5 विकल्प (A–E)'
                    : 'Digital OMR Mode • 5 Options (A–E)'
                  : isHi
                    ? 'ऑनलाइन CBT मोड'
                    : 'Online CBT Mode'}
              </span>
            </div>
            <h2 id="cbt-test-title" className="text-sm sm:text-base font-bold truncate mt-0.5">
              {lang === 'hi' ? test.titleHi : test.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 p-0.5 bg-[#5B1F0B] rounded-lg border border-[#D97706]/40">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-[#D97706] text-white' : 'text-[#FED7AA] hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'hi' ? 'bg-[#D97706] text-white' : 'text-[#FED7AA] hover:text-white'
                }`}
              >
                हिंदी
              </button>
            </div>

            {!submitted && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#5B1F0B] border border-[#D97706]/40 rounded-lg text-xs font-semibold font-mono-num">
                <Clock className="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>{formatTime(secondsLeft)}</span>
                {isOmr && (
                  <span className="text-[10px] text-[#FDE68A] ml-1">(+10m OMR)</span>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#5B1F0B] hover:bg-[#451A03] text-white cursor-pointer"
              aria-label="Exit test interface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!submitted ? (
          isOmr ? (
            /* ================= DIGITAL OMR PRACTICE MODE (Split-Screen) ================= */
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pane: Question Paper */}
              <div className="lg:col-span-7 p-5 sm:p-7 bg-white border-b lg:border-b-0 lg:border-r border-[#FED7AA] flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#FDE68A]">
                    <span className="text-xs font-semibold text-[#7C2D12] tabular-nums">
                      {isHi
                        ? `प्रश्न ${currentIdx + 1} / ${testQuestions.length}`
                        : `Paper Q${currentIdx + 1} of ${testQuestions.length}`}{' '}
                      · {currentQuestion.subject}
                    </span>
                    <span className="text-xs font-medium text-[#C2410C]">
                      {currentQuestion.yearTag || localizeStatus(currentQuestion.difficulty, isHi)}
                    </span>
                  </div>

                  <p className="text-base sm:text-lg font-semibold text-[#29150B] leading-relaxed">
                    {lang === 'hi' ? currentQuestion.questionHi : currentQuestion.questionEn}
                  </p>

                  <div className="space-y-2.5">
                    {(lang === 'hi' ? currentQuestion.optionsHi : currentQuestion.optionsEn).map(
                      (optText, idx) => {
                        const isSelected = answers[currentIdx] === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectAnswer(currentIdx, idx)}
                            className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                              isSelected
                                ? 'bg-[#FFFBEB] border-[#C2410C] text-[#7C2D12] font-semibold'
                                : 'bg-white border-[#FED7AA] text-[#29150B] hover:bg-[#FFFBEB]/60'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${
                                isSelected
                                  ? 'bg-[#C2410C] border-[#C2410C] text-white'
                                  : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12]'
                              }`}
                            >
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-sm sm:text-[15px]">{optText}</span>
                          </button>
                        );
                      }
                    )}

                    {/* 5th Option E (Question Not Attempted Safeguard) */}
                    <button
                      type="button"
                      onClick={() => handleSelectAnswer(currentIdx, OPTION_E_INDEX)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                        answers[currentIdx] === OPTION_E_INDEX
                          ? 'bg-[#FEF3C7] border-[#D97706] text-[#7C2D12] font-semibold'
                          : 'bg-[#FFFBEB]/50 border-dashed border-[#FED7AA] text-[#7C2D12] hover:bg-[#FFFBEB]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${
                          answers[currentIdx] === OPTION_E_INDEX
                            ? 'bg-[#D97706] border-[#D97706] text-white'
                            : 'bg-white border-[#FED7AA] text-[#7C2D12]'
                        }`}
                      >
                        E
                      </span>
                      <span className="text-xs sm:text-sm">
                        {lang === 'hi'
                          ? 'अनुत्तरित प्रश्न (5वाँ विकल्प E — कोई नकारात्मक अंक नहीं)'
                          : 'Question Not Attempted (5th Option E — Zero Negative Marking)'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#FDE68A] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleClearResponse}
                    className="px-3 py-2 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isHi ? 'गोला हटाएं' : 'Erase Bubble'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                      className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] disabled:opacity-40 cursor-pointer"
                    >
                      {isHi ? 'पिछला प्रश्न' : 'Previous Q'}
                    </button>
                    {currentIdx < testQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setCurrentIdx((i) => Math.min(testQuestions.length - 1, i + 1))}
                        className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#C2410C] text-white hover:bg-[#9A3412] cursor-pointer"
                      >
                        {isHi ? 'अगला प्रश्न →' : 'Next Q →'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleRequestSubmit}
                        className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#7C2D12] text-white hover:bg-[#5B1F0B] cursor-pointer"
                      >
                        {isHi ? 'OMR शीट जमा करें' : 'Submit OMR Sheet'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Pane: Interactive 5-Option (A, B, C, D, E) OMR Bubble Sheet */}
              <div className="lg:col-span-5 p-5 bg-[#FFFBEB] flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="border-b border-[#FED7AA] pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#7C2D12]">
                        {isHi ? 'इंटरएक्टिव OMR बबल शीट' : 'Interactive OMR Bubble Sheet'}
                      </h3>
                      <span className="text-[11px] font-semibold text-[#C2410C]">
                        {isHi ? 'RPSC / RSSB 5-विकल्प पैटर्न' : 'RPSC / RSSB 5-Option Pattern'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C3A28] mt-1">
                      {isHi ? (
                        <>
                          उत्तर के लिए A–D भरें, या प्रश्न छोड़ने पर 1/3 नेगेटिव मार्किंग से बचने के लिए <strong>E</strong> चुनें।
                        </>
                      ) : (
                        <>
                          Darken A–D to answer, or bubble <strong>E</strong> if skipping to avoid 1/3 negative marking.
                        </>
                      )}
                    </p>
                  </div>

                  {/* OMR Grid Rows */}
                  <div className="bg-white border border-[#FED7AA] rounded-xl p-3 space-y-2 max-h-[340px] overflow-y-auto">
                    {testQuestions.map((_, qIdx) => {
                      const selected = answers[qIdx];
                      const isCurrent = qIdx === currentIdx;
                      return (
                        <div
                          key={qIdx}
                          onClick={() => setCurrentIdx(qIdx)}
                          className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#FFFBEB] border-[#C2410C]'
                              : 'bg-white border-[#FDE68A] hover:bg-[#FFFBEB]/50'
                          }`}
                        >
                          <span className="text-xs font-bold font-mono-num text-[#7C2D12] w-10">
                            Q{String(qIdx + 1).padStart(2, '0')}
                          </span>

                          <div className="flex items-center gap-2 sm:gap-2.5">
                            {(['A', 'B', 'C', 'D', 'E'] as const).map((letter, optIdx) => {
                              const filled = selected === optIdx;
                              const isOptionE = optIdx === OPTION_E_INDEX;
                              return (
                                <button
                                  key={letter}
                                  type="button"
                                  aria-label={`Question ${qIdx + 1} Option ${letter}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentIdx(qIdx);
                                    handleSelectAnswer(qIdx, optIdx);
                                  }}
                                  className={`w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                                    filled
                                      ? isOptionE
                                        ? 'bg-[#D97706] border-[#B45309] text-white scale-105'
                                        : 'bg-[#7C2D12] border-[#451A03] text-white scale-105'
                                      : isOptionE
                                        ? 'bg-[#FFFBEB] border-[#D97706]/60 text-[#B45309] hover:border-[#D97706]'
                                        : 'bg-white border-[#FED7AA] text-[#7C2D12] hover:border-[#C2410C]'
                                  }`}
                                >
                                  {letter}
                                </button>
                              );
                            })}
                          </div>

                          <span className="text-[11px] font-semibold w-14 text-right">
                            {selected === undefined ? (
                              <span className="text-[#B91C1C]">{isHi ? 'खाली' : 'Blank'}</span>
                            ) : selected === OPTION_E_INDEX ? (
                              <span className="text-[#B45309]">{isHi ? 'विकल्प E' : 'Opt E'}</span>
                            ) : (
                              <span className="text-[#15803D]">
                                {String.fromCharCode(65 + selected)}
                              </span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Live OMR Summary */}
                  <div className="bg-white border border-[#FED7AA] rounded-xl p-3.5 space-y-2 text-xs text-[#3F2417]">
                    <div className="flex items-center justify-between">
                      <span>{isHi ? 'हल किए गए (A–D)' : 'Attempted (A–D)'}</span>
                      <span className="font-bold font-mono-num text-[#15803D]">
                        {stats.attemptedAD}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        {isHi ? 'सुरक्षित रूप से छोड़े (विकल्प E)' : 'Safely Skipped (5th Option E)'}
                      </span>
                      <span className="font-bold font-mono-num text-[#D97706]">
                        {stats.optionECount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        {isHi ? 'खाली पंक्तियाँ (1/3 कटौती जोखिम)' : 'Blank Rows (1/3 Penalty Risk)'}
                      </span>
                      <span
                        className={`font-bold font-mono-num ${
                          blankCountNow > 0 ? 'text-[#B91C1C]' : 'text-[#15803D]'
                        }`}
                      >
                        {blankCountNow}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="w-full py-2.5 px-4 bg-[#7C2D12] hover:bg-[#5B1F0B] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  {isHi ? 'OMR शीट जमा करें व स्कोर देखें' : 'Submit OMR Sheet & Score'}
                </button>
              </div>
            </div>
          ) : (
            /* ================= STANDARD ONLINE CBT MODE ================= */
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 p-5 sm:p-7 bg-white border-b lg:border-b-0 lg:border-r border-[#FED7AA] flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#FDE68A]">
                    <span className="text-xs font-semibold text-[#7C2D12] tabular-nums flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5 text-[#C2410C]" />
                      {isHi
                        ? `प्रश्न ${currentIdx + 1} / ${testQuestions.length}`
                        : `Question ${currentIdx + 1} of ${testQuestions.length}`}{' '}
                      · {currentQuestion.subject}
                    </span>
                    <span className="text-xs font-medium text-[#C2410C]">
                      {currentQuestion.yearTag || localizeStatus(currentQuestion.difficulty, isHi)}
                    </span>
                  </div>

                  <p className="text-base sm:text-lg font-semibold text-[#29150B] leading-relaxed">
                    {lang === 'hi' ? currentQuestion.questionHi : currentQuestion.questionEn}
                  </p>

                  <div className="space-y-2.5">
                    {(lang === 'hi' ? currentQuestion.optionsHi : currentQuestion.optionsEn).map(
                      (optText, idx) => {
                        const isSelected = answers[currentIdx] === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectAnswer(currentIdx, idx)}
                            className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                              isSelected
                                ? 'bg-[#FFFBEB] border-[#C2410C] text-[#7C2D12] font-semibold'
                                : 'bg-white border-[#FED7AA] text-[#29150B] hover:bg-[#FFFBEB]/60'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                                isSelected
                                  ? 'bg-[#C2410C] text-white'
                                  : 'bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12]'
                              }`}
                            >
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-sm sm:text-[15px]">{optText}</span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#FDE68A] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleMark}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg border flex items-center gap-1.5 transition-colors cursor-pointer ${
                        marked[currentIdx]
                          ? 'bg-[#FEF3C7] border-[#D97706] text-[#7C2D12]'
                          : 'bg-white border-[#FED7AA] text-[#7C2D12] hover:bg-[#FFFBEB]'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>
                        {marked[currentIdx]
                          ? isHi
                            ? 'चिह्नित'
                            : 'Marked'
                          : isHi
                            ? 'समीक्षा हेतु चिह्नित करें'
                            : 'Mark for Review'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearResponse}
                      className="px-3 py-2 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isHi ? 'साफ़ करें' : 'Clear'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                      className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] disabled:opacity-40 cursor-pointer"
                    >
                      {isHi ? 'पिछला' : 'Previous'}
                    </button>
                    {currentIdx < testQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setCurrentIdx((i) => Math.min(testQuestions.length - 1, i + 1))}
                        className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#C2410C] text-white hover:bg-[#9A3412] cursor-pointer"
                      >
                        {isHi ? 'सहेजें व अगला' : 'Save & Next'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleRequestSubmit}
                        className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#7C2D12] text-white hover:bg-[#5B1F0B] cursor-pointer"
                      >
                        {isHi ? 'CBT टेस्ट जमा करें' : 'Submit CBT Test'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right-side CBT Question Palette */}
              <div className="lg:col-span-4 p-5 bg-[#FFFBEB] flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#7C2D12]">
                      {isHi ? 'CBT प्रश्न पैलेट' : 'CBT Question Palette'}
                    </h3>
                    <span className="text-xs text-[#7C2D12]/80 tabular-nums">
                      {Object.keys(answers).length}/{testQuestions.length}{' '}
                      {isHi ? 'उत्तरित' : 'Answered'}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {testQuestions.map((_, idx) => {
                      const isAnswered = answers[idx] !== undefined;
                      const isMarked = Boolean(marked[idx]);
                      const isCurrent = idx === currentIdx;
                      let style = 'bg-white border-[#FED7AA] text-[#7C2D12]';
                      if (isMarked) {
                        style = 'bg-[#FEF3C7] border-[#D97706] text-[#7C2D12]';
                      } else if (isAnswered) {
                        style = 'bg-[#C2410C] border-[#C2410C] text-white';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCurrentIdx(idx)}
                          className={`h-10 rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer ${style} ${
                            isCurrent ? 'ring-2 ring-[#7C2D12] ring-offset-1' : ''
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-[#FDE68A] space-y-2 text-xs text-[#3F2417]">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-[#C2410C]" />
                        <span>{isHi ? 'उत्तरित' : 'Answered'}</span>
                      </span>
                      <span className="font-bold tabular-nums">{Object.keys(answers).length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-[#FEF3C7] border border-[#D97706]" />
                        <span>{isHi ? 'समीक्षा हेतु चिह्नित' : 'Marked for Review'}</span>
                      </span>
                      <span className="font-bold tabular-nums">
                        {Object.values(marked).filter(Boolean).length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-white border border-[#FED7AA]" />
                        <span>{isHi ? 'अनुत्तरित' : 'Not Answered'}</span>
                      </span>
                      <span className="font-bold tabular-nums">
                        {testQuestions.length - Object.keys(answers).length}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="w-full py-2.5 px-4 bg-[#7C2D12] hover:bg-[#5B1F0B] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  {isHi ? 'पूर्ण करें व स्कोरकार्ड देखें' : 'Finish & View Scorecard'}
                </button>
              </div>
            </div>
          )
        ) : (
          /* ================= RESULT & SOLUTION REVIEW ================= */
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                  <Award className="w-4 h-4" />
                  <span>
                    {isOmr
                      ? isHi
                        ? 'OMR मूल्यांकन पूर्ण'
                        : 'OMR Evaluation Complete'
                      : isHi
                        ? 'ऑनलाइन CBT मूल्यांकन पूर्ण'
                        : 'Online CBT Evaluation Complete'}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#29150B]">
                  {isHi ? 'स्कोर:' : 'Score:'} <span className="tabular-nums">{stats.score}</span> /{' '}
                  <span className="tabular-nums">{test.totalMarks}</span>
                </h3>
                <p className="text-sm text-[#7C2D12]/85">
                  {isHi
                    ? `${stats.correct} सही · ${stats.wrong} गलत · ${stats.accuracy}% सटीकता`
                    : `${stats.correct} Correct · ${stats.wrong} Incorrect · ${stats.accuracy}% Accuracy`}
                  {isOmr && (
                    <span>
                      {' '}
                      · {stats.optionECount} {isHi ? 'विकल्प E (सुरक्षित)' : 'Option E (Safe)'} ·{' '}
                      <strong className={stats.blankCount > 0 ? 'text-[#B91C1C]' : 'text-[#15803D]'}>
                        {stats.blankCount} {isHi ? 'खाली' : 'Blank'}
                        {stats.blankCount > 0
                          ? isHi
                            ? ' (-1/3 कटौती)'
                            : ' (-1/3 Penalty)'
                          : ''}
                      </strong>
                    </span>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isGuest && onPromptRegister && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onPromptRegister();
                    }}
                    className="px-4 py-2.5 text-sm font-semibold bg-[#C2410C] text-white rounded-lg hover:bg-[#9A3412] transition-colors cursor-pointer"
                  >
                    {isHi ? 'स्कोर सहेजें व रैंक देखें' : 'Save Score & Unlock Rank'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-semibold border border-[#FED7AA] bg-white text-[#7C2D12] rounded-lg hover:bg-[#FFFBEB] cursor-pointer"
                >
                  {isHi ? 'स्कोरकार्ड बंद करें' : 'Close Scorecard'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-[#29150B]">
                  {isHi ? 'विस्तृत द्विभाषी समाधान' : 'Detailed Bilingual Solutions'}
                </h4>
                <span className="text-xs text-[#7C2D12] flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5" />
                  <span>
                    {isHi ? 'ऊपर से कभी भी EN / हिंदी बदलें' : 'Toggle EN / हिंदी above anytime'}
                  </span>
                </span>
              </div>

              {testQuestions.map((q, idx) => {
                const chosen = answers[idx];
                const isOptionE = chosen === OPTION_E_INDEX;
                const isCorrect = chosen === q.correctIndex;
                const opts = lang === 'hi' ? q.optionsHi : q.optionsEn;
                return (
                  <div
                    key={q.id}
                    className="border border-[#FED7AA] rounded-xl p-5 space-y-3 bg-white"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-semibold text-[#29150B]">
                        <span className="tabular-nums mr-1.5">
                          {isHi ? `प्र.${idx + 1}` : `Q${idx + 1}.`}
                        </span>
                        {lang === 'hi' ? q.questionHi : q.questionEn}
                      </p>
                      <span
                        className={`text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 ${
                          chosen === undefined
                            ? isOmr
                              ? 'text-[#B91C1C]'
                              : 'text-[#7C2D12]/70'
                            : isOptionE
                              ? 'text-[#D97706]'
                              : isCorrect
                                ? 'text-[#15803D]'
                                : 'text-[#B91C1C]'
                        }`}
                      >
                        {chosen === undefined ? (
                          isOmr
                            ? isHi
                              ? 'खाली (-1/3 कटौती)'
                              : 'Blank (-1/3 Penalty)'
                            : isHi
                              ? 'छोड़ा गया'
                              : 'Skipped'
                        ) : isOptionE ? (
                          isHi ? 'विकल्प E (कोई कटौती नहीं)' : 'Option E (No Penalty)'
                        ) : isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{isHi ? 'सही' : 'Correct'}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>{isHi ? 'गलत' : 'Incorrect'}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="text-xs space-y-1 text-[#3F2417]">
                      <p>
                        <strong className="text-[#15803D]">
                          {isHi ? 'सही उत्तर:' : 'Correct Answer:'}
                        </strong>{' '}
                        {String.fromCharCode(65 + q.correctIndex)}. {opts[q.correctIndex]}
                      </p>
                      {chosen !== undefined && !isOptionE && !isCorrect && (
                        <p>
                          <strong className="text-[#B91C1C]">
                            {isHi ? 'आपका चयन:' : 'Your Selection:'}
                          </strong>{' '}
                          {String.fromCharCode(65 + chosen)}. {opts[chosen]}
                        </p>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed text-[#3F2417] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg p-3">
                      <strong>{isHi ? 'व्याख्या:' : 'Explanation:'}</strong>{' '}
                      {lang === 'hi' ? q.explanationHi : q.explanationEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5th Option (E) Warning Modal for Blank OMR Questions */}
        {showOptionEWarning && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#29150B]/70 backdrop-blur-xs p-4"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="option-e-warning-title"
          >
            <div className="bg-white border-2 border-[#C2410C] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/50 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-[#C2410C]" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#C2410C] uppercase tracking-wide">
                    {isHi ? '5वां विकल्प (E) OMR नियम चेतावनी' : '5th Option (E) OMR Rule Warning'}
                  </p>
                  <h3 id="option-e-warning-title" className="text-base font-bold text-[#29150B]">
                    {isHi
                      ? `${blankCountNow} प्रश्न खाली छोड़े गए हैं!`
                      : `${blankCountNow} blank question${blankCountNow > 1 ? 's' : ''} left!`}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#3F2417] leading-relaxed bg-[#FFFBEB] border border-[#FED7AA] rounded-xl p-3.5">
                <AlertTriangle className="w-4 h-4 text-[#D97706] inline mr-1.5 -mt-0.5" />
                <strong>
                  {isHi
                    ? `${blankCountNow} प्रश्न खाली हैं — वास्तविक परीक्षा में विकल्प E भरे बिना प्रश्न खाली छोड़ने पर 1/3 नेगेटिव मार्किंग लगती है!`
                    : `${blankCountNow} blank question${blankCountNow > 1 ? 's' : ''} left — in the real exam, leaving a question blank without filling Option E attracts 1/3 negative marking!`}
                </strong>
              </p>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const firstBlank = getBlankIndices()[0];
                    if (firstBlank !== undefined) setCurrentIdx(firstBlank);
                    setShowOptionEWarning(false);
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl cursor-pointer"
                >
                  {isHi
                    ? 'वापस जाएं और विकल्प E स्वयं भरें'
                    : 'Go Back & Fill Option E Manually'}
                </button>
                <button
                  type="button"
                  onClick={handleAutoFillOptionE}
                  className="w-full py-2.5 px-4 text-xs font-semibold bg-[#FFFBEB] border border-[#D97706] text-[#7C2D12] hover:bg-[#FEF3C7] rounded-xl cursor-pointer"
                >
                  {isHi
                    ? `सभी ${blankCountNow} खाली पंक्तियों में विकल्प E स्वतः भरें`
                    : `Auto-Fill ${blankCountNow} Blank Row${blankCountNow > 1 ? 's' : ''} with Option E & Review`}
                </button>
                <button
                  type="button"
                  onClick={finalizeSubmit}
                  className="w-full py-2 px-4 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] rounded-xl cursor-pointer"
                >
                  {isHi
                    ? 'फिर भी जमा करें (1/3 नेगेटिव कटौती लागू करें)'
                    : 'Submit Anyway (Apply 1/3 Negative Penalty)'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

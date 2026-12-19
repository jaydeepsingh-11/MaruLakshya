import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  HelpCircle,
  Languages,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { CurrentAffairsArticle, SiteSettings } from '../../types';
import { SafeImage } from '../ui/JharokhaMotif';
import { FormattedText } from '../ui/FormattedText';
import { localizeCategory, localizeCommonText, useLanguage } from '../../contexts/LanguageContext';

interface CurrentAffairsModalProps {
  article: CurrentAffairsArticle | null;
  siteSettings: SiteSettings;
  onClose: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

export const CurrentAffairsModal: React.FC<CurrentAffairsModalProps> = ({
  article,
  siteSettings,
  onClose,
  isBookmarked = false,
  onToggleBookmark,
}) => {
  const { isHi } = useLanguage();
  const [lang, setLang] = useState<'bilingual' | 'en' | 'hi'>(isHi ? 'hi' : 'bilingual');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setQuizAnswers({});
    setLang(isHi ? 'hi' : 'bilingual');
  }, [article?.id, isHi]);

  if (!article) return null;

  const mcqs = Array.isArray(article.mcqs) ? article.mcqs : [];
  const answeredCount = mcqs.filter((q) => quizAnswers[q.id] !== undefined).length;
  const correctCount = mcqs.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ca-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#FED7AA] rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#FED7AA] bg-[#FFFBEB]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#7C2D12] min-w-0 truncate">
            <span>{localizeCategory(article.category, isHi)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{localizeCommonText(article.date, isHi)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{localizeCommonText(article.readTime, isHi)}</span>
            {article.aiGenerated && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#C2410C] font-semibold">
                  <Sparkles className="w-3 h-3 text-[#D97706]" />
                  <span>{isHi ? 'AI सत्यापित सार' : 'AI Verified Digest'}</span>
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 p-1 bg-white border border-[#FED7AA] rounded-lg">
              {(['bilingual', 'en', 'hi'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLang(mode)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === mode
                      ? 'bg-[#C2410C] text-white'
                      : 'text-[#7C2D12] hover:bg-[#FFFBEB]'
                  }`}
                >
                  {mode === 'bilingual' ? 'EN + हिंदी' : mode === 'en' ? 'English' : 'हिंदी'}
                </button>
              ))}
            </div>

            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(article.id)}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'bg-[#FEF3C7] border-[#D97706] text-[#7C2D12]'
                    : 'bg-white border-[#FED7AA] text-[#7C2D12] hover:bg-[#FFFBEB]'
                }`}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-[#D97706] text-[#D97706]' : ''}`} />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] transition-colors cursor-pointer"
              aria-label="Close article modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-6 py-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-[#FDE68A] h-56 sm:h-64 w-full">
            <SafeImage
              src={article.imageUrl}
              alt={article.title}
              fallbackLabel={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            {(lang === 'en' || lang === 'bilingual') && (
              <h2
                id="ca-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#29150B] leading-snug text-balance"
              >
                {article.title}
              </h2>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <h3 className="text-lg sm:text-xl font-semibold text-[#7C2D12] leading-snug">
                {article.titleHi}
              </h3>
            )}
            <p className="text-xs font-medium text-[#C2410C] pt-1 flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isHi ? 'परीक्षा उपयोगिता:' : 'Exam Relevance:'} {article.examRelevance}
              </span>
            </p>
          </div>

          <div className="space-y-4 text-[15px] leading-relaxed text-[#3F2417]">
            {(lang === 'en' || lang === 'bilingual') && (
              <div className="space-y-3">
                {article.fullContent.map((para, idx) => (
                  <FormattedText key={`en-${idx}`} content={para} />
                ))}
              </div>
            )}

            {(lang === 'hi' || lang === 'bilingual') && (
              <div className="space-y-3 pt-4 border-t border-[#FDE68A]">
                <p className="text-xs font-semibold text-[#7C2D12]">
                  हिंदी सारांश एवं परीक्षा बिंदु
                </p>
                {article.fullContentHi.map((para, idx) => (
                  <FormattedText
                    key={`hi-${idx}`}
                    content={para}
                    className="text-[#3F2417]"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-5 space-y-2.5">
            <h4 className="text-sm font-semibold text-[#7C2D12]">
              {isHi ? 'RPSC एवं RSSB मुख्य रिवीजन तथ्य' : 'Key Revision Facts for RPSC & RSSB'}
            </h4>
            <ul className="space-y-2">
              {article.keyFacts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3F2417]">
                  <Check className="w-4 h-4 text-[#C2410C] mt-0.5 shrink-0" />
                  <FormattedText content={fact} inline />
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Quick 3-MCQ Quiz */}
          {mcqs.length > 0 && (
            <div className="border-2 border-[#FED7AA] bg-[#FFFBEB] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#FDE68A]">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-[#7C2D12] flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#C2410C]" />
                    <span>
                      {isHi
                        ? `त्वरित ${mcqs.length}-प्रश्न क्विज़ — अपनी तैयारी जांचें`
                        : `Quick ${mcqs.length}-MCQ Quiz — Test Yourself Now`}
                    </span>
                  </h4>
                  <p className="text-xs text-[#5C3A28]">
                    {isHi
                      ? 'तुरंत व्याख्या सहित उत्तर देखने के लिए कोई विकल्प चुनें।'
                      : 'Select an option below to check your understanding with instant explanations.'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#FED7AA] text-xs font-bold text-[#C2410C] tabular-nums">
                    {isHi
                      ? `स्कोर: ${correctCount}/${mcqs.length} (${answeredCount} हल)`
                      : `Score: ${correctCount}/${mcqs.length} (${answeredCount} answered)`}
                  </span>
                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setQuizAnswers({})}
                      className="px-2.5 py-1 rounded-lg border border-[#FED7AA] bg-white hover:bg-[#FEF3C7] text-xs font-semibold text-[#7C2D12] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{isHi ? 'रीसेट' : 'Reset'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {mcqs.map((q, qIdx) => {
                  const picked = quizAnswers[q.id];
                  const isAnswered = picked !== undefined;

                  return (
                    <div
                      key={q.id}
                      className="bg-white border border-[#FED7AA] rounded-xl p-4 space-y-3"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-[#C2410C]">
                          {isHi ? `प्रश्न ${qIdx + 1}` : `Question ${qIdx + 1}`}
                        </p>
                        {(lang === 'en' || lang === 'bilingual') && (
                          <FormattedText
                            content={q.questionEn}
                            className="text-sm font-semibold text-[#29150B]"
                          />
                        )}
                        {(lang === 'hi' || lang === 'bilingual') && q.questionHi && (
                          <FormattedText
                            content={q.questionHi}
                            className="text-xs font-medium text-[#7C2D12]"
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.optionsEn.map((optEn, oIdx) => {
                          const optHi = q.optionsHi?.[oIdx];
                          const isPicked = picked === oIdx;
                          const isCorrectOption = q.correctIndex === oIdx;

                          let btnClasses =
                            'border-[#FED7AA] bg-[#FFFBEB]/60 hover:border-[#C2410C] text-[#29150B]';
                          if (isAnswered) {
                            if (isCorrectOption) {
                              btnClasses =
                                'border-[#16A34A] bg-[#DCFCE7] text-[#14532D] font-semibold';
                            } else if (isPicked) {
                              btnClasses =
                                'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
                            } else {
                              btnClasses =
                                'border-[#FED7AA]/60 bg-white text-[#5C3A28]/80 opacity-80';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={isAnswered}
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`text-left px-3 py-2.5 rounded-xl border text-xs transition-colors flex items-start gap-2 ${
                                isAnswered ? 'cursor-default' : 'cursor-pointer'
                              } ${btnClasses}`}
                            >
                              <span className="font-bold shrink-0">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              <span className="flex-1 min-w-0 space-y-0.5 break-words whitespace-normal">
                                {(lang === 'en' || lang === 'bilingual') && (
                                  <span className="block">
                                    <FormattedText inline content={optEn} />
                                  </span>
                                )}
                                {(lang === 'hi' || lang === 'bilingual') &&
                                  optHi &&
                                  optHi !== optEn && (
                                    <span className="block text-[11px] opacity-85">
                                      <FormattedText inline content={optHi} />
                                    </span>
                                  )}
                              </span>
                              {isAnswered && isCorrectOption && (
                                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                              )}
                              {isAnswered && isPicked && !isCorrectOption && (
                                <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-lg p-3 text-xs space-y-1">
                          <p className="font-bold text-[#7C2D12]">
                            {picked === q.correctIndex
                              ? isHi
                                ? 'सही उत्तर!'
                                : 'Correct Answer!'
                              : isHi
                                ? 'व्याख्या'
                                : 'Explanation'}
                          </p>
                          {(lang === 'en' || lang === 'bilingual') && (
                            <FormattedText
                              content={q.explanationEn}
                              className="text-[#3F2417]"
                            />
                          )}
                          {(lang === 'hi' || lang === 'bilingual') && q.explanationHi && (
                            <FormattedText
                              content={q.explanationHi}
                              className="text-[#7C2D12]"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#FED7AA] bg-[#FFFBEB] flex items-center justify-between gap-4">
          <span className="text-xs text-[#7C2D12]/80">
            {siteSettings.siteName}{' '}
            {isHi ? 'दैनिक राजस्थान करेंट अफेयर्स' : 'Daily Rajasthan Current Affairs'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold bg-[#C2410C] text-white rounded-lg hover:bg-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isHi ? 'लेख बंद करें' : 'Close Article'}
          </button>
        </div>
      </div>
    </div>
  );
};

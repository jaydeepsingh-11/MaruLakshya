import React, { useState } from 'react';
import { Bookmark, Check, Languages, X } from 'lucide-react';
import { CurrentAffairsArticle } from '../../types';
import { SafeImage } from '../ui/JharokhaMotif';

interface CurrentAffairsModalProps {
  article: CurrentAffairsArticle | null;
  onClose: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

export const CurrentAffairsModal: React.FC<CurrentAffairsModalProps> = ({
  article,
  onClose,
  isBookmarked = false,
  onToggleBookmark,
}) => {
  const [lang, setLang] = useState<'bilingual' | 'en' | 'hi'>('bilingual');

  if (!article) return null;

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
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.date}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readTime}</span>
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
              <span>Exam Relevance: {article.examRelevance}</span>
            </p>
          </div>

          <div className="space-y-4 text-[15px] leading-relaxed text-[#3F2417]">
            {(lang === 'en' || lang === 'bilingual') && (
              <div className="space-y-3">
                {article.fullContent.map((para, idx) => (
                  <p key={`en-${idx}`}>{para}</p>
                ))}
              </div>
            )}

            {(lang === 'hi' || lang === 'bilingual') && (
              <div className="space-y-3 pt-4 border-t border-[#FDE68A]">
                <p className="text-xs font-semibold text-[#7C2D12]">
                  हिंदी सारांश एवं परीक्षा बिंदु
                </p>
                {article.fullContentHi.map((para, idx) => (
                  <p key={`hi-${idx}`} className="text-[#3F2417]">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-5 space-y-2.5">
            <h4 className="text-sm font-semibold text-[#7C2D12]">
              Key Revision Facts for RPSC &amp; RSSB
            </h4>
            <ul className="space-y-2">
              {article.keyFacts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3F2417]">
                  <Check className="w-4 h-4 text-[#C2410C] mt-0.5 shrink-0" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#FED7AA] bg-[#FFFBEB] flex items-center justify-between gap-4">
          <span className="text-xs text-[#7C2D12]/80">
            MaruLakshya Daily Rajasthan Current Affairs
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold bg-[#C2410C] text-white rounded-lg hover:bg-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
};

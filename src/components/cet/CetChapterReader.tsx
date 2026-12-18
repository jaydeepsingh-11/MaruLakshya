import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  List,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { CET_CHAPTERS, CetChapter, CetLangView, CetRevisionTable } from '../../data/cetStudy';

interface CetChapterReaderProps {
  chapter: CetChapter;
  completedChapterIds: number[];
  langView: CetLangView;
  onChangeLangView: (next: CetLangView) => void;
  onSelectChapter: (chapterId: number) => void;
  onToggleComplete: (chapterId: number) => void;
  onStartChapterQuiz: (chapterId: number, mode: 'practice' | 'exam') => void;
}

const TableAccordion: React.FC<{
  table: CetRevisionTable;
  langView: CetLangView;
}> = ({ table, langView }) => {
  const [open, setOpen] = useState(true);
  const showHi = langView === 'hi' || langView === 'both';
  const showEn = langView === 'en' || langView === 'both';
  const headers = langView === 'hi' ? table.headersHi : table.headersEn;

  return (
    <div className="w-full max-w-full min-w-0 rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 bg-[#F3ECE1] hover:bg-[#EDE3D3] text-left transition-colors cursor-pointer"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#6D1A2B] break-words whitespace-normal">
              {showHi ? table.titleHi : table.titleEn}
            </span>
            {table.pyqBadge && (
              <span className="px-2 py-0.5 rounded-md bg-[#C59B27]/15 border border-[#C59B27]/40 text-[#6D1A2B] text-[10px] font-bold shrink-0">
                {table.pyqBadge}
              </span>
            )}
          </div>
          {showHi && showEn && (
            <p className="text-xs text-[#5C5346] mt-0.5 break-words whitespace-normal">
              {table.titleEn}
            </p>
          )}
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[#6D1A2B] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#6D1A2B] shrink-0" />
        )}
      </button>

      {open && (
        <div className="p-3 sm:p-4 space-y-3">
          {/* Mobile stacked card layout (< 640px) to guarantee ZERO horizontal overflow */}
          <div className="sm:hidden space-y-2.5">
            {table.rows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3 space-y-1.5 min-w-0"
              >
                {headers.map((header, cIdx) => {
                  const valHi = row.hi[cIdx] ?? '';
                  const valEn = row.en[cIdx] ?? '';
                  return (
                    <div key={cIdx} className="text-xs leading-relaxed break-words whitespace-normal">
                      <span className="font-bold text-[#6D1A2B]">{header}: </span>
                      <span className="text-[#1F2421]">
                        {langView === 'hi'
                          ? valHi
                          : langView === 'en'
                            ? valEn
                            : valHi === valEn
                              ? valHi
                              : `${valHi} (${valEn})`}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Tablet / Desktop horizontal-safe table wrapper */}
          <div className="hidden sm:block w-full overflow-x-auto">
            <table className="w-full min-w-[500px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F4EC] border-b border-[#E5D9C5] text-[#6D1A2B]">
                  {headers.map((h, i) => (
                    <th key={i} className="py-2.5 px-3 font-bold break-words whitespace-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5D9C5]/70">
                {table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#FDFBF7]">
                    {headers.map((_, cIdx) => {
                      const valHi = row.hi[cIdx] ?? '';
                      const valEn = row.en[cIdx] ?? '';
                      return (
                        <td
                          key={cIdx}
                          className="py-2.5 px-3 text-[#1F2421] align-top break-words whitespace-normal leading-relaxed"
                        >
                          {showHi && <span className="font-medium block">{valHi}</span>}
                          {showEn && (!showHi || valEn !== valHi) && (
                            <span
                              className={
                                showHi
                                  ? 'text-xs text-[#5C5346] block mt-0.5'
                                  : 'font-medium block'
                              }
                            >
                              {valEn}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export const CetChapterReader: React.FC<CetChapterReaderProps> = ({
  chapter,
  completedChapterIds,
  langView,
  onChangeLangView,
  onSelectChapter,
  onToggleComplete,
  onStartChapterQuiz,
}) => {
  const [tocOpen, setTocOpen] = useState(false);
  const isCompleted = completedChapterIds.includes(chapter.id);
  const showHi = langView === 'hi' || langView === 'both';
  const showEn = langView === 'en' || langView === 'both';

  const prevChapter = CET_CHAPTERS.find((c) => c.id === chapter.id - 1);
  const nextChapter = CET_CHAPTERS.find((c) => c.id === chapter.id + 1);

  const jumpToPart = (partId: string) => {
    setTocOpen(false);
    const el = document.getElementById(partId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full max-w-full min-w-0 space-y-5">
      {/* Sticky reader toolbar */}
      <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="min-h-[44px] px-3 rounded-xl border border-[#E5D9C5] bg-[#F3ECE1] hover:bg-[#EDE3D3] text-[#6D1A2B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <List className="w-4 h-4 shrink-0" />
            <span>{showHi ? 'विषय सूची' : 'Contents'}</span>
          </button>
          <span className="text-xs font-bold text-[#B84A39] truncate">
            {chapter.code} • Ch {chapter.id}/9
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Bilingual Reading Toggle */}
          <div
            className="inline-flex items-center p-0.5 rounded-xl border border-[#E5D9C5] bg-[#F8F4EC]"
            role="group"
            aria-label="Reading language mode"
          >
            {(
              [
                { id: 'hi', label: 'हिंदी' },
                { id: 'both', label: 'द्विभाषी' },
                { id: 'en', label: 'EN' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLangView(opt.id)}
                className={`min-h-[38px] px-2.5 sm:px-3 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  langView === opt.id
                    ? 'bg-[#6D1A2B] text-white'
                    : 'text-[#5C5346] hover:text-[#6D1A2B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                : 'bg-[#FFFFFF] border-[#C59B27] text-[#6D1A2B] hover:bg-[#F3ECE1]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {isCompleted
                ? showHi
                  ? 'पूर्ण ✓'
                  : 'Completed ✓'
                : showHi
                  ? 'पूर्ण चिह्नित करें'
                  : 'Mark Completed'}
            </span>
          </button>
        </div>
      </div>

      {/* Table of Contents Drawer */}
      {tocOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Table of Contents"
        >
          <div className="w-80 max-w-[88vw] h-full bg-[#FDFBF7] border-r border-[#E5D9C5] shadow-2xl flex flex-col">
            <div className="px-4 py-3.5 border-b border-[#E5D9C5] bg-[#F3ECE1] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-[#6D1A2B] shrink-0" />
                <span className="text-sm font-bold text-[#6D1A2B] truncate">
                  {showHi ? '9 अध्याय • विषय सूची' : '9 Chapters • Contents'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#6D1A2B] hover:bg-[#FFFFFF] cursor-pointer"
                aria-label="Close contents"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {CET_CHAPTERS.map((ch) => {
                const active = ch.id === chapter.id;
                const done = completedChapterIds.includes(ch.id);
                return (
                  <div
                    key={ch.id}
                    className={`rounded-xl border transition-colors ${
                      active
                        ? 'border-[#6D1A2B] bg-[#FFFFFF]'
                        : 'border-[#E5D9C5] bg-[#F8F4EC]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectChapter(ch.id);
                        setTocOpen(false);
                      }}
                      className="w-full min-h-[48px] px-3 py-2.5 flex items-start justify-between gap-2 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-[#B84A39]">
                          {ch.code} · {ch.mcqs.length} MCQs
                        </p>
                        <p className="text-xs font-bold text-[#1F2421] break-words whitespace-normal">
                          {showHi ? ch.titleHi : ch.titleEn}
                        </p>
                      </div>
                      {done && (
                        <CheckCircle2 className="w-4 h-4 text-[#1F5C3A] shrink-0 mt-0.5" />
                      )}
                    </button>
                    {active && ch.parts.length > 0 && (
                      <div className="px-3 pb-2.5 pt-1 border-t border-[#E5D9C5]/70 space-y-1">
                        {ch.parts.map((pt) => (
                          <button
                            key={pt.id}
                            type="button"
                            onClick={() => jumpToPart(pt.id)}
                            className="w-full min-h-[36px] text-left text-[11px] font-medium text-[#5C5346] hover:text-[#6D1A2B] px-2 py-1 rounded-lg hover:bg-[#F3ECE1] break-words whitespace-normal cursor-pointer"
                          >
                            {showHi ? pt.partLabelHi : pt.partLabelEn}:{' '}
                            {showHi ? pt.titleHi : pt.titleEn}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div
            className="flex-1 bg-[#1F2421]/50 backdrop-blur-xs"
            onClick={() => setTocOpen(false)}
          />
        </div>
      )}

      {/* Book-Style Chapter Header */}
      <article className="w-full max-w-full min-w-0 rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-[#6D1A2B] text-[#FDFBF7] text-[11px] font-bold">
            {chapter.code}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#F3ECE1] border border-[#E5D9C5] text-[#6D1A2B] text-[11px] font-bold">
            {showHi ? chapter.weightageHi : chapter.weightageEn}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#C59B27]/15 border border-[#C59B27]/40 text-[#6D1A2B] text-[11px] font-bold">
            {chapter.mcqs.length} {showHi ? 'OMR प्रश्न' : 'OMR MCQs'}
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="text-lg sm:text-2xl font-extrabold text-[#1F2421] leading-snug break-words whitespace-normal">
            {showHi ? chapter.titleHi : chapter.titleEn}
          </h1>
          {showHi && showEn && (
            <p className="text-sm font-semibold text-[#5C5346] break-words whitespace-normal">
              {chapter.titleEn}
            </p>
          )}
        </div>

        <div className="cet-prose text-[#5C5346] space-y-1.5 border-l-4 border-[#C59B27] pl-3.5 py-0.5">
          {showHi && <p className="break-words whitespace-normal">{chapter.overviewHi}</p>}
          {showEn && (
            <p className="text-sm text-[#5C5346]/90 break-words whitespace-normal">
              {chapter.overviewEn}
            </p>
          )}
        </div>

        {/* Action Strip */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onStartChapterQuiz(chapter.id, 'practice')}
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 shrink-0" />
            <span>
              {showHi
                ? `अभ्यास मोड: ${chapter.mcqs.length} MCQs हल करें`
                : `Practice ${chapter.mcqs.length} Chapter MCQs`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onStartChapterQuiz(chapter.id, 'exam')}
            className="sm:flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#B84A39] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-[#B84A39] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {showHi ? 'OMR परीक्षा मोड (5 विकल्प)' : 'Timed 5-Option OMR Exam'}
            </span>
          </button>
        </div>
      </article>

      {/* Chapter Parts & Quick Revision Tables */}
      <div className="space-y-5">
        {chapter.parts.map((part) => (
          <section
            key={part.id}
            id={part.id}
            className="w-full max-w-full min-w-0 rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] p-4 sm:p-6 space-y-4 scroll-mt-20"
          >
            <div className="border-b border-[#E5D9C5] pb-3 space-y-1">
              <p className="text-xs font-bold text-[#B84A39]">
                {showHi ? part.partLabelHi : part.partLabelEn}
              </p>
              <h2 className="text-base sm:text-xl font-bold text-[#6D1A2B] break-words whitespace-normal">
                {showHi ? part.titleHi : part.titleEn}
              </h2>
              {showHi && showEn && (
                <p className="text-xs sm:text-sm font-medium text-[#5C5346] break-words whitespace-normal">
                  {part.titleEn}
                </p>
              )}
            </div>

            <div className="cet-prose space-y-1.5">
              {showHi && <p className="break-words whitespace-normal">{part.summaryHi}</p>}
              {showEn && (
                <p className="text-sm text-[#5C5346] break-words whitespace-normal">
                  {part.summaryEn}
                </p>
              )}
            </div>

            {/* Key Revision Pointers */}
            <div className="space-y-2.5">
              {part.keyPoints.map((kp, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] p-3.5 space-y-1.5 min-w-0"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#6D1A2B]">
                      {showHi ? `मुख्य बिंदु ${idx + 1}` : `Key Point ${idx + 1}`}
                    </span>
                    {kp.pyqBadge && (
                      <span className="px-2 py-0.5 rounded-md bg-[#C59B27]/15 border border-[#C59B27]/45 text-[#6D1A2B] text-[10px] font-bold shrink-0">
                        {kp.pyqBadge}
                      </span>
                    )}
                  </div>
                  {showHi && (
                    <p className="text-sm sm:text-base text-[#1F2421] leading-relaxed break-words whitespace-normal">
                      {kp.hi}
                    </p>
                  )}
                  {showEn && (
                    <p
                      className={
                        showHi
                          ? 'text-xs sm:text-sm text-[#5C5346] leading-relaxed break-words whitespace-normal'
                          : 'text-sm sm:text-base text-[#1F2421] leading-relaxed break-words whitespace-normal'
                      }
                    >
                      {kp.en}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Collapsible Revision Tables */}
            {part.tables.length > 0 && (
              <div className="space-y-3 pt-1">
                {part.tables.map((tbl) => (
                  <TableAccordion key={tbl.id} table={tbl} langView={langView} />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Previous / Next Chapter Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => onSelectChapter(prevChapter.id)}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#E5D9C5] bg-[#FFFFFF] hover:bg-[#F3ECE1] text-left flex items-center gap-2.5 cursor-pointer min-w-0"
          >
            <ChevronLeft className="w-4 h-4 text-[#6D1A2B] shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-[#5C5346]">
                {showHi ? 'पिछला अध्याय' : 'Previous Chapter'}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#1F2421] truncate">
                {showHi ? prevChapter.titleHi : prevChapter.titleEn}
              </p>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextChapter && (
          <button
            type="button"
            onClick={() => onSelectChapter(nextChapter.id)}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#6D1A2B] bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7] text-right flex items-center justify-end gap-2.5 cursor-pointer min-w-0"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-[#F3ECE1]/80">
                {showHi ? 'अगला अध्याय' : 'Next Chapter'}
              </p>
              <p className="text-xs sm:text-sm font-bold truncate">
                {showHi ? nextChapter.titleHi : nextChapter.titleEn}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};

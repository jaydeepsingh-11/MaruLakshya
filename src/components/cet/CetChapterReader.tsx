import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  List,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import {
  CET_CHAPTERS,
  CetChapter,
  CetDeepSection,
  CetLangView,
  CetRevisionTable,
} from '../../data/cetStudy';
import { deduplicateQuestions } from '../../lib/cetDeduplicate';
import { FormattedText } from '../ui/FormattedText';

type BookFontScale = 'sm' | 'md' | 'lg';

const FONT_CLASS: Record<BookFontScale, string> = {
  sm: 'text-[14.5px] sm:text-[15px]',
  md: 'text-[15.5px] sm:text-[16.5px]',
  lg: 'text-[17px] sm:text-[18.5px]',
};

interface CetChapterReaderProps {
  chapter: CetChapter;
  completedChapterIds: number[];
  langView: CetLangView;
  hasProAccess?: boolean;
  onChangeLangView: (next: CetLangView) => void;
  onSelectChapter: (chapterId: number) => void;
  onToggleComplete: (chapterId: number) => void;
  onStartChapterQuiz: (chapterId: number, mode: 'practice' | 'exam', customCount?: number, pyqOnly?: boolean) => void;
}

const TableAppendix: React.FC<{
  table: CetRevisionTable;
  langView: CetLangView;
  defaultOpen: boolean;
}> = ({ table, langView, defaultOpen }) => {
  const [open, setOpen] = useState(defaultOpen);
  useEffect(() => {
    setOpen(defaultOpen);
  }, [defaultOpen]);

  const showHi = langView === 'hi' || langView === 'both';
  const showEn = langView === 'en' || langView === 'both';
  const headers = langView === 'hi' ? table.headersHi : table.headersEn;

  return (
    <div className="w-full max-w-full min-w-0 rounded-xl border border-[#E5D9C5] bg-[#FDFBF7] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full min-h-[46px] px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-3 bg-[#F6F0E4] hover:bg-[#EFE6D6] text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Table2 className="w-4 h-4 text-[#6D1A2B] shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="text-xs sm:text-sm font-semibold text-[#6D1A2B] break-words whitespace-normal">
              {showHi ? `संदर्भ तालिका: ${table.titleHi}` : `Reference Table: ${table.titleEn}`}
            </span>
            {showHi && showEn && (
              <p className="text-[11px] text-[#5C5346] break-words whitespace-normal">
                {table.titleEn}
              </p>
            )}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6D1A2B] shrink-0">
          <span className="hidden sm:inline">
            {open ? (showHi ? 'छुपाएँ' : 'Hide') : showHi ? 'देखें' : 'View'}
          </span>
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {open && (
        <div className="p-3 sm:p-4 space-y-3 bg-[#FFFFFF]">
          {/* Mobile stacked layout (< 640px) — zero horizontal overflow */}
          <div className="sm:hidden space-y-2.5">
            {table.rows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="rounded-lg border border-[#E5D9C5] bg-[#FDFBF7] p-3 space-y-1 min-w-0"
              >
                {headers.map((header, cIdx) => {
                  const valHi = row.hi[cIdx] ?? '';
                  const valEn = row.en[cIdx] ?? '';
                  return (
                    <div
                      key={cIdx}
                      className="text-xs leading-relaxed break-words whitespace-normal"
                    >
                      <span className="font-bold text-[#6D1A2B]">{header}: </span>
                      <span className="text-[#1F2421]">
                        <FormattedText
                          inline
                          content={
                            langView === 'hi'
                              ? valHi
                              : langView === 'en'
                                ? valEn
                                : valHi === valEn
                                  ? valHi
                                  : `${valHi} (${valEn})`
                          }
                        />
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Desktop / tablet table */}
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
                          {showHi && (
                            <span className="font-medium block">
                              <FormattedText inline content={valHi} />
                            </span>
                          )}
                          {showEn && (!showHi || valEn !== valHi) && (
                            <span
                              className={
                                showHi
                                  ? 'text-xs text-[#5C5346] block mt-0.5'
                                  : 'font-medium block'
                              }
                            >
                              <FormattedText inline content={valEn} />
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

const BookChapterSection: React.FC<{
  section: CetDeepSection;
  langView: CetLangView;
  fontScale: BookFontScale;
  sectionNumber: number;
  tablesOpenByDefault: boolean;
}> = ({ section, langView, fontScale, sectionNumber, tablesOpenByDefault }) => {
  const showHi = langView === 'hi' || langView === 'both';
  const showEn = langView === 'en' || langView === 'both';
  const maxParas = Math.max(section.paragraphsHi.length, section.paragraphsEn.length);

  return (
    <section
      id={section.id}
      className="w-full max-w-full min-w-0 py-7 sm:py-9 border-t border-[#E5D9C5] scroll-mt-20 space-y-5"
    >
      {/* Clean editorial section heading */}
      <header className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84A39]">
          {showHi ? `खंड ${sectionNumber}` : `Section ${sectionNumber}`}
        </p>
        <h2
          className="text-lg sm:text-2xl font-bold text-[#6D1A2B] leading-snug break-words whitespace-normal"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {showHi ? section.titleHi : section.titleEn}
        </h2>
        {showHi && showEn && (
          <p
            className="text-xs sm:text-sm italic text-[#5C5346] break-words whitespace-normal"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {section.titleEn}
          </p>
        )}
      </header>

      {/* Flowing book-style paragraphs */}
      <div className={`cet-book-prose ${FONT_CLASS[fontScale]}`}>
        {Array.from({ length: maxParas }).map((_, pIdx) => {
          const pHi = section.paragraphsHi[pIdx];
          const pEn = section.paragraphsEn[pIdx];
          return (
            <div key={pIdx} className={pIdx > 0 ? 'mt-4' : ''}>
              {showHi && pHi && (
                <FormattedText content={pHi} className="text-[#24211D]" />
              )}
              {showEn && pEn && (
                <FormattedText
                  content={pEn}
                  className={
                    showHi
                      ? 'mt-1.5 text-[0.9em] italic text-[#5C5346]'
                      : `text-[#24211D] ${pIdx === 0 ? 'cet-book-dropcap' : ''}`
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selective crisp key bullet points (like textbook margin takeaways) */}
      {section.facts && section.facts.length > 0 && (
        <div className="pt-1 pl-4 border-l-2 border-[#C59B27] space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D1A2B]">
            {showHi ? 'स्मरण योग्य मुख्य बिंदु' : 'Key Takeaways'}
          </p>
          <ul className={`space-y-2 cet-book-prose ${FONT_CLASS[fontScale]}`}>
            {section.facts.map((fact, fIdx) => (
              <li key={fIdx} className="flex items-start gap-2.5 break-words whitespace-normal">
                <span className="text-[#B84A39] font-bold mt-0.5 shrink-0">•</span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  {showHi && <FormattedText content={fact.hi} className="text-[#1F2421]" />}
                  {showEn && (
                    <FormattedText
                      content={fact.en}
                      className={
                        showHi
                          ? 'text-[0.88em] italic text-[#5C5346]'
                          : 'text-[#1F2421]'
                      }
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Compact collapsible reference tables */}
      {section.tables && section.tables.length > 0 && (
        <div className="space-y-2.5 pt-2">
          {section.tables.map((tbl) => (
            <TableAppendix
              key={tbl.id}
              table={tbl}
              langView={langView}
              defaultOpen={tablesOpenByDefault}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export const CetChapterReader: React.FC<CetChapterReaderProps> = ({
  chapter,
  completedChapterIds,
  langView,
  hasProAccess = false,
  onChangeLangView,
  onSelectChapter,
  onToggleComplete,
  onStartChapterQuiz,
}) => {
  const [tocOpen, setTocOpen] = useState(false);
  const [fontScale, setFontScale] = useState<BookFontScale>('md');
  const [tablesOpenByDefault, setTablesOpenByDefault] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [testQuestionCount, setTestQuestionCount] = useState<number>(15);
  const [testPyqOnly, setTestPyqOnly] = useState<boolean>(false);

  const totalUnique = useMemo(() => deduplicateQuestions(chapter.mcqs).length, [chapter.mcqs]);
  const resolvedCount = testQuestionCount === -1 ? totalUnique : Math.min(testQuestionCount, totalUnique);
  const resolvedMarks = resolvedCount * 2;
  const resolvedMinutes = Math.round(resolvedCount * 1.2);

  const isCompleted = completedChapterIds.includes(chapter.id);
  const showHi = langView === 'hi' || langView === 'both';
  const showEn = langView === 'en' || langView === 'both';
  const deepSections = chapter.deepSections ?? [];
  const examTraps = chapter.examTraps ?? [];
  const verifiedSources = chapter.verifiedSources ?? [];
  const totalTables =
    chapter.parts.reduce((acc, p) => acc + p.tables.length, 0) +
    deepSections.reduce((acc, d) => acc + (d.tables?.length ?? 0), 0);

  const prevChapter = CET_CHAPTERS.find((c) => c.id === chapter.id - 1);
  const nextChapter = CET_CHAPTERS.find((c) => c.id === chapter.id + 1);

  const jumpToPart = (partId: string) => {
    setTocOpen(false);
    const el = document.getElementById(partId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full max-w-4xl mx-auto min-w-0 space-y-5">
      {/* Compact Sticky Reader Controls */}
      <div className="rounded-2xl border border-[#E5D9C5] bg-[#FFFFFF] px-3 py-2.5 sm:px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="min-h-[42px] px-3 rounded-xl border border-[#E5D9C5] bg-[#F3ECE1] hover:bg-[#EDE3D3] text-[#6D1A2B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <List className="w-4 h-4 shrink-0" />
            <span>{showHi ? 'विषय सूची' : 'Contents'}</span>
          </button>
          <span className="text-xs font-bold text-[#B84A39] truncate">
            {showHi ? `अध्याय ${chapter.id}/9` : `Ch ${chapter.id}/9`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Font size controls */}
          <div
            className="inline-flex items-center rounded-xl border border-[#E5D9C5] bg-[#F8F4EC] p-0.5"
            role="group"
            aria-label="Reading font size"
          >
            {(
              [
                { id: 'sm', label: 'A−' },
                { id: 'md', label: 'A' },
                { id: 'lg', label: 'A+' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontScale(opt.id)}
                className={`min-h-[36px] min-w-[34px] px-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  fontScale === opt.id
                    ? 'bg-[#FFFFFF] text-[#6D1A2B] shadow-xs'
                    : 'text-[#5C5346] hover:text-[#6D1A2B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Tables toggle (off by default for pure book flow) */}
          <button
            type="button"
            onClick={() => setTablesOpenByDefault((v) => !v)}
            className={`min-h-[40px] px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
              tablesOpenByDefault
                ? 'bg-[#6D1A2B] border-[#6D1A2B] text-white'
                : 'bg-[#F8F4EC] border-[#E5D9C5] text-[#6D1A2B] hover:bg-[#F3ECE1]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5 shrink-0" />
            <span>
              {tablesOpenByDefault
                ? showHi
                  ? 'तालिकाएँ: खुली'
                  : 'Tables: Open'
                : showHi
                  ? 'तालिकाएँ: बंद'
                  : 'Tables: Folded'}
            </span>
          </button>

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
                className={`min-h-[36px] px-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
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
            className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                : 'bg-[#FFFFFF] border-[#C59B27] text-[#6D1A2B] hover:bg-[#F3ECE1]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">
              {isCompleted
                ? showHi
                  ? 'पूर्ण ✓'
                  : 'Completed ✓'
                : showHi
                  ? 'पूर्ण चिह्नित करें'
                  : 'Mark Complete'}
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
                  {showHi ? 'पुस्तक विषय सूची' : 'Book Contents'}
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
                const locked = ch.id > 1 && !hasProAccess;
                return (
                  <div
                    key={ch.id}
                    className={`rounded-xl border transition-colors ${
                      active
                        ? 'border-[#6D1A2B] bg-[#FFFFFF]'
                        : locked
                          ? 'border-[#C59B27]/50 bg-[#FFFBEB]'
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
                        <p className="text-[11px] font-bold text-[#B84A39] flex items-center gap-1.5 flex-wrap">
                          <span>{showHi ? `अध्याय ${ch.id}` : `Chapter ${ch.id}`} · {ch.mcqs.length} MCQs</span>
                          {ch.id === 1 ? (
                            <span className="px-1.5 py-0.5 rounded bg-[#1F5C3A]/15 text-[#1F5C3A] text-[9px] font-bold">
                              {showHi ? 'FREE' : 'FREE'}
                            </span>
                          ) : locked ? (
                            <span className="px-1.5 py-0.5 rounded bg-[#C59B27]/20 text-[#854D0E] text-[9px] font-bold inline-flex items-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" /> PRO
                            </span>
                          ) : null}
                        </p>
                        <p className="text-xs font-bold text-[#1F2421] break-words whitespace-normal">
                          {showHi ? ch.titleHi : ch.titleEn}
                        </p>
                      </div>
                      {done && (
                        <CheckCircle2 className="w-4 h-4 text-[#1F5C3A] shrink-0 mt-0.5" />
                      )}
                    </button>
                    {active && (
                      <div className="px-3 pb-2.5 pt-1 border-t border-[#E5D9C5]/70 space-y-1">
                        {ch.parts.map((pt) => (
                          <button
                            key={pt.id}
                            type="button"
                            onClick={() => jumpToPart(pt.id)}
                            className="w-full min-h-[34px] text-left text-[11px] font-medium text-[#5C5346] hover:text-[#6D1A2B] px-2 py-1 rounded-lg hover:bg-[#F3ECE1] break-words whitespace-normal cursor-pointer"
                          >
                            {showHi ? pt.titleHi : pt.titleEn}
                          </button>
                        ))}
                        {deepSections.map((ds, dIdx) => (
                          <button
                            key={ds.id}
                            type="button"
                            onClick={() => jumpToPart(ds.id)}
                            className="w-full min-h-[34px] text-left text-[11px] font-medium text-[#6D1A2B] hover:bg-[#F3ECE1] px-2 py-1 rounded-lg break-words whitespace-normal cursor-pointer"
                          >
                            {dIdx + 1}. {showHi ? ds.titleHi : ds.titleEn}
                          </button>
                        ))}
                        {examTraps.length > 0 && (
                          <button
                            type="button"
                            onClick={() => jumpToPart(`ch-${ch.id}-traps`)}
                            className="w-full min-h-[34px] text-left text-[11px] font-semibold text-[#B84A39] hover:bg-[#F3ECE1] px-2 py-1 rounded-lg break-words whitespace-normal cursor-pointer"
                          >
                            {showHi ? 'सामान्य परीक्षा भ्रम' : 'Common Exam Pitfalls'}
                          </button>
                        )}
                        {verifiedSources.length > 0 && (
                          <button
                            type="button"
                            onClick={() => jumpToPart(`ch-${ch.id}-sources`)}
                            className="w-full min-h-[34px] text-left text-[11px] font-semibold text-[#1F5C3A] hover:bg-[#F3ECE1] px-2 py-1 rounded-lg break-words whitespace-normal cursor-pointer"
                          >
                            {showHi ? 'संदर्भ ग्रंथ सूची' : 'Verified Bibliography'}
                          </button>
                        )}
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

      {/* Main Printed-Book Sheet */}
      <article className="cet-book-page rounded-2xl px-5 py-7 sm:px-11 sm:py-12 min-w-0">
        {/* Chapter Title Page Header */}
        <header className="text-center space-y-3 pb-7">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B84A39]">
            {showHi
              ? `अध्याय ${chapter.id} · राजस्थान CET (स्नातक स्तर) 2026`
              : `Chapter ${chapter.id} · Rajasthan CET (Graduate) 2026`}
          </p>
          <h1
            className="text-2xl sm:text-4xl font-bold text-[#6D1A2B] leading-tight break-words whitespace-normal"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {showHi ? chapter.titleHi : chapter.titleEn}
          </h1>
          {showHi && showEn && (
            <p
              className="text-sm sm:text-base italic text-[#5C5346] break-words whitespace-normal"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {chapter.titleEn}
            </p>
          )}

          <div className="cet-book-rule max-w-xs mx-auto my-3" />

          <p className="text-xs text-[#5C5346] break-words whitespace-normal">
            {showHi ? chapter.weightageHi : chapter.weightageEn} ·{' '}
            {chapter.parts.length + deepSections.length} {showHi ? 'खंड' : 'sections'} ·{' '}
            {totalTables} {showHi ? 'परिशिष्ट तालिकाएँ' : 'reference tables'} ·{' '}
            {chapter.mcqs.length} {showHi ? 'OMR अभ्यास प्रश्न' : 'OMR MCQs'}
          </p>

          <div className="max-w-2xl mx-auto pt-2 cet-book-prose text-left sm:text-center text-sm sm:text-base text-[#3A352E] italic">
            {showHi && <FormattedText content={chapter.overviewHi} />}
            {showEn && (
              <FormattedText
                content={chapter.overviewEn}
                className={showHi ? 'mt-1.5 text-xs sm:text-sm text-[#5C5346]' : ''}
              />
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-4">
            <button
              type="button"
              onClick={() => onStartChapterQuiz(chapter.id, 'practice')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>
                {showHi
                  ? `अभ्यास: ${chapter.mcqs.length} MCQs`
                  : `Practice ${chapter.mcqs.length} MCQs`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onStartChapterQuiz(chapter.id, 'exam')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#B84A39] bg-transparent hover:bg-[#F3ECE1] text-[#B84A39] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {showHi ? 'OMR परीक्षा मोड (5 विकल्प)' : 'Timed 5-Option OMR Exam'}
              </span>
            </button>
          </div>
        </header>

        {/* Core Chapter Overview Sections (flowing book style) */}
        {chapter.parts.map((part) => (
          <section
            key={part.id}
            id={part.id}
            className="w-full max-w-full min-w-0 py-7 sm:py-8 border-t border-[#E5D9C5] scroll-mt-20 space-y-4"
          >
            <header className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84A39]">
                {showHi ? `प्रस्तावना · ${part.partLabelHi}` : `Foundation · ${part.partLabelEn}`}
              </p>
              <h2
                className="text-lg sm:text-2xl font-bold text-[#6D1A2B] leading-snug break-words whitespace-normal"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {showHi ? part.titleHi : part.titleEn}
              </h2>
              {showHi && showEn && (
                <p
                  className="text-xs sm:text-sm italic text-[#5C5346]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {part.titleEn}
                </p>
              )}
            </header>

            <div className={`cet-book-prose ${FONT_CLASS[fontScale]}`}>
              {showHi && <FormattedText content={part.summaryHi} />}
              {showEn && (
                <FormattedText
                  content={part.summaryEn}
                  className={showHi ? 'mt-1.5 text-[0.9em] italic text-[#5C5346]' : ''}
                />
              )}
            </div>

            {part.keyPoints.length > 0 && (
              <ul
                className={`space-y-2 pl-4 border-l-2 border-[#C59B27] cet-book-prose ${FONT_CLASS[fontScale]}`}
              >
                {part.keyPoints.map((kp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 break-words whitespace-normal">
                    <span className="text-[#B84A39] font-bold mt-0.5 shrink-0">•</span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      {showHi && <FormattedText content={kp.hi} className="text-[#1F2421]" />}
                      {showEn && (
                        <FormattedText
                          content={kp.en}
                          className={showHi ? 'text-[0.88em] italic text-[#5C5346]' : ''}
                        />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {part.tables.length > 0 && (
              <div className="space-y-2.5 pt-1">
                {part.tables.map((tbl) => (
                  <TableAppendix
                    key={tbl.id}
                    table={tbl}
                    langView={langView}
                    defaultOpen={tablesOpenByDefault}
                  />
                ))}
              </div>
            )}
          </section>
        ))}

        {/* Deep Textbook Narrative Chapters */}
        {deepSections.map((section, idx) => (
          <BookChapterSection
            key={section.id}
            section={section}
            langView={langView}
            fontScale={fontScale}
            sectionNumber={idx + 1}
            tablesOpenByDefault={tablesOpenByDefault}
          />
        ))}

        {/* Common Exam Pitfalls (Book Margin Box) */}
        {examTraps.length > 0 && (
          <section
            id={`ch-${chapter.id}-traps`}
            className="w-full max-w-full min-w-0 mt-6 pt-8 border-t border-[#E5D9C5] scroll-mt-20 space-y-4"
          >
            <header className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#B84A39] shrink-0" />
              <h2
                className="text-lg sm:text-xl font-bold text-[#6D1A2B]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {showHi
                  ? 'सावधानी एवं सामान्य परीक्षा भ्रम'
                  : 'Notes of Caution & Common Exam Pitfalls'}
              </h2>
            </header>
            <ul className={`space-y-4 cet-book-prose ${FONT_CLASS[fontScale]}`}>
              {examTraps.map((item, idx) => (
                <li
                  key={idx}
                  className="pl-4 border-l-2 border-[#B84A39]/60 space-y-1 break-words whitespace-normal"
                >
                  {showHi && (
                    <p className="break-words whitespace-normal">
                      <strong className="text-[#B84A39]">भ्रम: </strong>
                      <FormattedText inline content={item.trapHi} />{' '}
                      <strong className="text-[#1F5C3A]">सही तथ्य: </strong>
                      <FormattedText inline content={item.factHi} />
                    </p>
                  )}
                  {showEn && (
                    <p className={showHi ? 'text-[0.88em] italic text-[#5C5346] break-words whitespace-normal' : 'break-words whitespace-normal'}>
                      <strong className="text-[#B84A39]">Trap: </strong>
                      <FormattedText inline content={item.trapEn} />{' '}
                      <strong className="text-[#1F5C3A]">Verified Fact: </strong>
                      <FormattedText inline content={item.factEn} />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Authoritative Bibliography Footer */}
        {verifiedSources.length > 0 && (
          <footer
            id={`ch-${chapter.id}-sources`}
            className="w-full max-w-full min-w-0 mt-10 pt-6 border-t-2 border-double border-[#E5D9C5] scroll-mt-20 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-[#1F5C3A] shrink-0" />
                <h2
                  className="text-sm sm:text-base font-bold text-[#6D1A2B]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {showHi ? 'संदर्भ ग्रंथ सूची एवं सत्यापित स्रोत' : 'Authoritative Bibliography'}
                </h2>
              </div>
              {chapter.lastVerifiedDate && (
                <span className="text-[11px] text-[#5C5346]">
                  {showHi
                    ? `अंतिम तथ्य-जाँच: ${chapter.lastVerifiedDate}`
                    : `Last Verified: ${chapter.lastVerifiedDate}`}
                </span>
              )}
            </div>
            <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#5C5346]">
              {verifiedSources.map((src, sIdx) => (
                <li key={sIdx} className="leading-relaxed break-words whitespace-normal">
                  {src}
                </li>
              ))}
            </ol>
          </footer>
        )}
      </article>


      {/* Custom Chapter-Wise Test Builder Banner */}
      <div className="rounded-2xl border-2 border-[#C59B27]/60 bg-gradient-to-r from-[#6D1A2B] to-[#9E3A1E] text-white p-5 sm:p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#F3ECE1]/20 text-[#F3D99B] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{showHi ? 'कस्टम अध्याय टेस्ट बिल्डर' : 'Custom Chapter Test Builder'}</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#FDFBF7]">
            {showHi ? 'इस अध्याय को पढ़ने के बाद अपना मूल्यांकन करें' : 'Test Your Mastery on This Chapter'}
          </h3>
          <p className="text-xs text-[#F3ECE1]/80">
            {showHi
              ? 'बिना दोहराव (Zero-Duplicate) के ताजा प्रश्न, 2 अंक प्रति प्रश्न, 5-विकल्प OMR नियम व विस्तृत व्याख्या।'
              : 'Zero-duplicate fresh questions, 2 marks/Q, 5-option OMR rule & instant explanations.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTestModal(true)}
          className="min-h-[48px] px-6 py-3 bg-[#FDFBF7] hover:bg-[#F3ECE1] text-[#6D1A2B] font-extrabold text-xs sm:text-sm rounded-xl shadow-md inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-transform active:scale-95"
        >
          <Play className="w-4 h-4 text-[#C59B27]" />
          <span>{showHi ? 'इस अध्याय का टेस्ट दें / Take Test' : 'Take Chapter Test'}</span>
        </button>
      </div>

      {/* Pre-Test Setup Modal */}
      {showTestModal && (
        <div className="fixed inset-0 z-50 bg-[#2C1810]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#FDFBF7] border-2 border-[#C59B27] p-5 sm:p-6 space-y-5 shadow-2xl text-[#1F2421]">
            <div className="flex items-center justify-between border-b border-[#E5D9C5] pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                  {showHi ? `अध्याय ${chapter.id} मूल्यांकन` : `Chapter ${chapter.id} Assessment`}
                </p>
                <h3 className="text-base font-extrabold text-[#6D1A2B]">
                  {showHi ? chapter.titleHi : chapter.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTestModal(false)}
                className="p-1.5 rounded-lg bg-[#F3ECE1] hover:bg-[#E5D9C5] text-[#6D1A2B] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-2">
                <label className="font-bold text-[#6D1A2B] block">
                  {showHi ? 'प्रश्नों की संख्या चुनें (Select Question Count):' : 'Select Question Count:'}
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {[10, 15, 20, 30, -1].map((cnt) => {
                    const isAll = cnt === -1;
                    const label = isAll ? (showHi ? 'सभी' : 'All') : String(cnt);
                    const active = testQuestionCount === cnt;
                    const available = isAll ? totalUnique : Math.min(cnt, totalUnique);
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setTestQuestionCount(cnt)}
                        className={`min-h-[40px] px-2 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#6D1A2B] border-[#6D1A2B] text-white shadow-sm'
                            : 'bg-[#FFFFFF] border-[#E5D9C5] text-[#5C5346] hover:bg-[#F3ECE1]'
                        }`}
                      >
                        <div>{label}</div>
                        <div className="text-[10px] opacity-75 font-normal">
                          {isAll ? `${totalUnique} Qs` : available < cnt ? `${available} max` : ''}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#E5D9C5] bg-[#F6F0E4] p-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-[#6D1A2B]">
                    {showHi ? 'केवल पिछले वर्षों के प्रश्न (PYQ Only)' : 'Include PYQ Filter'}
                  </p>
                  <p className="text-[11px] text-[#5C5346]">
                    {showHi ? 'केवल राजस्थान CET के सत्यापित PYQ से प्रश्न लें।' : 'Filter questions strictly to verified Rajasthan CET PYQs.'}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={testPyqOnly}
                  onChange={(e) => setTestPyqOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#6D1A2B] cursor-pointer"
                />
              </div>

              <div className="rounded-xl border border-[#C59B27]/40 bg-[#FFFBEB] p-4 space-y-2 text-xs">
                <p className="font-bold text-[#6D1A2B] uppercase tracking-wide text-[11px]">
                  {showHi ? 'लाइव परीक्षा ब्लूप्रिंट पूर्वावलोकन' : 'Live Test Blueprint Preview'}
                </p>
                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="bg-white rounded-lg border border-[#E5D9C5] p-2">
                    <p className="text-[10px] text-[#5C5346]">Questions</p>
                    <p className="text-base font-extrabold text-[#6D1A2B] tabular-nums">{resolvedCount}</p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#E5D9C5] p-2">
                    <p className="text-[10px] text-[#5C5346]">Total Marks</p>
                    <p className="text-base font-extrabold text-[#15803D] tabular-nums">{resolvedMarks}</p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#E5D9C5] p-2">
                    <p className="text-[10px] text-[#5C5346]">Est. Time</p>
                    <p className="text-base font-extrabold text-[#B84A39] tabular-nums">{resolvedMinutes}m</p>
                  </div>
                </div>
                <p className="text-[11px] text-[#5C5346] pt-1 text-center">
                  {showHi
                    ? '• +2 अंक सही उत्तर पर, -0.66 अंक गलत उत्तर पर • 5वां विकल्प (E) अनिवार्य'
                    : '• +2 Marks per correct, -0.66 wrong • Mandatory 5th Option (E)'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#E5D9C5]">
              <button
                type="button"
                onClick={() => setShowTestModal(false)}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#E5D9C5] bg-white text-[#5C5346] font-bold cursor-pointer"
              >
                {showHi ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowTestModal(false);
                  onStartChapterQuiz(chapter.id, 'exam', testQuestionCount, testPyqOnly);
                }}
                className="min-h-[40px] px-5 py-2 rounded-xl bg-[#6D1A2B] hover:bg-[#541220] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{showHi ? 'टेस्ट शुरू करें / Start Test' : 'Start Test'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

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

        {nextChapter && (() => {
          const nextLocked = nextChapter.id > 1 && !hasProAccess;
          return (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-right flex items-center justify-end gap-2.5 cursor-pointer min-w-0 ${
                nextLocked
                  ? 'border-[#C59B27] bg-[#C59B27] hover:bg-[#B45309] text-white'
                  : 'border-[#6D1A2B] bg-[#6D1A2B] hover:bg-[#541220] text-[#FDFBF7]'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-[#F3ECE1]/90">
                  {nextLocked
                    ? showHi
                      ? 'अनलॉक करें (प्रीमियम)'
                      : 'Unlock Next Chapter (PRO)'
                    : showHi
                      ? 'अगला अध्याय'
                      : 'Next Chapter'}
                </p>
                <p className="text-xs sm:text-sm font-bold truncate">
                  {showHi ? nextChapter.titleHi : nextChapter.titleEn}
                </p>
              </div>
              {nextLocked ? (
                <Lock className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 shrink-0" />
              )}
            </button>
          );
        })()}
      </div>
    </div>
  );
};

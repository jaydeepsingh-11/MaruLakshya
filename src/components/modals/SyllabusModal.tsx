import React from 'react';
import { BookOpen, Calendar, CheckCircle2, ExternalLink, FileDown, Play, X } from 'lucide-react';
import { ExamItem } from '../../types';

interface SyllabusModalProps {
  exam: ExamItem | null;
  onClose: () => void;
  onStartFreeTest: (examCode: ExamItem['code']) => void;
}

export const SyllabusModal: React.FC<SyllabusModalProps> = ({
  exam,
  onClose,
  onStartFreeTest,
}) => {
  if (!exam) return null;

  const badgeTone =
    exam.status === 'Upcoming'
      ? 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40'
      : exam.status === 'Completed'
        ? 'bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30'
        : 'bg-[#F5F5F4] text-[#57534E] border-[#D6D3D1]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#FED7AA] rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#C2410C]">
              <span>{exam.boardCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{exam.conductingBody}</span>
              <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${badgeTone}`}>
                {exam.statusDetail || exam.status}
              </span>
            </div>
            <h2 id="syllabus-modal-title" className="text-lg font-bold text-[#29150B] truncate mt-1">
              {exam.title} — Syllabus &amp; Pattern
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer shrink-0"
            aria-label="Close syllabus modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          {/* Verified Dates & Official Schedule */}
          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#FDE68A]">
              <span className="text-xs font-bold text-[#7C2D12] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Exam Schedule &amp; Official Portal</span>
              </span>
              <span className="text-[11px] text-[#7C2D12]/80">
                Last Verified: {exam.lastVerifiedDate}
              </span>
            </div>

            <div className="text-xs space-y-2">
              <div>
                <p className="text-[#7C2D12]/70">Exam Dates</p>
                <p className="font-bold text-[#29150B] mt-0.5">{exam.datesSummary}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div>
                  <p className="text-[#7C2D12]/70">Form Release</p>
                  <p className="font-semibold text-[#29150B]">{exam.formReleaseDate}</p>
                </div>
                <div>
                  <p className="text-[#7C2D12]/70">Deadline</p>
                  <p className="font-semibold text-[#29150B]">{exam.applicationDeadline}</p>
                </div>
                <div>
                  <p className="text-[#7C2D12]/70">Vacancies</p>
                  <p className="font-semibold text-[#29150B]">{exam.vacancyCount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Exam Pattern & Negative Marking */}
          <div className="border border-[#FED7AA] rounded-xl p-4 bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#7C2D12]">Exam Pattern &amp; Marking</p>
              <span className="text-[11px] font-semibold text-[#C2410C]">
                {exam.mode === 'OMR' ? 'OMR Mode · 5 Options (A–E) + 10m Extra' : 'CBT Mode · Online 4 Options'}
              </span>
            </div>
            <p className="text-sm font-medium text-[#29150B] leading-relaxed">{exam.patternSummary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#FDE68A] text-xs">
              <div>
                <span className="text-[#7C2D12]/75">Total Marks: </span>
                <strong className="text-[#29150B] tabular-nums">{exam.totalMarks}</strong>
              </div>
              <div>
                <span className="text-[#7C2D12]/75">Negative Marking: </span>
                <strong className="text-[#C2410C]">{exam.negativeMarking}</strong>
              </div>
            </div>
          </div>

          {/* Complete Syllabus Summary + Units */}
          <div className="space-y-3">
            <div className="bg-[#FFFBEB] border border-[#FED7AA] rounded-xl p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#7C2D12]">Syllabus Overview</p>
              <p className="text-sm text-[#3F2417] leading-relaxed">{exam.syllabusSummary}</p>
            </div>

            {exam.syllabus.map((unit, index) => (
              <div
                key={index}
                className="border border-[#FED7AA] rounded-xl p-4 bg-white space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold text-[#7C2D12] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#C2410C] shrink-0" />
                    <span>{unit.unitTitle}</span>
                  </h3>
                  <span className="text-xs font-semibold text-[#C2410C] whitespace-nowrap shrink-0 tabular-nums">
                    {unit.weightage}
                  </span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {unit.topics.map((topic, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2 text-xs text-[#3F2417]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] mt-0.5 shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#FED7AA] bg-[#FFFBEB] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={exam.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold border border-[#FED7AA] bg-white hover:border-[#C2410C] text-[#7C2D12] rounded-lg inline-flex items-center gap-1.5"
            >
              <span>Official Website</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C2410C]" />
            </a>
            {exam.syllabusPdfUrl && (
              <a
                href={exam.syllabusPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#C2410C] hover:underline inline-flex items-center gap-1"
              >
                <FileDown className="w-4 h-4" />
                <span>Syllabus PDF</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onStartFreeTest(exam.code);
            }}
            className="px-4 py-2 text-sm font-semibold bg-[#C2410C] text-white rounded-lg hover:bg-[#9A3412] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Start Free Test</span>
          </button>
        </div>
      </div>
    </div>
  );
};

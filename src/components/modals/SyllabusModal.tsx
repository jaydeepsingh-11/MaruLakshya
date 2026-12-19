import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileDown,
  Flag,
  Layers,
  ListChecks,
  Play,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ExamItem } from '../../types';
import { localizeCommonText, localizeStatus, useLanguage } from '../../contexts/LanguageContext';
import { FormattedText } from '../ui/FormattedText';

interface SyllabusModalProps {
  exam: ExamItem | null;
  onClose: () => void;
  onStartFreeTest: (examCode: ExamItem['code']) => void;
}

type ModalTabId = 'overview' | 'pattern' | 'syllabus' | 'recruitments' | 'roadmap';

const getPriorityBadgeClasses = (priority?: string) => {
  const p = (priority || '').toLowerCase();
  if (p === 'high') return 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]';
  if (p.includes('medium-high')) return 'bg-[#FFEDD5] text-[#9A3412] border-[#FDBA74]';
  if (p === 'scoring') return 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]';
  return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
};

export const SyllabusModal: React.FC<SyllabusModalProps> = ({
  exam,
  onClose,
  onStartFreeTest,
}) => {
  const { t, isHi } = useLanguage();
  const [activeTab, setActiveTab] = useState<ModalTabId>('overview');
  const [expandedModules, setExpandedModules] = useState<Record<number, boolean>>({ 0: true });
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!exam) return;
    setActiveTab('overview');
    setExpandedModules({ 0: true });
    try {
      const saved = window.localStorage.getItem(`marulakshya_roadmap_${exam.id}`);
      setCompletedTasks(saved ? (JSON.parse(saved) as Record<string, boolean>) : {});
    } catch {
      setCompletedTasks({});
    }
  }, [exam?.id]);

  if (!exam) return null;

  const badgeTone =
    exam.status === 'Upcoming'
      ? 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40'
      : exam.status === 'Completed'
        ? 'bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/30'
        : 'bg-[#F5F5F4] text-[#57534E] border-[#D6D3D1]';

  const hasShifts = Boolean(exam.scheduleShifts && exam.scheduleShifts.length > 0);
  const hasRecruitments = Boolean(exam.linkedRecruitments && exam.linkedRecruitments.length > 0);
  const hasRoadmap = Boolean(exam.sprintRoadmap && exam.sprintRoadmap.length > 0);
  const pattern = exam.patternDetails;

  const tabs: Array<{ id: ModalTabId; label: string; shortLabel: string; icon: React.ReactNode }> = [
    { id: 'overview', label: t('modalOverview'), shortLabel: t('shortOverview'), icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'pattern', label: t('modalPattern'), shortLabel: t('shortOmr'), icon: <ShieldAlert className="w-3.5 h-3.5" /> },
    { id: 'syllabus', label: t('modalSyllabus'), shortLabel: t('shortSyllabus'), icon: <Layers className="w-3.5 h-3.5" /> },
  ];

  if (hasRecruitments) {
    tabs.push({
      id: 'recruitments',
      label: t('modalRecruitments'),
      shortLabel: t('shortPosts'),
      icon: <Briefcase className="w-3.5 h-3.5" />,
    });
  }

  if (hasRoadmap) {
    tabs.push({
      id: 'roadmap',
      label: t('modalRoadmap'),
      shortLabel: t('shortRoadmap'),
      icon: <ListChecks className="w-3.5 h-3.5" />,
    });
  }

  const toggleModule = (index: number) => {
    setExpandedModules((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleTask = (taskKey: string) => {
    setCompletedTasks((prev) => {
      const next = { ...prev, [taskKey]: !prev[taskKey] };
      try {
        window.localStorage.setItem(`marulakshya_roadmap_${exam.id}`, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const totalRoadmapTasks = (exam.sprintRoadmap || []).reduce((acc, w) => acc + w.tasks.length, 0);
  const doneRoadmapTasks = Object.values(completedTasks).filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/65 backdrop-blur-xs p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#FED7AA] rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-[#FFFBEB] to-[#FEF3C7]/60 border-b border-[#FED7AA] flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#C2410C]">
              {exam.isPriority && (
                <span className="px-2 py-0.5 rounded-full bg-[#C2410C] text-white font-bold uppercase tracking-wide text-[10px]">
                  {isHi ? '#1 प्राथमिकता' : '#1 Priority'}
                </span>
              )}
              <span>{exam.boardCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{exam.conductingBody}</span>
              <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${badgeTone}`}>
                {localizeStatus(exam.statusDetail || exam.status, isHi)}
              </span>
              {exam.advtNo && (
                <span className="px-2 py-0.5 rounded-md bg-white border border-[#FED7AA] text-[#7C2D12] font-mono-num">
                  {isHi ? 'विज्ञापन' : 'Advt'} {exam.advtNo}
                </span>
              )}
            </div>
            <h2 id="syllabus-modal-title" className="text-base sm:text-xl font-extrabold text-[#29150B] leading-snug">
              {isHi ? exam.titleHi : exam.title}
            </h2>
            <p className="text-xs text-[#7C2D12]/85">{isHi ? exam.title : exam.titleHi}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer shrink-0"
            aria-label="Close exam details modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-3 sm:px-6 py-2.5 bg-[#FFFBEB] border-b border-[#FDE68A] overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#C2410C] text-white shadow-xs'
                      : 'text-[#7C2D12] bg-white/80 border border-[#FED7AA] hover:bg-[#FEF3C7]'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5 flex-1">
          {/* TAB 1: Overview & Dates */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#FDE68A]">
                  <span className="text-xs font-bold text-[#7C2D12] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#C2410C]" />
                    <span>{isHi ? 'आधिकारिक परीक्षा सारांश एवं तिथियां' : 'Official Exam Snapshot & Dates'}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#7C2D12]/80">
                    {t('lastVerified')}: {localizeCommonText(exam.lastVerifiedDate, isHi)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white rounded-lg border border-[#FED7AA] p-3">
                    <p className="text-[#7C2D12]/70">{t('examDates')}</p>
                    <p className="font-bold text-[#29150B] mt-0.5">
                      {localizeCommonText(exam.datesSummary, isHi)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#FED7AA] p-3">
                    <p className="text-[#7C2D12]/70">{isHi ? 'शैक्षणिक योग्यता' : 'Qualification'}</p>
                    <p className="font-bold text-[#29150B] mt-0.5">
                      {localizeCommonText(exam.qualification || 'Per Official Notification', isHi)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#FED7AA] p-3">
                    <p className="text-[#7C2D12]/70">{isHi ? 'स्कोर वैधता' : 'Score Validity'}</p>
                    <p className="font-bold text-[#C2410C] mt-0.5">
                      {localizeCommonText(exam.scoreValidity || 'As notified by Board', isHi)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#FED7AA] p-3">
                    <p className="text-[#7C2D12]/70">{isHi ? 'विज्ञापन / फॉर्म तिथि' : 'Advt / Form Release'}</p>
                    <p className="font-semibold text-[#29150B] mt-0.5">
                      {localizeCommonText(exam.formReleaseDate, isHi)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#FED7AA] p-3">
                    <p className="text-[#7C2D12]/70">{isHi ? 'नवीनतम नोटिस तिथि' : 'Latest Notice Date'}</p>
                    <p className="font-semibold text-[#29150B] mt-0.5 font-mono-num">
                      {localizeCommonText(exam.latestNoticeDate || exam.lastVerifiedDate, isHi)}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg border border-[#FED7AA] p-3">
                    <p className="text-[#7C2D12]/70">{isHi ? 'श्रेणी / पद संख्या' : 'Category / Posts'}</p>
                    <p className="font-semibold text-[#29150B] mt-0.5">
                      {localizeCommonText(exam.vacancyCount, isHi)}
                    </p>
                  </div>
                </div>
              </div>

              {/* All 5 Shifts Table */}
              {hasShifts && (
                <div className="border border-[#FED7AA] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-[#7C2D12] text-[#FFFBEB] flex items-center justify-between gap-2">
                    <span className="text-xs font-bold flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#FBBF24]" />
                      <span>
                        {isHi
                          ? `संपूर्ण शिफ्ट-वार परीक्षा कार्यक्रम (${exam.scheduleShifts!.length} शिफ्ट)`
                          : `Complete Shift-wise Exam Schedule (${exam.scheduleShifts!.length} Shifts)`}
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-[#FDE68A]">
                      {isHi ? 'ऑफ़लाइन OMR' : 'Offline OMR'}
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#FFFBEB] border-b border-[#FDE68A] text-[#7C2D12]">
                        <tr>
                          <th className="px-4 py-2.5 font-bold">{isHi ? 'तिथि' : 'Date'}</th>
                          <th className="px-4 py-2.5 font-bold">{isHi ? 'शिफ्ट' : 'Shift'}</th>
                          <th className="px-4 py-2.5 font-bold">
                            {isHi ? 'समय (+10 मि. विकल्प E)' : 'Timing (+10m Option E)'}
                          </th>
                          <th className="px-4 py-2.5 font-bold">{isHi ? 'स्थिति' : 'Status'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#FDE68A]/70">
                        {exam.scheduleShifts!.map((shift) => (
                          <tr key={shift.id} className="hover:bg-[#FFFBEB]/60">
                            <td className="px-4 py-2.5 font-semibold text-[#29150B] whitespace-nowrap">
                              {localizeCommonText(shift.dateLabel, isHi)}
                            </td>
                            <td className="px-4 py-2.5 font-medium text-[#3F2417] whitespace-nowrap">
                              {localizeCommonText(shift.shiftLabel, isHi)}
                            </td>
                            <td className="px-4 py-2.5 font-mono-num text-[#7C2D12] whitespace-nowrap">
                              {shift.timeSlot}
                            </td>
                            <td className="px-4 py-2.5">
                              <span className="px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/40 text-[11px] font-semibold">
                                {localizeStatus(shift.status, isHi)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Key Milestones */}
              {(exam.admitCardNote || exam.answerKeyNote || exam.resultNote) && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {exam.admitCardNote && (
                    <div className="rounded-xl border border-[#FED7AA] bg-white p-3.5 space-y-1">
                      <p className="font-bold text-[#C2410C]">{isHi ? 'प्रवेश पत्र' : 'Admit Card'}</p>
                      <p className="text-[#3F2417] leading-relaxed">
                        {localizeCommonText(exam.admitCardNote, isHi)}
                      </p>
                    </div>
                  )}
                  {exam.answerKeyNote && (
                    <div className="rounded-xl border border-[#FED7AA] bg-white p-3.5 space-y-1">
                      <p className="font-bold text-[#7C2D12]">{isHi ? 'उत्तर कुंजी' : 'Answer Key'}</p>
                      <p className="text-[#3F2417] leading-relaxed">
                        {localizeCommonText(exam.answerKeyNote, isHi)}
                      </p>
                    </div>
                  )}
                  {exam.resultNote && (
                    <div className="rounded-xl border border-[#FED7AA] bg-white p-3.5 space-y-1">
                      <p className="font-bold text-[#7C2D12]">{isHi ? 'परिणाम एवं वैधता' : 'Result & Validity'}</p>
                      <p className="text-[#3F2417] leading-relaxed">
                        {localizeCommonText(exam.resultNote, isHi)}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Official Portals */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={exam.officialWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-bold border border-[#C2410C] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#7C2D12] rounded-xl inline-flex items-center gap-1.5"
                >
                  <span>{isHi ? 'आधिकारिक RSSB / बोर्ड पोर्टल' : 'Official RSSB / Board Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C2410C]" />
                </a>
                {exam.ssoPortalUrl && (
                  <a
                    href={exam.ssoPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs font-bold border border-[#FED7AA] bg-white hover:border-[#C2410C] text-[#7C2D12] rounded-xl inline-flex items-center gap-1.5"
                  >
                    <span>
                      {isHi ? 'SSO भर्ती पोर्टल (प्रवेश पत्र)' : 'SSO Recruitment Portal (Admit Card)'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#D97706]" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Exam Pattern & OMR 5th Option Rule */}
          {activeTab === 'pattern' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  {
                    label: isHi ? 'परीक्षा माध्यम' : 'Exam Mode',
                    value: localizeCommonText(
                      pattern?.modeLabel || (exam.mode === 'OMR' ? 'Offline OMR MCQ' : 'Online CBT'),
                      isHi
                    ),
                  },
                  {
                    label: t('questionsLabel'),
                    value: pattern ? `${pattern.questionsCount} MCQs` : '150 MCQs',
                  },
                  {
                    label: t('totalMarksLabel'),
                    value: pattern
                      ? `${pattern.totalMarks} ${isHi ? 'अंक' : 'Marks'} (${pattern.marksPerQuestion}/Q)`
                      : localizeCommonText(exam.totalMarks, isHi),
                  },
                  {
                    label: isHi ? 'मुख्य समय अवधि' : 'Base Duration',
                    value: `${pattern?.durationMinutes || exam.durationMinutes} ${
                      isHi ? 'मिनट (3 घंटे)' : 'min (3 hrs)'
                    }`,
                  },
                  {
                    label: t('negativeLabel'),
                    value: pattern?.negativeMarkingRatio
                      ? `1/3 (${pattern.negativeMarkingRatio})`
                      : exam.negativeMarking,
                  },
                  {
                    label: isHi ? 'अतिरिक्त OMR समय' : 'Extra OMR Time',
                    value:
                      exam.mode === 'OMR'
                        ? `+${pattern?.fifthOptionExtraMinutes || 10} ${isHi ? 'मिनट' : 'Minutes'}`
                        : isHi
                          ? 'मानक'
                          : 'Standard',
                  },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-xl border border-[#FED7AA] bg-[#FFFBEB] p-3.5">
                    <p className="text-[11px] font-medium text-[#7C2D12]/75">{kpi.label}</p>
                    <p className="text-sm sm:text-base font-extrabold text-[#29150B] font-mono-num mt-1">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border border-[#FED7AA] rounded-xl p-4 bg-white space-y-2">
                <p className="text-xs font-bold text-[#7C2D12]">
                  {isHi ? 'आधिकारिक पैटर्न सारांश' : 'Official Pattern Summary'}
                </p>
                <FormattedText
                  content={localizeCommonText(exam.patternSummary, isHi)}
                  className="text-sm text-[#3F2417]"
                />
              </div>

              {/* Mandatory 5th Option E Visual Callout */}
              {(exam.mode === 'OMR' || pattern?.fifthOptionEnabled) && (
                <div className="rounded-2xl border-2 border-[#C2410C] bg-gradient-to-br from-[#FEF3C7] via-[#FFFBEB] to-[#FFEDD5] p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C2410C] text-white flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#7C2D12]">
                        {isHi
                          ? 'RSSB अनिवार्य 5वां विकल्प (E) नियम — ध्यान से पढ़ें'
                          : 'RSSB Mandatory 5th Option (E) Rule — Read Carefully'}
                      </h3>
                      <FormattedText
                        content={
                          isHi
                            ? 'प्रत्येक प्रश्न में 5 गोले (A, B, C, D, E) दिए जाएंगे। सभी 150 प्रश्नों में से किसी एक विकल्प को काला करना अनिवार्य है।'
                            : pattern?.notes ||
                              'Every question provides 5 bubbles (A, B, C, D, E). Darkening one option is mandatory for all 150 questions.'
                        }
                        className="text-xs text-[#3F2417]"
                      />
                    </div>
                  </div>

                  {/* Visual bubble row illustration */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#F59E0B]/40 bg-white p-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold text-[#29150B]">
                        {isHi ? 'प्र.142' : 'Q.142'}
                      </span>
                      {['A', 'B', 'C', 'D'].map((opt) => (
                        <span
                          key={opt}
                          className="w-8 h-8 rounded-full border-2 border-[#7C2D12]/40 text-xs font-bold text-[#7C2D12] flex items-center justify-center"
                        >
                          {opt}
                        </span>
                      ))}
                      <span className="w-8 h-8 rounded-full border-2 border-[#C2410C] bg-[#C2410C] text-xs font-extrabold text-white flex items-center justify-center ring-4 ring-[#FDE68A]">
                        E
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#C2410C]">
                      {isHi
                        ? 'प्रश्न न हल करने पर (E) भरें — 0 नेगेटिव अंक'
                        : 'Mark (E) if not attempting — 0 negative marks'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-white border border-[#FED7AA] p-3 flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#7C2D12]">
                          +{pattern?.fifthOptionExtraMinutes || 10}{' '}
                          {isHi ? 'अतिरिक्त मिनट प्रदान' : 'Extra Minutes Granted'}
                        </p>
                        <p className="text-[#5C3A28] mt-0.5">
                          {isHi
                            ? '180 मिनट के बाद केवल यह जांचने हेतु अतिरिक्त समय कि हर प्रश्न में एक गोला भरा हो।'
                            : 'Dedicated buffer after 180 min strictly to verify every question has one darkened bubble.'}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#991B1B]">
                          {pattern?.blankDisqualificationPercent || 10}%{' '}
                          {isHi ? 'खाली प्रश्न अयोग्यता नियम' : 'Blank Disqualification Rule'}
                        </p>
                        <p className="text-[#7F1D1D] mt-0.5">
                          {isHi
                            ? '15 से अधिक प्रश्न (150 का 10%) पूरी तरह खाली छोड़ने पर अभ्यर्थी स्वतः अयोग्य घोषित होगा।'
                            : 'Leaving more than 15 questions (10% of 150) completely blank leads to automatic disqualification.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Subject-wise Syllabus & Weightage Table */}
          {activeTab === 'syllabus' && (
            <div className="space-y-4">
              <div className="bg-[#FFFBEB] border border-[#FED7AA] rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#7C2D12]">
                  {isHi
                    ? `विषयवार सिलेबस (${exam.syllabus.length} मॉड्यूल)`
                    : `Subject-wise Syllabus (${exam.syllabus.length} Modules)`}
                </p>
                <FormattedText
                  content={localizeCommonText(exam.syllabusSummary, isHi)}
                  className="text-xs sm:text-sm text-[#3F2417]"
                />
              </div>

              <div className="space-y-2.5">
                {exam.syllabus.map((unit, index) => {
                  const isOpen = Boolean(expandedModules[index]);
                  return (
                    <div
                      key={unit.moduleCode || index}
                      className="border border-[#FED7AA] rounded-xl bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(index)}
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#FFFBEB]/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <BookOpen className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              {unit.moduleCode && (
                                <span className="text-[10px] font-bold font-mono-num px-1.5 py-0.5 rounded bg-[#7C2D12] text-[#FFFBEB]">
                                  {unit.moduleCode}
                                </span>
                              )}
                              <h3 className="text-sm font-bold text-[#29150B]">
                                {isHi ? unit.unitTitleHi || unit.unitTitle : unit.unitTitle}
                              </h3>
                            </div>
                            <p className="text-[11px] text-[#7C2D12]/80 mt-0.5 truncate">
                              {isHi ? unit.unitTitle : unit.unitTitleHi}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-bold text-[#C2410C] font-mono-num whitespace-nowrap">
                            {unit.expectedQuestions || unit.weightage}
                          </span>
                          {unit.priority && (
                            <span
                              className={`hidden sm:inline-flex px-2 py-0.5 rounded-md border text-[10px] font-bold ${getPriorityBadgeClasses(
                                unit.priority
                              )}`}
                            >
                              {localizeStatus(unit.priority, isHi)}
                            </span>
                          )}
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#7C2D12]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#7C2D12]" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-[#FDE68A] bg-[#FFFBEB]/40">
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {unit.topics.map((topic, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-2 text-xs text-[#3F2417]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] mt-0.5 shrink-0" />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: Linked Recruitments */}
          {activeTab === 'recruitments' && hasRecruitments && (
            <div className="space-y-4">
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4">
                <p className="text-xs font-bold text-[#7C2D12]">
                  {isHi
                    ? `${exam.titleHi} के अंतर्गत शामिल भर्तियां (स्कोर वैधता: ${localizeCommonText(
                        exam.scoreValidity || '1 Year',
                        true
                      )})`
                    : `Posts Covered Under ${exam.title} (Score Validity: ${
                        exam.scoreValidity || '1 Year'
                      })`}
                </p>
                <p className="text-xs text-[#5C3A28] mt-1">
                  {isHi
                    ? 'CET (स्नातक स्तर) उत्तीर्ण करने पर अभ्यर्थी इन राजस्थान राज्य भर्तियों की मुख्य परीक्षा व चयन प्रक्रिया में आवेदन कर सकते हैं।'
                    : 'Qualifying CET (Graduate Level) enables candidates to apply for mains/selection lists of these Rajasthan state recruitments.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {exam.linkedRecruitments!.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-xl border border-[#FED7AA] bg-white p-4 flex flex-col justify-between gap-2 hover:border-[#C2410C] transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#C2410C] shrink-0" />
                        <h3 className="text-sm font-bold text-[#29150B]">
                          {isHi ? post.titleHi || post.title : post.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#7C2D12]/85">
                        {isHi ? post.title : post.titleHi}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#FDE68A] text-[11px] space-y-1">
                      <p className="text-[#3F2417]">
                        <span className="font-semibold text-[#7C2D12]">
                          {isHi ? 'विभाग:' : 'Dept:'}
                        </span>{' '}
                        {post.department}
                      </p>
                      <p className="text-[#3F2417]">
                        <span className="font-semibold text-[#7C2D12]">
                          {isHi ? 'पात्रता:' : 'Eligibility:'}
                        </span>{' '}
                        {localizeCommonText(post.qualification, isHi)}
                      </p>
                      {post.notes && (
                        <FormattedText content={post.notes} className="text-[#5C3A28]" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: 28-Day Sprint Roadmap */}
          {activeTab === 'roadmap' && hasRoadmap && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#FED7AA] bg-[#FFFBEB] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#7C2D12] flex items-center gap-1.5">
                    <Flag className="w-4 h-4 text-[#C2410C]" />
                    <span>
                      {isHi
                        ? '28-दिन की स्प्रिंट रणनीति (18 दिसंबर 2026 – 15 जनवरी 2027)'
                        : '28-Day Sprint Roadmap (18 Dec 2026 – 15 Jan 2027)'}
                    </span>
                  </p>
                  <p className="text-xs text-[#5C3A28] mt-0.5">
                    {isHi
                      ? 'कार्य पूर्ण होते ही टिक करें — आपकी प्रगति स्वतः ब्राउज़र में सहेजी जाती है।'
                      : 'Check off tasks as you finish them—your checklist saves automatically in your browser.'}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#7C2D12] text-[#FFFBEB] text-xs font-bold font-mono-num">
                  {doneRoadmapTasks} / {totalRoadmapTasks} {isHi ? 'पूर्ण' : 'Done'}
                </span>
              </div>

              <div className="space-y-3.5">
                {exam.sprintRoadmap!.map((week, wIdx) => (
                  <div
                    key={week.weekLabel}
                    className="rounded-xl border border-[#FED7AA] bg-white overflow-hidden"
                  >
                    <div className="px-4 py-3 bg-[#FFFBEB] border-b border-[#FDE68A] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-[#C2410C] text-white text-[11px] font-bold">
                          {week.weekLabel}
                        </span>
                        <span className="text-xs font-bold text-[#29150B]">{week.focusTitle}</span>
                      </div>
                      <span className="text-[11px] font-semibold font-mono-num text-[#7C2D12]">
                        {localizeCommonText(week.dateRange, isHi)}
                      </span>
                    </div>

                    <div className="p-4 space-y-2.5">
                      <ul className="space-y-2">
                        {week.tasks.map((task, tIdx) => {
                          const key = `${wIdx}-${tIdx}`;
                          const checked = Boolean(completedTasks[key]);
                          return (
                            <li key={key}>
                              <label className="flex items-start gap-2.5 text-xs cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleTask(key)}
                                  className="mt-0.5 accent-[#C2410C] w-4 h-4 rounded cursor-pointer shrink-0"
                                />
                                <span
                                  className={`leading-relaxed ${
                                    checked ? 'line-through text-[#7C2D12]/50' : 'text-[#3F2417]'
                                  }`}
                                >
                                  {task}
                                </span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                      <p className="text-[11px] font-semibold text-[#C2410C] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg px-3 py-1.5">
                        {isHi ? 'लक्ष्य:' : 'Milestone:'} {week.milestone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-[#FED7AA] bg-[#FFFBEB] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={exam.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold border border-[#FED7AA] bg-white hover:border-[#C2410C] text-[#7C2D12] rounded-lg inline-flex items-center gap-1.5"
            >
              <span>{t('modalOfficialPortal')}</span>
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
                <span>{isHi ? 'सिलेबस PDF' : 'Syllabus PDF'}</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onStartFreeTest(exam.code);
            }}
            className="px-4 py-2 text-xs sm:text-sm font-bold bg-[#C2410C] text-white rounded-xl hover:bg-[#9A3412] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t('modalStartFreeMock')} ({exam.mode})</span>
          </button>
        </div>
      </div>
    </div>
  );
};

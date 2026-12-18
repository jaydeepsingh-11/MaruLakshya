import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ExamItem } from '../../types';
import { localizeStatus, useLanguage } from '../../contexts/LanguageContext';

interface FeaturedCetCardProps {
  exam: ExamItem;
  onReadMore: (exam: ExamItem) => void;
  onStartFreeTest: (examCode: ExamItem['code']) => void;
  onSetActive?: (examId: string) => void;
  isActiveExam?: boolean;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

const DEFAULT_TARGET = '2027-01-16T09:00:00+05:30';

function computeCountdown(targetIso: string): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (!Number.isFinite(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, expired: false };
}

export const FeaturedCetCard: React.FC<FeaturedCetCardProps> = ({
  exam,
  onReadMore,
  onStartFreeTest,
  onSetActive,
  isActiveExam = false,
}) => {
  const { t, isHi } = useLanguage();
  const targetIso = exam.countdownTargetDate || DEFAULT_TARGET;
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown(targetIso));

  useEffect(() => {
    setCountdown(computeCountdown(targetIso));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  const pad = (n: number) => String(n).padStart(2, '0');
  const shiftsCount = exam.scheduleShifts?.length || 5;
  const modulesCount = exam.syllabus?.length || 9;
  const linkedCount = exam.linkedRecruitments?.length || 6;

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-[#C2410C] bg-gradient-to-br from-[#7C2D12] via-[#9A3412] to-[#C2410C] text-[#FFFBEB] shadow-lg">
      {/* Subtle architectural arch accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border-[22px] border-[#D97706]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-[#D97706]/15 blur-2xl"
      />

      <div className="relative z-10 p-5 sm:p-7 space-y-5">
        {/* Top badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D97706] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#29150B]">
              <Sparkles className="w-3 h-3" />
              <span>{t('priorityBadge')}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-bold text-[#7C2D12]">
              <Calendar className="w-3 h-3 text-[#C2410C]" />
              <span>{localizeStatus(exam.statusDetail || 'Exam Scheduled', isHi)}</span>
            </span>
            <span className="inline-flex items-center rounded-full border border-[#FDE68A]/50 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#FFFBEB]">
              {exam.conductingBody || 'RSSB'}
            </span>
            {exam.advtNo && (
              <span className="inline-flex items-center rounded-full border border-[#FDE68A]/35 bg-black/15 px-2.5 py-1 text-[11px] font-medium text-[#FEF3C7] font-mono-num">
                {isHi ? 'विज्ञापन' : 'Advt'} {exam.advtNo}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FEF3C7]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FBBF24]" />
            <span>
              {t('lastVerified')}: {exam.lastVerifiedDate || '18 Dec 2026'}
            </span>
          </span>
        </div>

        {/* Main title + Live Countdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-white leading-snug">
              {isHi ? exam.titleHi : exam.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#FEF3C7]/95">
              {isHi ? exam.title : exam.titleHi}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-[#FFFBEB]/90">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>
                  {isHi
                    ? `16, 17 एवं 18 जनवरी 2027 (${shiftsCount} शिफ्ट)`
                    : `16, 17 & 18 Jan 2027 (${shiftsCount} Shifts)`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>
                  {isHi
                    ? `${modulesCount} मॉड्यूल · ${linkedCount} संबंधित भर्तियां`
                    : `${modulesCount} Modules · ${linkedCount} Linked Posts`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>
                  {isHi ? 'वैधता' : 'Validity'}: {isHi ? '1 वर्ष' : exam.scoreValidity || '1 Year'}
                </span>
              </span>
            </div>
          </div>

          {/* Live Countdown Box */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#FDE68A]/40 bg-[#29150B]/35 backdrop-blur-xs p-3.5 sm:p-4 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#FDE68A]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#FBBF24]" />
                  <span>{countdown.expired ? t('examWindowStarted') : t('liveCountdownTitle')}</span>
                </span>
                <span className="font-mono-num uppercase tracking-wider text-[10px] text-[#FEF3C7]/80">
                  {isHi ? 'शिफ्ट 1 • सुबह 9' : 'Shift 1 • 9 AM'}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: t('days'), value: pad(countdown.days) },
                  { label: t('hours'), value: pad(countdown.hours) },
                  { label: t('mins'), value: pad(countdown.minutes) },
                  { label: t('secs'), value: pad(countdown.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-lg bg-[#FFFBEB] py-2 px-1 text-[#7C2D12] shadow-xs"
                  >
                    <p className="text-lg sm:text-2xl font-extrabold font-mono-num leading-none text-[#7C2D12]">
                      {unit.value}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#C2410C] mt-1">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Pattern & OMR 5th Option Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { label: t('questionsLabel'), value: '150 MCQs' },
            { label: t('totalMarksLabel'), value: '300 (2/Q)' },
            { label: t('durationLabel'), value: isHi ? '180 + 10 मि.' : '180 + 10 min' },
            { label: t('negativeLabel'), value: '1/3 (0.333)' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/15 bg-white/10 px-3 py-2"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#FDE68A]/90">
                {stat.label}
              </p>
              <p className="text-sm font-bold text-white font-mono-num mt-0.5">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FBBF24]/50 bg-[#29150B]/30 px-3.5 py-2.5 text-xs text-[#FEF3C7]">
          <div className="flex items-start sm:items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-white">{t('fifthOptionAlertTitle')}</strong>{' '}
              {t('fifthOptionAlertBody')}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onReadMore(exam)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#7C2D12] text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#C2410C]" />
            <span>{t('readMoreCetBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFreeTest(exam.code)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t('startFreeOmrBtn')}</span>
          </button>

          {onSetActive && (
            <button
              type="button"
              onClick={() => onSetActive(exam.id)}
              className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                isActiveExam
                  ? 'border-[#FDE68A] bg-white/20 text-white'
                  : 'border-white/35 bg-transparent hover:bg-white/10 text-[#FFFBEB]'
              }`}
            >
              {isActiveExam ? `✓ ${t('activeWorkspaceBtn')}` : t('focusExamBtn')}
            </button>
          )}

          <a
            href={exam.officialWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-white/30 bg-black/15 hover:bg-black/25 text-[#FEF3C7] text-xs font-semibold inline-flex items-center gap-1.5 ml-auto"
          >
            <span>{t('rssbPortal')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

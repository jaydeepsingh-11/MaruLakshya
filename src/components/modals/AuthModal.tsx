import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Eye, EyeOff, Loader2, X } from 'lucide-react';
import { ExamCode, ExamItem, SiteSettings, UserProfile } from '../../types';
import { loginWithSupabase, registerWithSupabase } from '../../lib/supabaseData';
import { useLanguage } from '../../contexts/LanguageContext';
import { BrandLogoMark } from '../ui/JharokhaMotif';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  defaultTargetExam?: ExamCode;
  referralCodeHint?: string;
  exams: ExamItem[];
  siteSettings: SiteSettings;
  onClose: () => void;
  onAuthSuccess: (user: UserProfile, token: string) => void;
}

const TARGET_YEARS = [2026, 2027, 2028] as const;

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'register',
  defaultTargetExam = 'CET-Grad',
  referralCodeHint,
  exams,
  siteSettings,
  onClose,
  onAuthSuccess,
}) => {
  const { t, isHi } = useLanguage();

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [location, setLocation] = useState('');
  const [age, setAge] = useState('');
  const [selectedExamIds, setSelectedExamIds] = useState<string[]>([]);
  const [targetYear, setTargetYear] = useState<number>(2026);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Show ONLY exams marked LIVE by admin (strict filter for registration)
  const liveExams = useMemo(
    () =>
      exams.filter((ex) =>
        ex.availabilityStatus ? ex.availabilityStatus === 'live' : ex.isLive !== false
      ),
    [exams]
  );

  useEffect(() => {
    setMode(initialMode);
    const matched =
      liveExams.find((ex) => ex.code === defaultTargetExam) ||
      liveExams.find((ex) => ex.id === defaultTargetExam) ||
      liveExams[0];
    setSelectedExamIds(matched ? [matched.id] : []);
    setError('');
    setNotice('');
  }, [initialMode, defaultTargetExam, isOpen, liveExams]);

  if (!isOpen) return null;

  const primaryExam =
    liveExams.find((ex) => ex.id === selectedExamIds[0]) || liveExams[0] || exams[0];
  const atMaxExams = selectedExamIds.length >= 2;

  const handleToggleExam = (examId: string) => {
    setError('');
    setSelectedExamIds((prev) => {
      if (prev.includes(examId)) {
        return prev.filter((id) => id !== examId);
      }
      if (prev.length >= 2) {
        return prev;
      }
      return [...prev, examId];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');
    setNotice('');

    if (mode === 'register') {
      if (!fullName.trim()) {
        setError(t('errInvalidName'));
        return;
      }
      const cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone.length !== 10) {
        setError(t('errInvalidPhone'));
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setError(t('errInvalidEmail'));
        return;
      }
      if (!location.trim()) {
        setError(t('errInvalidLocation'));
        return;
      }
      const parsedAge = Number(age);
      if (!age.trim() || !Number.isFinite(parsedAge) || parsedAge < 15 || parsedAge > 60) {
        setError(t('errInvalidAge'));
        return;
      }
      if (selectedExamIds.length === 0 || !primaryExam) {
        setError(t('errNoExamSelected'));
        return;
      }
      if (selectedExamIds.length > 2) {
        setError(t('errMaxTwoExams'));
        return;
      }
      if (password.length < 6) {
        setError(t('errInvalidPassword'));
        return;
      }
    } else {
      if (!email.trim() || !email.includes('@')) {
        setError(t('errInvalidEmail'));
        return;
      }
      if (password.length < 6) {
        setError(t('errInvalidPassword'));
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'register') {
        const cleanPhone = phone.replace(/\D/g, '');
        const chosenCodes = selectedExamIds
          .map((id) => liveExams.find((ex) => ex.id === id)?.id || id)
          .slice(0, 2);

        const result = await registerWithSupabase({
          fullName: fullName.trim(),
          phone: cleanPhone,
          email: email.trim().toLowerCase(),
          gender,
          location: location.trim(),
          city: location.trim(),
          age: Number(age),
          targetExams: chosenCodes,
          targetYear,
          password,
          activeExamId: primaryExam.id,
          targetExam: primaryExam.code,
          referredByCode: referralCodeHint,
        });

        if (result.requiresEmailConfirm) {
          setPassword('');
          setNotice(
            result.error ||
              (isHi
                ? 'खाता बन गया! कृपया लॉगिन करने से पहले अपना ईमेल इनबॉक्स सत्यापित करें।'
                : 'Account created! Please check your email to confirm, then log in.')
          );
          setMode('login');
          return;
        }

        if (result.error || !result.user || !result.token) {
          throw new Error(result.error || 'Registration failed. Please check your details.');
        }

        setPassword('');
        onAuthSuccess(result.user, result.token);
      } else {
        const result = await loginWithSupabase({
          email: email.trim().toLowerCase(),
          password,
        });

        if (result.error || !result.user || !result.token) {
          throw new Error(result.error || 'Invalid email or password.');
        }

        setPassword('');
        onAuthSuccess(result.user, result.token);
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to sign in right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/65 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#FED7AA] rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandLogoMark
              logoUrl={siteSettings.logoUrl}
              siteName={siteSettings.siteName}
              className="w-7 h-7"
            />
            <span id="auth-modal-heading" className="text-base font-bold text-[#7C2D12]">
              {siteSettings.siteName} {t('accountSuffix')}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
            aria-label={t('close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl">
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#C2410C] text-white'
                  : 'text-[#7C2D12] hover:bg-white/70'
              }`}
            >
              {t('tabRegister')}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#C2410C] text-white'
                  : 'text-[#7C2D12] hover:bg-white/70'
              }`}
            >
              {t('tabLogin')}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                {/* 1. Full Name + 2. Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="auth-fullname"
                      className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
                    >
                      {t('fullNameLabel')}
                    </label>
                    <input
                      id="auth-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('fullNamePlaceholder')}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auth-phone"
                      className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
                    >
                      {t('phoneLabel')}
                    </label>
                    <input
                      id="auth-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder={t('phonePlaceholder')}
                      className="w-full px-3.5 py-2.5 text-sm font-mono-num bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                    />
                  </div>
                </div>
              </>
            )}

            {/* 3. Email */}
            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
              >
                {t('emailLabel')}
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
              />
            </div>

            {mode === 'register' && (
              <>
                {/* 4. Gender (pills) + 6. Age + 8. Target Year */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                  <div className="sm:col-span-6">
                    <span className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                      {t('genderLabel')}
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {([
                        { id: 'Male', label: t('genderMale') },
                        { id: 'Female', label: t('genderFemale') },
                        { id: 'Other', label: t('genderOther') },
                      ] as const).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setGender(opt.id)}
                          className={`py-2.5 px-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            gender === opt.id
                              ? 'bg-[#C2410C] text-white border-[#C2410C]'
                              : 'bg-white text-[#7C2D12] border-[#FED7AA] hover:bg-[#FFFBEB]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="auth-age"
                      className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
                    >
                      {t('ageLabel')}
                    </label>
                    <input
                      id="auth-age"
                      type="number"
                      min={15}
                      max={60}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder={t('agePlaceholder')}
                      className="w-full px-3 py-2.5 text-sm font-mono-num bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="auth-target-year"
                      className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
                    >
                      {t('targetYearLabel')}
                    </label>
                    <select
                      id="auth-target-year"
                      value={targetYear}
                      onChange={(e) => setTargetYear(Number(e.target.value))}
                      className="w-full px-2.5 py-2.5 text-sm font-mono-num bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                    >
                      {TARGET_YEARS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 5. City / District / Location — Direct Plain Text Input ONLY (NO dropdown) */}
                <div>
                  <label
                    htmlFor="auth-location"
                    className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
                  >
                    {t('locationLabel')}
                  </label>
                  <input
                    id="auth-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t('locationPlaceholder')}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                  />
                </div>

                {/* 7. Target Exam(s) — Live Exams Only, Strict Max 2 */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#7C2D12]">
                      {t('targetExamsLabel')}
                    </span>
                    <span className="text-[11px] font-bold text-[#C2410C] font-mono-num">
                      {selectedExamIds.length} / 2 {t('selectedCountLabel')}
                    </span>
                  </div>

                  {atMaxExams && (
                    <p className="text-[11px] font-bold text-[#B45309] bg-[#FEF3C7] border border-[#F59E0B]/50 rounded-lg px-3 py-1.5">
                      {t('maxTwoExamsMsg')}
                    </p>
                  )}

                  {liveExams.length === 0 ? (
                    <p className="text-xs text-[#5C3A28] bg-[#FFFBEB] border border-[#FED7AA] rounded-lg px-3 py-2.5">
                      {t('noLiveExamsMsg')}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                      {liveExams.map((ex) => {
                        const checked = selectedExamIds.includes(ex.id);
                        const disabled = !checked && atMaxExams;
                        return (
                          <label
                            key={ex.id}
                            className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs transition-colors ${
                              checked
                                ? 'border-[#C2410C] bg-[#FFFBEB] text-[#7C2D12] cursor-pointer'
                                : disabled
                                  ? 'border-[#FED7AA]/50 bg-[#F5F5F4] text-[#7C2D12]/45 cursor-not-allowed'
                                  : 'border-[#FED7AA] bg-white text-[#29150B] hover:border-[#C2410C]/60 cursor-pointer'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={disabled}
                              onChange={() => handleToggleExam(ex.id)}
                              className="sr-only"
                            />
                            <span
                              className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                                checked
                                  ? 'bg-[#C2410C] border-[#C2410C] text-white'
                                  : disabled
                                    ? 'bg-white border-[#D6D3D1]'
                                    : 'bg-white border-[#C2410C]/50'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="min-w-0">
                              <span className="font-bold block leading-tight">
                                {isHi ? ex.titleHi : ex.title}
                              </span>
                              <span className="text-[10px] text-[#C2410C] font-semibold">
                                {ex.boardCategory} · {ex.mode}
                                {ex.isPriority ? ' · #1' : ''}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {primaryExam && (
                    <p className="text-[11px] text-[#7C2D12] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg px-3 py-2">
                      {t('workspaceModeLabel')}:{' '}
                      <strong className="text-[#C2410C]">
                        {primaryExam.mode === 'OMR'
                          ? isHi
                            ? 'OMR मोड • 5 विकल्प (+10 मिनट अतिरिक्त)'
                            : 'OMR Mode • 5 Options (+10 min OMR time)'
                          : isHi
                            ? 'CBT मोड • ऑनलाइन कंप्यूटर-आधारित परीक्षा'
                            : 'CBT Mode • Online Computer-Based Test'}
                      </strong>
                    </p>
                  )}
                </div>
              </>
            )}

            {/* 9. Password with Show/Hide Eye Toggle */}
            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-[#7C2D12] mb-1.5"
              >
                {t('passwordLabel')}
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('passwordPlaceholder')}
                  className="w-full pl-3.5 pr-11 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#7C2D12]/70 hover:text-[#C2410C] hover:bg-[#FFFBEB] cursor-pointer"
                  aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {notice && (
              <p className="text-xs font-medium text-[#15803D] bg-[#F0FDF4] border border-[#86EFAC] rounded-lg px-3 py-2">
                {notice}
              </p>
            )}

            {error && (
              <p className="text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-65 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{mode === 'register' ? t('creatingAccountBtn') : t('signingInBtn')}</span>
                </>
              ) : (
                <>
                  <span>{mode === 'register' ? t('createAccountBtn') : t('tabLogin')}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

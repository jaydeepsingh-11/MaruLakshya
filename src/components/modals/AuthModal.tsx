import React, { useEffect, useState } from 'react';
import { ArrowRight, Loader2, X } from 'lucide-react';
import { ExamCode, ExamItem, SiteSettings, UserProfile } from '../../types';
import { RAJASTHAN_CITIES } from '../../data/mockData';
import { loginWithSupabase, registerWithSupabase } from '../../lib/supabaseData';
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

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'register',
  defaultTargetExam = 'RAS',
  referralCodeHint,
  exams,
  siteSettings,
  onClose,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('Jaipur');
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setMode(initialMode);
    const matched =
      exams.find((ex) => ex.code === defaultTargetExam) ||
      exams.find((ex) => ex.id === defaultTargetExam) ||
      exams[0];
    setSelectedExamId(matched ? matched.id : '');
    setError('');
    setNotice('');
  }, [initialMode, defaultTargetExam, isOpen, exams]);

  if (!isOpen) return null;

  const chosenExam = exams.find((ex) => ex.id === selectedExamId) || exams[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');
    setNotice('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'register') {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!selectedExamId || !chosenExam) {
        setError('Please select your primary Target Exam.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'register') {
        const result = await registerWithSupabase({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          password,
          city,
          activeExamId: chosenExam.id,
          targetExam: chosenExam.code,
          referredByCode: referralCodeHint,
        });

        if (result.requiresEmailConfirm) {
          setPassword('');
          setNotice(result.error || 'Account created! Please check your email to confirm, then log in.');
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#FED7AA] rounded-2xl max-w-lg w-full shadow-xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandLogoMark
              logoUrl={siteSettings.logoUrl}
              siteName={siteSettings.siteName}
              className="w-7 h-7"
            />
            <span id="auth-modal-heading" className="text-base font-bold text-[#7C2D12]">
              {siteSettings.siteName} Account
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
            aria-label="Close authentication modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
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
              Free Registration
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
              Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Full Name
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Priya Rathore"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aspirant@rajasthan.in"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
              />
            </div>

            {mode === 'register' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="auth-city" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                      City / District
                    </label>
                    <select
                      id="auth-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                    >
                      {RAJASTHAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="auth-exam" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                      Primary Target Exam *
                    </label>
                    <select
                      id="auth-exam"
                      required
                      value={selectedExamId}
                      onChange={(e) => setSelectedExamId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C2410C]/30 focus:border-[#C2410C]"
                    >
                      <option value="" disabled>
                        Select primary target exam...
                      </option>
                      {exams.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.title} ({ex.mode})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {chosenExam && (
                  <p className="text-xs text-[#7C2D12] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg px-3 py-2">
                    Active Workspace Mode:{' '}
                    <strong className="text-[#C2410C]">
                      {chosenExam.mode === 'OMR'
                        ? 'OMR Mode • 5 Options (+10 min OMR time)'
                        : 'CBT Mode • Online Computer-Based Test'}
                    </strong>
                  </p>
                )}
              </div>
            )}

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
                  <span>{mode === 'register' ? 'Creating Account...' : 'Signing In...'}</span>
                </>
              ) : (
                <>
                  <span>{mode === 'register' ? 'Create Free Account & Enter Portal' : 'Login'}</span>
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

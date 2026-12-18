import React, { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, UserCheck, X } from 'lucide-react';
import { ExamCode, ExamItem, UserProfile } from '../../types';
import { DEMO_ADMIN, DEMO_STUDENT, RAJASTHAN_CITIES } from '../../data/mockData';
import { JharokhaLogoMark } from '../ui/JharokhaMotif';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  defaultTargetExam?: ExamCode;
  exams: ExamItem[];
  onClose: () => void;
  onAuthSuccess: (user: UserProfile) => void;
  onSwitchToAdmin: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'register',
  defaultTargetExam = 'RAS',
  exams,
  onClose,
  onAuthSuccess,
  onSwitchToAdmin,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('Jaipur');
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
    const matched =
      exams.find((ex) => ex.code === defaultTargetExam) ||
      exams.find((ex) => ex.id === defaultTargetExam) ||
      exams[0];
    setSelectedExamId(matched ? matched.id : '');
    setError('');
  }, [initialMode, defaultTargetExam, isOpen, exams]);

  if (!isOpen) return null;

  const chosenExam = exams.find((ex) => ex.id === selectedExamId) || exams[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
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

      const newUser: UserProfile = {
        id: `stu-${Date.now()}`,
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        city,
        activeExamId: chosenExam.id,
        targetExam: chosenExam.code,
        role: 'student',
        plan: 'free',
        testsAttempted: 0,
        averageScore: 0,
        rank: null,
        streakDays: 1,
        joinedAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
      onAuthSuccess(newUser);
      return;
    }

    const loggedInName = email.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = loggedInName
      .split(' ')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    onAuthSuccess({
      ...DEMO_STUDENT,
      name: formattedName || DEMO_STUDENT.name,
      email: email.trim().toLowerCase(),
      activeExamId: chosenExam ? chosenExam.id : DEMO_STUDENT.activeExamId,
      targetExam: chosenExam ? chosenExam.code : DEMO_STUDENT.targetExam,
    });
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
            <JharokhaLogoMark className="w-7 h-7" />
            <span id="auth-modal-heading" className="text-base font-bold text-[#7C2D12]">
              MaruLakshya Account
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
              Student Login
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
                placeholder="Minimum 4 characters"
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

            {error && (
              <p className="text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{mode === 'register' ? 'Create Free Account & Enter Portal' : 'Login to Student Portal'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-[#FDE68A] space-y-2.5">
            <p className="text-xs font-medium text-[#7C2D12]/80">
              Instant Demo Access
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onAuthSuccess(DEMO_STUDENT)}
                className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] rounded-lg hover:bg-[#FEF3C7] transition-colors whitespace-nowrap cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Demo Student [Sample UI]</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onAuthSuccess(DEMO_ADMIN);
                  onSwitchToAdmin();
                }}
                className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold border border-[#7C2D12] bg-[#7C2D12] text-white rounded-lg hover:bg-[#5B1F0B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>16-Module Admin Panel</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

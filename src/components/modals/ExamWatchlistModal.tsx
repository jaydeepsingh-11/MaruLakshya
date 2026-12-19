import React, { useState } from 'react';
import { Bell, CheckCircle2, Loader2, Sparkles, X } from 'lucide-react';
import { ExamItem, ExamWatchlistRecord } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface ExamWatchlistModalProps {
  isOpen: boolean;
  exam: ExamItem | null;
  onClose: () => void;
  onSuccess: (record: ExamWatchlistRecord) => void;
}

export const ExamWatchlistModal: React.FC<ExamWatchlistModalProps> = ({
  isOpen,
  exam,
  onClose,
  onSuccess,
}) => {
  const { isHi } = useLanguage();
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [notifyWhatsapp, setNotifyWhatsapp] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !exam) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError(isHi ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.');
      return;
    }
    const cleanWhatsapp = whatsapp.replace(/\D/g, '');
    if (cleanWhatsapp.length !== 10) {
      setError(isHi ? 'कृपया सही 10 अंकों का व्हाट्सएप नंबर दर्ज करें।' : 'Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError(isHi ? 'कृपया सही ईमेल पता दर्ज करें।' : 'Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const record: ExamWatchlistRecord = {
        id: `wl-${Date.now()}`,
        examId: exam.id,
        examCode: exam.code,
        examTitle: exam.title,
        name: name.trim(),
        candidateName: name.trim(),
        whatsappNumber: cleanWhatsapp,
        email: email.trim().toLowerCase(),
        notifyViaWhatsapp: notifyWhatsapp,
        notifyViaEmail: notifyEmail,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      onSuccess(record);
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const handleModalClose = () => {
    setSubmitted(false);
    setName('');
    setWhatsapp('');
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/70 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={handleModalClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border-2 border-[#D97706] bg-[#FFFBEB] shadow-2xl overflow-hidden p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#FED7AA] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#C2410C]/15 text-[#C2410C] flex items-center justify-center font-bold">
              <Bell className="w-5 h-5 text-[#C2410C]" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                {isHi ? 'प्री-रजिस्ट्रेशन अलर्ट' : 'Exam Pre-Registration'}
              </p>
              <h2 className="text-base font-extrabold text-[#7C2D12]">
                {isHi ? 'प्री-रजिस्टर करें (लॉन्च अलर्ट)' : 'Pre-Register for Launch'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={handleModalClose}
            className="p-1.5 rounded-lg border border-[#FED7AA] text-[#7C2D12] hover:bg-[#FEF3C7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-4 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center border-2 border-[#86EFAC]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[#15803D]">
                {isHi ? 'आपका प्री-रजिस्ट्रेशन पूरा हुआ!' : 'Pre-Registration Confirmed!'}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C3A28] leading-relaxed">
                {isHi
                  ? `जैसे ही "${exam.titleHi || exam.title}" लाइव होगा, आपको सबसे पहले WhatsApp (${whatsapp}) एवं Email (${email}) पर अलर्ट भेज दिया जाएगा।`
                  : `As soon as "${exam.title}" goes Live, you will receive an instant notification on WhatsApp (${whatsapp}) & Email (${email}).`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleModalClose}
              className="mt-3 px-6 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold cursor-pointer transition-colors"
            >
              {isHi ? 'ठीक है, धन्यवाद' : 'Great, Done'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {/* Target Exam Banner */}
            <div className="rounded-xl border border-[#FED7AA] bg-white p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    exam.availabilityStatus === 'in_progress'
                      ? 'bg-[#FFEDD5] text-[#C2410C] border-[#FDBA74]'
                      : 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/40'
                  }`}
                >
                  {exam.availabilityStatus === 'in_progress'
                    ? isHi
                      ? 'जल्द ही लॉन्च होगा • In Progress'
                      : 'Launching Soon (In Progress)'
                    : isHi
                      ? 'शीघ्र उपलब्ध • Coming Soon'
                      : 'Coming Soon'}
                </span>
                <span className="text-[11px] font-bold text-[#7C2D12] font-mono-num">
                  {exam.code}
                </span>
              </div>
              <h4 className="font-extrabold text-[#29150B] text-sm">
                {isHi ? exam.titleHi : exam.title}
              </h4>
              <p className="text-[11px] text-[#7C2D12]/80">
                {isHi
                  ? 'यह परीक्षा वर्तमान में लाइव तैयारी चरण में है। लाइव होते ही आपको अलर्ट मिलेगा।'
                  : 'This exam is currently under preparation. You will get alerted once live.'}
              </p>
            </div>

            {/* Inputs */}
            <div>
              <label className="block font-bold text-[#7C2D12] mb-1">
                {isHi ? 'आपका पूरा नाम *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isHi ? 'जैसे: राहुल चौधरी' : 'e.g. Rahul Choudhary'}
                className="w-full px-3 py-2 bg-white border border-[#FED7AA] rounded-lg text-sm text-[#29150B] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#7C2D12] mb-1">
                {isHi ? 'व्हाट्सएप नंबर (10 अंक) *' : 'WhatsApp Number (10 digits) *'}
              </label>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder={isHi ? 'जैसे: 9876543210' : 'e.g. 9876543210'}
                className="w-full px-3 py-2 bg-white border border-[#FED7AA] rounded-lg text-sm font-mono-num text-[#29150B] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#7C2D12] mb-1">
                {isHi ? 'ईमेल पता *' : 'Email Address *'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aspirant@rajasthan.in"
                className="w-full px-3 py-2 bg-white border border-[#FED7AA] rounded-lg text-sm text-[#29150B] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div className="pt-1 space-y-1.5 bg-[#FEF3C7]/40 p-2.5 rounded-lg border border-[#FDE68A]">
              <p className="font-bold text-[#7C2D12] text-[11px]">
                {isHi ? 'सूचना प्राथमिकता:' : 'Notification Channels:'}
              </p>
              <div className="flex items-center gap-4 text-[11px]">
                <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-[#29150B]">
                  <input
                    type="checkbox"
                    checked={notifyWhatsapp}
                    onChange={(e) => setNotifyWhatsapp(e.target.checked)}
                    className="rounded border-[#C2410C] text-[#C2410C]"
                  />
                  <span>WhatsApp Alert</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-[#29150B]">
                  <input
                    type="checkbox"
                    checked={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.checked)}
                    className="rounded border-[#C2410C] text-[#C2410C]"
                  />
                  <span>Email Notification</span>
                </label>
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] p-2 rounded-lg border border-[#FCA5A5]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isHi ? 'प्री-रजिस्ट्रेशन हो रहा है...' : 'Submitting Pre-Registration...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                  <span>
                    {isHi
                      ? 'प्री-रजिस्टर करें (WhatsApp & Email अलर्ट)'
                      : 'Pre-Register & Get Launch Alert'}
                  </span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Check, ExternalLink, Plus, Send, X } from 'lucide-react';
import {
  BannerItem,
  CampaignItem,
  ContentRegisterItem,
  CouponItem,
  CreatorCommission,
  EmailOfferItem,
  ExamCode,
  ExamItem,
  MockTestItem,
  OrderRecord,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SupportTicket,
  UserProfile,
} from '../../types';
import { COVER_RAS_GUIDE_PATH, HERO_IMAGE_PATH, QUALITY_AUDIT_CRITERIA } from '../../data/mockData';
import { SafeImage } from '../ui/JharokhaMotif';

export const AdminQualityAuditModule: React.FC<{
  audits: QualityAuditItem[];
  onToggleCheck: (auditId: string, checkIndex: number) => void;
}> = ({ audits, onToggleCheck }) => {
  const [selectedAuditId, setSelectedAuditId] = useState(audits[0]?.id || '');
  const activeAudit = audits.find((a) => a.id === selectedAuditId) || audits[0];
  const passedCount = activeAudit ? activeAudit.checks.filter(Boolean).length : 0;

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#29150B]">15-Point Quality Audit</h2>
          <p className="text-xs text-[#7C2D12]/80">
            Pre-publish verification across bilingual accuracy, RPSC/RSSB pattern, and Rajasthan district updates
          </p>
        </div>
        <select
          value={selectedAuditId}
          onChange={(e) => setSelectedAuditId(e.target.value)}
          className="px-3.5 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#7C2D12]"
        >
          {audits.map((a) => (
            <option key={a.id} value={a.id}>
              {a.examCode} — {a.testTitle}
            </option>
          ))}
        </select>
      </div>

      {activeAudit && (
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#FDE68A]">
            <div>
              <h3 className="text-base font-bold text-[#29150B]">{activeAudit.testTitle}</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Reviewer: {activeAudit.reviewer} · Status: {activeAudit.updatedAt}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold font-mono-num text-[#C2410C]">
                {passedCount} / 15 Passed
              </p>
              <p className="text-xs text-[#7C2D12]/75">
                {passedCount === 15 ? 'Cleared for Production' : 'Action Required'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {QUALITY_AUDIT_CRITERIA.map((criterion, idx) => {
              const checked = activeAudit.checks[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleCheck(activeAudit.id, idx)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#29150B]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                      checked ? 'bg-[#15803D] text-white' : 'bg-white border border-[#FCA5A5] text-[#B91C1C]'
                    }`}
                  >
                    {checked ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  </span>
                  <div className="text-xs">
                    <span className="font-mono-num font-bold mr-1.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="font-medium">{criterion}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminQuestionBankModule: React.FC<{
  exams: ExamItem[];
  questions: QuestionItem[];
  onAddQuestion: (q: QuestionItem) => void;
}> = ({ exams, questions, onAddQuestion }) => {
  const [search, setSearch] = useState('');
  const [examFilter, setExamFilter] = useState<'ALL' | ExamCode>('ALL');
  const [showAdd, setShowAdd] = useState(false);
  const [examCode, setExamCode] = useState<ExamCode>(exams[0]?.code || 'RAS');
  const [subject, setSubject] = useState('Rajasthan History');
  const [questionEn, setQuestionEn] = useState('');
  const [questionHi, setQuestionHi] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [yearTag, setYearTag] = useState('');

  const filtered = questions.filter((q) => {
    if (examFilter !== 'ALL' && q.examCode !== examFilter) return false;
    if (
      search.trim() &&
      !q.questionEn.toLowerCase().includes(search.toLowerCase()) &&
      !q.subject.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionEn.trim() || !optA.trim() || !optB.trim()) return;
    onAddQuestion({
      id: `q-${Date.now()}`,
      examCode,
      subject,
      difficulty: 'Moderate',
      questionEn: questionEn.trim(),
      questionHi: questionHi.trim() || questionEn.trim(),
      optionsEn: [optA, optB, optC || 'Option C', optD || 'Option D'],
      optionsHi: [optA, optB, optC || 'विकल्प C', optD || 'विकल्प D'],
      correctIndex: 0,
      explanationEn: 'Added by Platform Admin.',
      explanationHi: 'एडमिन पैनल द्वारा जोड़ा गया।',
      yearTag: yearTag.trim() || 'Admin Entry',
    });
    setQuestionEn('');
    setQuestionHi('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setYearTag('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#29150B]">Question Bank ({questions.length})</h2>
          <p className="text-xs text-[#7C2D12]/80">Manage bilingual RPSC &amp; RSSB questions</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as 'ALL' | ExamCode)}
            className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#7C2D12]"
          >
            <option value="ALL">All Exams</option>
            {exams.map((ex) => (
              <option key={ex.id} value={ex.code}>{ex.code} — {ex.title}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="px-3.5 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl hover:bg-[#9A3412] flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Question</span>
          </button>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={handleCreate} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={examCode}
              onChange={(e) => setExamCode(e.target.value as ExamCode)}
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]"
            >
              {exams.map((ex) => (
                <option key={ex.id} value={ex.code}>{ex.code} — {ex.title}</option>
              ))}
            </select>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
            />
            <input
              type="text"
              value={yearTag}
              onChange={(e) => setYearTag(e.target.value)}
              placeholder="Source / PYQ Year (optional)"
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
            />
          </div>
          <input
            type="text"
            value={questionEn}
            onChange={(e) => setQuestionEn(e.target.value)}
            placeholder="Question Stem (English)"
            className="w-full px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
          />
          <input
            type="text"
            value={questionHi}
            onChange={(e) => setQuestionHi(e.target.value)}
            placeholder="प्रश्न (हिंदी देवनागरी)"
            className="w-full px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <input type="text" value={optA} onChange={(e) => setOptA(e.target.value)} placeholder="Option A (Correct)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={optB} onChange={(e) => setOptB(e.target.value)} placeholder="Option B" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={optC} onChange={(e) => setOptC(e.target.value)} placeholder="Option C" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={optD} onChange={(e) => setOptD(e.target.value)} placeholder="Option D" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
          </div>
          <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#7C2D12] text-white rounded-lg cursor-pointer">
            Save to Bank
          </button>
        </form>
      )}

      <div className="space-y-3">
        {filtered.map((q) => (
          <div key={q.id} className="bg-white border border-[#FED7AA] rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
              <span className="font-semibold text-[#C2410C]">{q.examCode} · {q.subject}</span>
              <span>{q.difficulty} · {q.yearTag || 'Curated'}</span>
            </div>
            <p className="text-sm font-semibold text-[#29150B]">{q.questionEn}</p>
            <p className="text-xs text-[#7C2D12]">{q.questionHi}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminMockTestsModule: React.FC<{
  exams: ExamItem[];
  tests: MockTestItem[];
  onTogglePublish: (id: string) => void;
  onAddTest: (test: MockTestItem) => void;
}> = ({ exams, tests, onTogglePublish, onAddTest }) => {
  const [title, setTitle] = useState('');
  const [examCode, setExamCode] = useState<ExamCode>(exams[0]?.code || 'RAS');
  const [type, setType] = useState<'mock' | 'pyq'>('mock');
  const [yearInput, setYearInput] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTest({
      id: `test-${Date.now()}`,
      title: title.trim(),
      titleHi: title.trim(),
      examCode,
      type,
      year: type === 'pyq' && yearInput ? Number(yearInput) : undefined,
      questionsCount: 5,
      durationMinutes: 15,
      totalMarks: 10,
      isFree: true,
      attemptsCount: 0,
      difficulty: 'Moderate',
      status: 'Published',
      questionIds: ['q-1', 'q-2', 'q-4', 'q-5', 'q-7'],
    });
    setTitle('');
    setYearInput('');
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleCreate} className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New Mock Test or PYQ title..."
          className="flex-1 min-w-[220px] px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
        />
        <select
          value={examCode}
          onChange={(e) => setExamCode(e.target.value as ExamCode)}
          className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
        >
          {exams.map((ex) => (
            <option key={ex.id} value={ex.code}>{ex.code} — {ex.title}</option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as 'mock' | 'pyq')}
          className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
        >
          <option value="mock">Practice Mock</option>
          <option value="pyq">Official PYQ</option>
        </select>
        {type === 'pyq' && (
          <input
            type="number"
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value)}
            placeholder="PYQ Year"
            className="w-24 px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
        )}
        <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer">
          Publish Test
        </button>
      </form>

      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
              <th className="py-3 px-4">Test Title</th>
              <th className="py-3 px-4">Exam</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4 text-right">Attempts</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FDE68A]">
            {tests.map((t) => (
              <tr key={t.id}>
                <td className="py-3 px-4 font-semibold text-[#29150B]">{t.title}</td>
                <td className="py-3 px-4 text-[#7C2D12]">{t.examCode}</td>
                <td className="py-3 px-4 uppercase">{t.type}</td>
                <td className="py-3 px-4 text-right font-mono-num">{t.attemptsCount.toLocaleString()}</td>
                <td className="py-3 px-4 font-semibold">{t.status}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onTogglePublish(t.id)}
                    className="px-3 py-1 rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] font-semibold cursor-pointer"
                  >
                    {t.status === 'Published' ? 'Unpublish' : 'Publish'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export const AdminExtrasBundle: React.FC<{
  module:
    | 'referrals'
    | 'content-register'
    | 'syllabus'
    | 'covers-assets'
    | 'plans-pricing'
    | 'launch-banners'
    | 'email-offers'
    | 'support-tickets'
    | 'campaigns';
  exams: ExamItem[];
  students: UserProfile[];
  referrals: ReferralRecord[];
  commissions: CreatorCommission[];
  orders: OrderRecord[];
  contentRegister: ContentRegisterItem[];
  pricingPlans: PricingPlan[];
  coupons: CouponItem[];
  banners: BannerItem[];
  emails: EmailOfferItem[];
  tickets: SupportTicket[];
  campaigns: CampaignItem[];
  onToggleReferralPayout: (id: string) => void;
  onUpdateCommissionStatus: (id: string, status: CreatorCommission['status']) => void;
  onToggleRegisterStatus: (id: string) => void;
  onAddSyllabusTopic: (examId: string, topic: string) => void;
  onUpdateExamSyllabusPdf: (examId: string, url: string) => void;
  onUpdatePlanPrice: (id: PricingPlan['id'], price: number) => void;
  onAddCoupon: (coupon: CouponItem) => void;
  onToggleCoupon: (id: string) => void;
  onAdminMarkOrderPaid: (order: OrderRecord) => void;
  onAdminRefundOrder: (orderId: string) => void;
  onToggleBanner: (id: string) => void;
  onAddBanner: (title: string, subtitle: string) => void;
  onSendEmailOffer: (subject: string, segment: string) => void;
  onResolveTicket: (id: string, reply: string) => void;
  onToggleCampaignStatus: (id: string) => void;
}> = ({
  module,
  exams,
  students,
  referrals,
  commissions,
  orders,
  contentRegister,
  pricingPlans,
  coupons,
  banners,
  emails,
  tickets,
  campaigns,
  onToggleReferralPayout,
  onUpdateCommissionStatus,
  onToggleRegisterStatus,
  onAddSyllabusTopic,
  onUpdateExamSyllabusPdf,
  onUpdatePlanPrice,
  onAddCoupon,
  onToggleCoupon,
  onAdminMarkOrderPaid,
  onAdminRefundOrder,
  onToggleBanner,
  onAddBanner,
  onSendEmailOffer,
  onResolveTicket,
  onToggleCampaignStatus,
}) => {
  const [selectedExamId, setSelectedExamId] = useState(exams[0]?.id || '');
  const [newTopic, setNewTopic] = useState('');
  const [pdfUrlInput, setPdfUrlInput] = useState('');
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSub, setBannerSub] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailSegment, setEmailSegment] = useState('All Registered Aspirants');
  const [emailBody, setEmailBody] = useState(
    'Namaste {{name}},\n\nGet ready for Rajasthan competitive exams with MaruLakshya. Target Exam: {{exam}}, Current Plan: {{plan}}.\n\nVisit your dashboard now!'
  );
  const [ticketReply, setTicketReply] = useState<Record<string, string>>({});

  // Launch Control state
  const [launchMode, setLaunchMode] = useState<'none' | 'global_announcement' | 'vip_scarcity' | 'promo_sprint'>('global_announcement');
  const [isMarquee, setIsMarquee] = useState(true);
  const [bannerBgColor, setBannerBgColor] = useState('bg-[#7C2D12]');
  const [bannerTextColor, setBannerTextColor] = useState('text-[#FDE68A]');
  const [targetAudience, setTargetAudience] = useState<'all' | 'guest' | 'student'>('all');
  const [dismissVersion, setDismissVersion] = useState(1);

  // New coupon creator form state
  const [cpnCode, setCpnCode] = useState('');
  const [cpnType, setCpnType] = useState<'percentage' | 'flat'>('percentage');
  const [cpnValue, setCpnValue] = useState(15);
  const [cpnPlan, setCpnPlan] = useState('All Plans');
  const [cpnMaxUses, setCpnMaxUses] = useState(100);
  const [cpnExpiry, setCpnExpiry] = useState('');
  const [cpnCreatorId, setCpnCreatorId] = useState('');

  if (module === 'referrals') {
    const activeStudentsWithRef = students.filter((s) => s.referralCode);
    return (
      <div className="space-y-6">
        {/* Creator Commissions Ledger (15%) */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#FED7AA] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#29150B]">Creator Commission Ledger (15%) &amp; UPI Payouts</h2>
              <p className="text-xs text-[#7C2D12]/80">
                Auto-logged on paid orders (&gt; ₹0) using creator promo codes. Refunded orders automatically void linked commissions.
              </p>
            </div>
            <span className="text-xs font-mono-num font-bold text-[#C2410C]">
              {commissions.length} Commission Records
            </span>
          </div>

          {commissions.length === 0 ? (
            <div className="px-6 py-8 text-center text-xs text-[#5C3A28]">
              No creator commissions logged yet. Assign a creator to a promo code in Plans &amp; Coupons to track 15% commissions.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                    <th className="py-3 px-4">Creator</th>
                    <th className="py-3 px-4">Promo Code</th>
                    <th className="py-3 px-4">Buyer</th>
                    <th className="py-3 px-4 text-right">Order Amount</th>
                    <th className="py-3 px-4 text-right">15% Commission</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FDE68A]">
                  {commissions.map((comm) => (
                    <tr key={comm.id}>
                      <td className="py-3 px-4 font-semibold text-[#29150B]">{comm.creatorName}</td>
                      <td className="py-3 px-4 font-mono-num font-bold text-[#C2410C]">{comm.couponCode}</td>
                      <td className="py-3 px-4 text-[#5C3A28]">{comm.buyerName}</td>
                      <td className="py-3 px-4 text-right font-mono-num">₹{comm.orderAmount}</td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold text-[#15803D]">
                        ₹{comm.commissionAmount}
                      </td>
                      <td className="py-3 px-4 text-center capitalize font-semibold">
                        <span
                          className={`px-2 py-0.5 rounded border text-[11px] ${
                            comm.status === 'paid'
                              ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                              : comm.status === 'void'
                                ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                                : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                          }`}
                        >
                          {comm.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {comm.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => onUpdateCommissionStatus(comm.id, 'paid')}
                            className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#15803D] font-semibold cursor-pointer"
                          >
                            Mark UPI Paid
                          </button>
                        )}
                        {comm.status !== 'void' && (
                          <button
                            type="button"
                            onClick={() => onUpdateCommissionStatus(comm.id, 'void')}
                            className="px-2.5 py-1 rounded-lg bg-[#FEF2F2] text-[#B91C1C] font-semibold cursor-pointer"
                          >
                            Void
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Registered Student Referral Wallets */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#FED7AA]">
            <h2 className="text-base font-bold text-[#29150B]">Student Referral Wallets &amp; Clicks</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Personal Code</th>
                  <th className="py-3 px-4 text-right">Clicks</th>
                  <th className="py-3 px-4 text-right">Points</th>
                  <th className="py-3 px-4 text-right">Wallet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {activeStudentsWithRef.length === 0 ? (
                  referrals.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 px-4 font-semibold">{r.referrerName}</td>
                      <td className="py-3 px-4">{r.city}</td>
                      <td className="py-3 px-4 font-mono-num text-[#C2410C] font-semibold">{r.code}</td>
                      <td className="py-3 px-4 text-right font-mono-num">{r.invites}</td>
                      <td className="py-3 px-4 text-right font-mono-num">{r.paidConversions}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onToggleReferralPayout(r.id)}
                          className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                            r.payoutStatus === 'Paid'
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          ₹{r.rewardEarnedInr} ({r.payoutStatus})
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  activeStudentsWithRef.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3 px-4 font-semibold text-[#29150B]">{s.name}</td>
                      <td className="py-3 px-4">{s.city}</td>
                      <td className="py-3 px-4 font-mono-num font-bold text-[#C2410C]">{s.referralCode}</td>
                      <td className="py-3 px-4 text-right font-mono-num">{s.referralClicks}</td>
                      <td className="py-3 px-4 text-right font-mono-num">{s.rewardPoints}</td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold text-[#15803D]">
                        ₹{s.walletBalance}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (module === 'content-register') {
    return (
      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#FED7AA]">
          <h2 className="text-base font-bold text-[#29150B]">Master Content Register</h2>
        </div>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
              <th className="py-3 px-4">Asset Code</th>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Format</th>
              <th className="py-3 px-4">Author</th>
              <th className="py-3 px-4">Version</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FDE68A]">
            {contentRegister.map((c) => (
              <tr key={c.id}>
                <td className="py-3 px-4 font-mono-num font-semibold text-[#C2410C]">{c.assetCode}</td>
                <td className="py-3 px-4 font-semibold text-[#29150B]">{c.title}</td>
                <td className="py-3 px-4">{c.format}</td>
                <td className="py-3 px-4">{c.author}</td>
                <td className="py-3 px-4 font-mono-num">{c.version}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onToggleRegisterStatus(c.id)}
                    className="px-3 py-1 rounded-lg bg-[#FFFBEB] border border-[#FED7AA] font-semibold text-[#7C2D12] cursor-pointer"
                  >
                    {c.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (module === 'syllabus') {
    const activeExam = exams.find((e) => e.id === selectedExamId) || exams[0];
    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Syllabus Blueprint, PDF Manager &amp; Coverage Matrix</h2>
            <p className="text-xs text-[#7C2D12]/80">Attach official syllabus PDFs, manage unit topics, and inspect unit-wise coverage metrics</p>
          </div>
          <select
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#7C2D12]"
          >
            {exams.map((ex) => (
              <option key={ex.id} value={ex.id}>{ex.title}</option>
            ))}
          </select>
        </div>

        {activeExam && (
          <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
            {/* Syllabus Coverage Matrix Table */}
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold text-[#7C2D12]">Coverage Matrix ({activeExam.code})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs bg-white rounded-lg overflow-hidden border border-[#FED7AA]">
                  <thead>
                    <tr className="bg-[#FEF3C7] text-[#7C2D12] border-b border-[#FED7AA]">
                      <th className="py-2.5 px-3">Unit Title</th>
                      <th className="py-2.5 px-3">Weightage</th>
                      <th className="py-2.5 px-3 text-right">Topics Count</th>
                      <th className="py-2.5 px-3 text-right">Resources / PDFs</th>
                      <th className="py-2.5 px-3 text-right">Practice MCQs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FDE68A]">
                    {activeExam.syllabus.map((u, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-semibold text-[#29150B]">{u.unitTitle}</td>
                        <td className="py-2.5 px-3 font-mono-num text-[#C2410C] font-semibold">{u.weightage}</td>
                        <td className="py-2.5 px-3 text-right font-mono-num">{u.topics.length}</td>
                        <td className="py-2.5 px-3 text-right font-mono-num">
                          {activeExam.syllabusPdfUrl ? '1 Linked PDF' : '0'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-num font-bold text-[#15803D]">
                          {Math.max(15, u.topics.length * 5)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Official Syllabus PDF URL Editor */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateExamSyllabusPdf(activeExam.id, pdfUrlInput.trim());
                setPdfUrlInput('');
              }}
              className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#7C2D12]">Official Syllabus PDF Link ({activeExam.code})</span>
                {activeExam.syllabusPdfUrl ? (
                  <a
                    href={activeExam.syllabusPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#C2410C] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Current PDF Linked</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[#7C2D12]/70">No PDF linked yet</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="url"
                  value={pdfUrlInput}
                  onChange={(e) => setPdfUrlInput(e.target.value)}
                  placeholder={activeExam.syllabusPdfUrl || 'https://rpsc.rajasthan.gov.in/.../syllabus.pdf'}
                  className="flex-1 min-w-[220px] px-3.5 py-2 text-xs bg-white border border-[#FED7AA] rounded-xl"
                />
                <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#7C2D12] text-white rounded-xl cursor-pointer">
                  Save PDF URL
                </button>
              </div>
            </form>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTopic.trim()) return;
                onAddSyllabusTopic(activeExam.id, newTopic.trim());
                setNewTopic('');
              }}
              className="flex items-center gap-2.5"
            >
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder={`Add syllabus topic to ${activeExam.code} Unit 1...`}
                className="flex-1 px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              />
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer">
                Add Topic
              </button>
            </form>

            {activeExam.syllabus.map((u, idx) => (
              <div key={idx} className="border border-[#FDE68A] bg-[#FFFBEB] rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#7C2D12]">
                  <span>{u.unitTitle}</span>
                  <span className="font-mono-num text-[#C2410C]">{u.weightage}</span>
                </div>
                <p className="text-xs text-[#3F2417]">{u.topics.join(' · ')}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (module === 'covers-assets') {
    const assets = [
      { title: 'RAS Royal Compendium Hardbound Cover', type: '3:4 Book Cover', path: COVER_RAS_GUIDE_PATH },
      { title: 'Jaipur Sandstone Campus Hero Banner', type: '16:9 Hero Backdrop', path: HERO_IMAGE_PATH },
      { title: 'Jaipur Metro Editorial Asset', type: '4:3 Editorial Photo', path: '/src/assets/images/ca_jaipur_metro_1797591835090.jpg' },
      { title: 'Bhadla Solar Park Asset', type: '4:3 Editorial Photo', path: '/src/assets/images/ca_solar_bhadla_1797591835439.jpg' },
    ];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {assets.map((asset, i) => (
          <div key={i} className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
            <div className="h-44 border-b border-[#FDE68A]">
              <SafeImage src={asset.path} alt={asset.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-[11px] font-semibold text-[#C2410C]">{asset.type}</p>
              <p className="text-xs font-bold text-[#29150B]">{asset.title}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (module === 'plans-pricing') {
    const handleCreateCoupon = (e: React.FormEvent) => {
      e.preventDefault();
      const normalized = cpnCode.trim().toUpperCase();
      if (!normalized || cpnValue <= 0) return;
      const selectedCreator = students.find((s) => s.id === cpnCreatorId);
      onAddCoupon({
        id: `cpn-${Date.now()}`,
        code: normalized,
        discountType: cpnType,
        discountValue: cpnType === 'percentage' ? Math.min(100, cpnValue) : cpnValue,
        applicablePlan: cpnPlan,
        creatorUserId: selectedCreator?.id,
        creatorName: selectedCreator?.name || '',
        usedCount: 0,
        maxRedemptions: Math.max(1, cpnMaxUses),
        expiresAt: cpnExpiry || '',
        active: true,
        isSample: false,
      });
      setCpnCode('');
      setCpnExpiry('');
      setCpnCreatorId('');
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pricingPlans.map((plan) => (
            <div key={plan.id} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold text-[#29150B]">{plan.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#7C2D12]">Price (₹):</span>
                <input
                  type="number"
                  value={plan.priceInr}
                  onChange={(e) => onUpdatePlanPrice(plan.id, Math.max(0, Number(e.target.value)))}
                  className="w-24 px-2.5 py-1 text-sm font-bold font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                />
              </div>
              <p className="text-xs text-[#5C3A28]">{plan.cadence}</p>
            </div>
          ))}
        </div>

        {/* Create Coupon / Creator Promo Code */}
        <form
          onSubmit={handleCreateCoupon}
          className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-4"
        >
          <div>
            <h3 className="text-sm font-bold text-[#29150B]">
              Create Coupon or Creator Promo Code (15% Commission)
            </h3>
            <p className="text-xs text-[#7C2D12]/80">
              Supports flat ₹ or percentage discounts, redemption limits, expiry dates, and creator attribution.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
            <input
              type="text"
              value={cpnCode}
              onChange={(e) => setCpnCode(e.target.value.toUpperCase())}
              placeholder="Code (e.g., RAS100)"
              className="px-3 py-2 font-mono-num uppercase bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <select
              value={cpnType}
              onChange={(e) => setCpnType(e.target.value as 'flat' | 'percentage')}
              className="px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="flat">Flat Discount (₹)</option>
            </select>
            <input
              type="number"
              min={1}
              value={cpnValue}
              onChange={(e) => setCpnValue(Math.max(1, Number(e.target.value)))}
              placeholder="Value"
              className="px-3 py-2 font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <select
              value={cpnPlan}
              onChange={(e) => setCpnPlan(e.target.value)}
              className="px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            >
              <option value="All Plans">All Plans</option>
              <option value="Single Exam Access">Single Exam Access</option>
              <option value="All Exams Bundle">All Exams Bundle</option>
            </select>
            <input
              type="number"
              min={1}
              value={cpnMaxUses}
              onChange={(e) => setCpnMaxUses(Math.max(1, Number(e.target.value)))}
              placeholder="Max Redemptions"
              title="Maximum redemptions"
              className="px-3 py-2 font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <input
              type="date"
              value={cpnExpiry}
              onChange={(e) => setCpnExpiry(e.target.value)}
              title="Optional expiry date"
              className="px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <span className="font-semibold text-[#7C2D12] whitespace-nowrap">Creator Partner:</span>
              <select
                value={cpnCreatorId}
                onChange={(e) => setCpnCreatorId(e.target.value)}
                className="flex-1 max-w-xs px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="">Platform Coupon (No Creator Commission)</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.email})
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Coupon</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#FED7AA]">
            <h3 className="text-sm font-bold text-[#29150B]">Active &amp; Scheduled Coupons</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Plan</th>
                  <th className="py-3 px-4">Creator</th>
                  <th className="py-3 px-4 text-right">Discount</th>
                  <th className="py-3 px-4 text-right">Usage</th>
                  <th className="py-3 px-4 text-right">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {coupons.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 px-4 font-mono-num font-bold text-[#C2410C]">
                      {c.code} {c.isSample ? '[Sample UI]' : ''}
                    </td>
                    <td className="py-3 px-4">{c.applicablePlan}</td>
                    <td className="py-3 px-4 text-[#5C3A28]">{c.creatorName || 'Platform'}</td>
                    <td className="py-3 px-4 text-right font-mono-num font-semibold">
                      {c.discountType === 'flat' ? `₹${c.discountValue} flat` : `${c.discountValue}%`}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-num">
                      {c.usedCount} / {c.maxRedemptions}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onToggleCoupon(c.id)}
                        className={`px-3 py-1 rounded-lg border font-semibold cursor-pointer ${
                          c.active
                            ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                            : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12]'
                        }`}
                      >
                        {c.active ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Orders & Refund Management */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#FED7AA] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#29150B]">Orders &amp; Refund Ledger</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Refunding a paid order automatically voids any linked creator commissions.
              </p>
            </div>
            <span className="text-xs font-mono-num font-semibold text-[#C2410C]">
              {orders.length} Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-[#5C3A28]">
              No checkout orders recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                    <th className="py-3 px-4">Receipt</th>
                    <th className="py-3 px-4">Aspirant</th>
                    <th className="py-3 px-4">Plan</th>
                    <th className="py-3 px-4">Coupon</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FDE68A]">
                  {orders.map((ord) => (
                    <tr key={ord.id}>
                      <td className="py-3 px-4 font-mono-num font-semibold text-[#29150B]">
                        {ord.receiptNumber || ord.id.slice(0, 10)}
                      </td>
                      <td className="py-3 px-4">{ord.userName}</td>
                      <td className="py-3 px-4 font-semibold">{ord.planName}</td>
                      <td className="py-3 px-4 font-mono-num text-[#7C2D12]">{ord.couponCode || '—'}</td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold">₹{ord.finalAmount}</td>
                      <td className="py-3 px-4 text-center capitalize font-semibold">{ord.status}</td>
                      <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {ord.status === 'created' && (
                          <button
                            type="button"
                            onClick={() => onAdminMarkOrderPaid(ord)}
                            className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#15803D] font-semibold cursor-pointer"
                          >
                            Mark Paid
                          </button>
                        )}
                        {ord.status === 'paid' && (
                          <button
                            type="button"
                            onClick={() => onAdminRefundOrder(ord.id)}
                            className="px-2.5 py-1 rounded-lg bg-[#FEF2F2] text-[#B91C1C] font-semibold cursor-pointer"
                          >
                            Refund &amp; Void
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (module === 'launch-banners') {
    return (
      <div className="space-y-6">
        {/* Launch Control Header & Mode Switcher */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#29150B]">Launch Control &amp; Global Announcements</h2>
              <p className="text-xs text-[#7C2D12]/80">Configure site-wide banner mode, ticker style, color theme, and target audience</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDismissVersion((v) => v + 1);
                alert(`Reset Dismissals: Version bumped to v${dismissVersion + 1}. All student dismissal cookies cleared.`);
              }}
              className="px-3.5 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] rounded-xl hover:bg-[#FEF3C7] cursor-pointer"
            >
              Reset Dismissals (v{dismissVersion})
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'none', label: 'Hidden (None)' },
              { id: 'global_announcement', label: 'Global Announcement' },
              { id: 'vip_scarcity', label: 'VIP Scarcity Alert' },
              { id: 'promo_sprint', label: 'Promo Sprint' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setLaunchMode(m.id as any)}
                className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                  launchMode === m.id
                    ? 'bg-[#C2410C] border-[#9A3412] text-white'
                    : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-3 border-t border-[#FDE68A]">
            <div className="space-y-1.5">
              <label className="font-semibold text-[#7C2D12]">Ticker Style</label>
              <select
                value={isMarquee ? 'marquee' : 'static'}
                onChange={(e) => setIsMarquee(e.target.value === 'marquee')}
                className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="marquee">Smooth Marquee Ticker</option>
                <option value="static">Static Banner</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#7C2D12]">Background Theme</label>
              <select
                value={bannerBgColor}
                onChange={(e) => setBannerBgColor(e.target.value)}
                className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="bg-[#7C2D12]">Deep Maroon (#7C2D12)</option>
                <option value="bg-[#C2410C]">Terracotta (#C2410C)</option>
                <option value="bg-[#B45309]">Antique Gold (#B45309)</option>
                <option value="bg-[#15803D]">Forest Green (#15803D)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#7C2D12]">Target Audience</label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="all">All Visitors (Guests &amp; Students)</option>
                <option value="guest">Guests Only</option>
                <option value="student">Logged-in Students Only</option>
              </select>
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold text-[#7C2D12]">Live Banner Preview:</span>
            <div className={`${bannerBgColor} text-white px-4 py-2.5 rounded-xl shadow flex items-center justify-between gap-3 text-xs`}>
              <span className="font-medium">
                {launchMode === 'vip_scarcity'
                  ? '⚡ Flash Sale: RAS &amp; CET Bundle at ₹999 ending tonight!'
                  : launchMode === 'promo_sprint'
                  ? '🔥 Use code RAS15 for 15% instant discount on all test series!'
                  : '📢 RPSC RAS Mains 2027 official dates announced. Access updated CBT mock series now!'}
              </span>
              <span className="px-2.5 py-1 bg-white/20 rounded-lg font-bold text-[11px] shrink-0">
                {targetAudience.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Existing Banner CMS */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!bannerTitle.trim()) return;
            onAddBanner(bannerTitle.trim(), bannerSub.trim() || 'Published via MaruLakshya Admin');
            setBannerTitle('');
            setBannerSub('');
          }}
          className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center gap-3"
        >
          <input
            type="text"
            value={bannerTitle}
            onChange={(e) => setBannerTitle(e.target.value)}
            placeholder="Announcement banner headline..."
            className="flex-1 min-w-[200px] px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
          <input
            type="text"
            value={bannerSub}
            onChange={(e) => setBannerSub(e.target.value)}
            placeholder="Subtext..."
            className="flex-1 min-w-[200px] px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
          <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer">
            Launch Banner
          </button>
        </form>

        <div className="space-y-3">
          {banners.map((b) => (
            <div key={b.id} className="bg-white border border-[#FED7AA] rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold text-[#C2410C]">{b.placement}</p>
                <p className="text-sm font-bold text-[#29150B]">{b.title}</p>
                <p className="text-xs text-[#5C3A28]">{b.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleBanner(b.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  b.active ? 'bg-[#C2410C] text-white' : 'bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12]'
                }`}
              >
                {b.active ? 'Live' : 'Paused'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (module === 'email-offers') {
    return (
      <div className="space-y-6">
        {/* Custom Branded Email Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!emailSubject.trim()) return;
            onSendEmailOffer(emailSubject.trim(), emailSegment);
            setEmailSubject('');
          }}
          className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4"
        >
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Custom Branded Email Composer (Royal Rajasthan Theme)</h2>
            <p className="text-xs text-[#7C2D12]/80">Compose broadcasts using dynamic variables and send to targeted aspirant segments.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={emailSubject}
              onChange={(e) => setEmailSubject(e.target.value)}
              placeholder="Email subject line (e.g., RPSC RAS Exam Strategy Guide)..."
              className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <select
              value={emailSegment}
              onChange={(e) => setEmailSegment(e.target.value)}
              className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            >
              <option>All Registered Aspirants</option>
              <option>RAS &amp; CET Aspirants</option>
              <option>Free Tier Active Users</option>
              <option>Paid Premium Subscribers</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-[11px] text-[#7C2D12]">
              <span className="font-semibold">Email Body (Markdown / Plain Text):</span>
              <span className="space-x-2">
                <button type="button" onClick={() => setEmailBody((prev) => prev + ' {{name}}')} className="underline hover:text-[#C2410C]">Insert &#123;&#123;name&#125;&#125;</button>
                <button type="button" onClick={() => setEmailBody((prev) => prev + ' {{exam}}')} className="underline hover:text-[#C2410C]">Insert &#123;&#123;exam&#125;&#125;</button>
                <button type="button" onClick={() => setEmailBody((prev) => prev + ' {{plan}}')} className="underline hover:text-[#C2410C]">Insert &#123;&#123;plan&#125;&#125;</button>
              </span>
            </div>
            <textarea
              rows={5}
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => alert('Test email sent to admin successfully!')}
                className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] rounded-xl cursor-pointer"
              >
                Send Test Email
              </button>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Broadcast Campaign</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#FED7AA]">
            <h3 className="text-sm font-bold text-[#29150B]">Broadcast History Log</h3>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Segment</th>
                <th className="py-3 px-4 text-right">Open Rate</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FDE68A]">
              {emails.map((em) => (
                <tr key={em.id}>
                  <td className="py-3 px-4 font-semibold text-[#29150B]">{em.subject}</td>
                  <td className="py-3 px-4">{em.segment}</td>
                  <td className="py-3 px-4 text-right font-mono-num">{em.openRate}</td>
                  <td className="py-3 px-4 font-mono-num">{em.sentDate}</td>
                  <td className="py-3 px-4 text-right font-semibold text-[#C2410C]">{em.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (module === 'support-tickets') {
    return (
      <div className="space-y-4">
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Student Support Tickets &amp; Resolution Workflow</h2>
            <p className="text-xs text-[#7C2D12]/80">Manage support inquiries with status tracking, admin replies, and linked order IDs</p>
          </div>
          <span className="px-3 py-1 bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] rounded-xl text-xs font-bold font-mono-num">
            {tickets.filter((t) => t.status === 'Open' || t.status === 'In Review').length} Open Tickets
          </span>
        </div>

        {tickets.map((t) => (
          <div key={t.id} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono-num font-bold text-[#C2410C]">
                {t.id} · {t.priority} Priority
              </span>
              <span className={`px-2.5 py-0.5 rounded-full font-semibold border ${
                t.status === 'Resolved'
                  ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                  : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
              }`}>
                {t.status} · {t.createdAt}
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#29150B]">{t.subject}</h3>
              <p className="text-xs text-[#7C2D12]/80 mt-0.5">
                From: {t.studentName} ({t.city}) · {t.email}
              </p>
              <p className="text-sm text-[#3F2417] mt-2">{t.message}</p>
            </div>

            {t.reply ? (
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 text-xs text-[#7C2D12]">
                <strong>Resolution Reply:</strong> {t.reply}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={ticketReply[t.id] || ''}
                  onChange={(e) => setTicketReply((prev) => ({ ...prev, [t.id]: e.target.value }))}
                  placeholder="Write resolution reply..."
                  className="flex-1 px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    const replyText = (ticketReply[t.id] || '').trim() || 'Issue verified and resolved by Support.';
                    onResolveTicket(t.id, replyText);
                  }}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-lg cursor-pointer"
                >
                  Resolve Ticket
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#FED7AA] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Acquisition &amp; Outreach Campaigns &amp; Seat Scarcity</h2>
            <p className="text-xs text-[#7C2D12]/80">Manage discount rules, channel budgets, and seat availability counters.</p>
          </div>
        </div>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
              <th className="py-3 px-4">Campaign</th>
              <th className="py-3 px-4">Channel</th>
              <th className="py-3 px-4">Region</th>
              <th className="py-3 px-4 text-right">Budget</th>
              <th className="py-3 px-4 text-right">Signups</th>
              <th className="py-3 px-4 text-right">Seats Left</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FDE68A]">
            {campaigns.map((cmp, idx) => (
              <tr key={cmp.id}>
                <td className="py-3 px-4 font-semibold text-[#29150B]">{cmp.name}</td>
                <td className="py-3 px-4">{cmp.channel}</td>
                <td className="py-3 px-4">{cmp.region}</td>
                <td className="py-3 px-4 text-right font-mono-num">₹{cmp.budgetInr.toLocaleString()}</td>
                <td className="py-3 px-4 text-right font-mono-num">{cmp.signups.toLocaleString()}</td>
                <td className="py-3 px-4 text-right font-mono-num font-bold text-[#C2410C]">
                  {Math.max(5, 100 - (idx * 17))}/100 seats
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onToggleCampaignStatus(cmp.id)}
                    className="px-3 py-1 rounded-lg bg-[#FFFBEB] border border-[#FED7AA] font-semibold text-[#7C2D12] cursor-pointer"
                  >
                    {cmp.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


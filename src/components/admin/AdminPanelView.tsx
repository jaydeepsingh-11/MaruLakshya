import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ClipboardList,
  CreditCard,
  Edit3,
  ExternalLink,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Megaphone,
  Menu,
  Newspaper,
  Plus,
  Search,
  Share2,
  Tag,
  Ticket,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  AdminModuleId,
  BannerItem,
  CampaignItem,
  ContentRegisterItem,
  CouponItem,
  CurrentAffairsArticle,
  EmailOfferItem,
  ExamAttemptMode,
  ExamBoardCategory,
  ExamCode,
  ExamItem,
  ExamStatusBadge,
  MockTestItem,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SupportTicket,
  UserProfile,
} from '../../types';
import { JharokhaLogoMark } from '../ui/JharokhaMotif';
import {
  AdminExtrasBundle,
  AdminMockTestsModule,
  AdminQualityAuditModule,
  AdminQuestionBankModule,
} from './AdminSecondaryModules';

interface AdminPanelViewProps {
  exams: ExamItem[];
  students: UserProfile[];
  currentAffairs: CurrentAffairsArticle[];
  questions: QuestionItem[];
  mockTests: MockTestItem[];
  audits: QualityAuditItem[];
  referrals: ReferralRecord[];
  contentRegister: ContentRegisterItem[];
  pricingPlans: PricingPlan[];
  coupons: CouponItem[];
  banners: BannerItem[];
  emails: EmailOfferItem[];
  tickets: SupportTicket[];
  campaigns: CampaignItem[];
  onSwitchView: (view: 'guest' | 'student') => void;
  onUpdateExam: (updated: ExamItem) => void;
  onAddExam: (exam: ExamItem) => void;
  onAddCurrentAffairs: (article: CurrentAffairsArticle) => void;
  onToggleArticleStatus: (id: string) => void;
  onDeleteArticle: (id: string) => void;
  onToggleAuditCheck: (auditId: string, checkIndex: number) => void;
  onAddQuestion: (q: QuestionItem) => void;
  onToggleTestPublish: (id: string) => void;
  onAddTest: (t: MockTestItem) => void;
  onToggleReferralPayout: (id: string) => void;
  onToggleRegisterStatus: (id: string) => void;
  onAddSyllabusTopic: (examId: string, topic: string) => void;
  onUpdateExamSyllabusPdf: (examId: string, url: string) => void;
  onUpdatePlanPrice: (id: PricingPlan['id'], price: number) => void;
  onToggleCoupon: (id: string) => void;
  onToggleBanner: (id: string) => void;
  onAddBanner: (title: string, subtitle: string) => void;
  onSendEmailOffer: (subject: string, segment: string) => void;
  onResolveTicket: (id: string, reply: string) => void;
  onToggleCampaignStatus: (id: string) => void;
  onUpdateStudentPlan: (studentId: string, plan: UserProfile['plan']) => void;
}

const ADMIN_MODULES: {
  id: AdminModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: '1. Overview', icon: LayoutDashboard },
  { id: 'exam-management', label: '2. Exam Management', icon: GraduationCap },
  { id: 'referrals', label: '3. Referrals', icon: Share2 },
  { id: 'registrations', label: '4. Registrations', icon: Users },
  { id: 'content-management', label: '5. Content Management', icon: Newspaper },
  { id: 'content-register', label: '6. Content Register', icon: FolderOpen },
  { id: 'quality-audit', label: '7. 15-Point Quality Audit', icon: CheckSquare },
  { id: 'question-bank', label: '8. Question Bank', icon: HelpCircle },
  { id: 'mock-tests', label: '9. Mock Tests', icon: FileCheck2 },
  { id: 'syllabus', label: '10. Syllabus', icon: BookOpen },
  { id: 'covers-assets', label: '11. Covers & Assets', icon: ImageIcon },
  { id: 'plans-pricing', label: '12. Plans & Pricing', icon: CreditCard },
  { id: 'launch-banners', label: '13. Launch & Banners', icon: Megaphone },
  { id: 'email-offers', label: '14. Email & Offers', icon: Mail },
  { id: 'support-tickets', label: '15. Support Tickets', icon: Ticket },
  { id: 'campaigns', label: '16. Campaigns', icon: BarChart3 },
];

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  exams,
  students,
  currentAffairs,
  questions,
  mockTests,
  audits,
  referrals,
  contentRegister,
  pricingPlans,
  coupons,
  banners,
  emails,
  tickets,
  campaigns,
  onSwitchView,
  onUpdateExam,
  onAddExam,
  onAddCurrentAffairs,
  onToggleArticleStatus,
  onDeleteArticle,
  onToggleAuditCheck,
  onAddQuestion,
  onToggleTestPublish,
  onAddTest,
  onToggleReferralPayout,
  onToggleRegisterStatus,
  onAddSyllabusTopic,
  onUpdateExamSyllabusPdf,
  onUpdatePlanPrice,
  onToggleCoupon,
  onToggleBanner,
  onAddBanner,
  onSendEmailOffer,
  onResolveTicket,
  onToggleCampaignStatus,
  onUpdateStudentPlan,
}) => {
  const [activeModule, setActiveModule] = useState<AdminModuleId>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Module 2: Exam Management state (filters, Add New Exam modal, Edit Exam CMS)
  const [boardFilter, setBoardFilter] = useState<'ALL' | 'RPSC' | 'RSSB / RSMSSB'>('ALL');
  const [examSearch, setExamSearch] = useState('');
  const [showAddExamModal, setShowAddExamModal] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [editingExam, setEditingExam] = useState<ExamItem | null>(null);

  const [newExamForm, setNewExamForm] = useState<{
    title: string;
    titleHi: string;
    code: string;
    boardCategory: ExamBoardCategory;
    mode: ExamAttemptMode;
    status: ExamStatusBadge;
    statusDetail: string;
    datesSummary: string;
    patternSummary: string;
    totalMarks: string;
    negativeMarking: string;
    syllabusSummary: string;
    officialWebsiteUrl: string;
    lastVerifiedDate: string;
    formReleaseDate: string;
    applicationDeadline: string;
    vacancyCount: string;
    syllabusPdfUrl: string;
  }>({
    title: '',
    titleHi: '',
    code: '',
    boardCategory: 'RSSB / RSMSSB',
    mode: 'OMR',
    status: 'TBA',
    statusDetail: 'TBA',
    datesSummary: 'TBA — Verify via Official Notification',
    patternSummary: 'TBA — As per Official Notification',
    totalMarks: 'TBA',
    negativeMarking: 'TBA',
    syllabusSummary: 'Syllabus units to be updated upon official notification.',
    officialWebsiteUrl: 'https://rssb.rajasthan.gov.in',
    lastVerifiedDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    formReleaseDate: 'TBA',
    applicationDeadline: 'TBA',
    vacancyCount: 'TBA',
    syllabusPdfUrl: '',
  });

  // Module 4: Student filter
  const [studentSearch, setStudentSearch] = useState('');

  // Module 5: Content Management form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsTitleHi, setNewsTitleHi] = useState('');
  const [newsCategory, setNewsCategory] = useState('State Policy');
  const [newsDate, setNewsDate] = useState('');
  const [newsSummary, setNewsSummary] = useState('');

  const activeModuleMeta = ADMIN_MODULES.find((m) => m.id === activeModule) || ADMIN_MODULES[0];
  const upcomingExamCount = exams.filter((e) => e.status === 'Upcoming').length;
  const activeCouponCount = coupons.filter((c) => c.active).length;

  const filteredExams = useMemo(() => {
    const q = examSearch.trim().toLowerCase();
    return exams.filter((ex) => {
      if (boardFilter !== 'ALL' && ex.boardCategory !== boardFilter) return false;
      if (
        q &&
        !ex.title.toLowerCase().includes(q) &&
        !ex.code.toLowerCase().includes(q) &&
        !ex.datesSummary.toLowerCase().includes(q) &&
        !ex.syllabusSummary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [exams, boardFilter, examSearch]);

  // Real calculated revenue strictly from active non-sample student plans
  const recordedRevenue = students
    .filter((s) => !s.isSample)
    .reduce((acc, s) => {
      const plan = pricingPlans.find((p) => p.id === s.plan);
      return acc + (plan ? plan.priceInr : 0);
    }, 0);

  const countTestsForExam = (code: ExamCode) =>
    mockTests.filter((t) => t.examCode === code && t.status === 'Published').length;

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.city.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.targetExam.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const triggerNotice = (msg: string) => {
    setSaveNotice(msg);
    setTimeout(() => setSaveNotice(''), 3500);
  };

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamForm.title.trim()) return;
    const derivedCode =
      newExamForm.code.trim() ||
      newExamForm.title.trim().split(/\s+/).slice(0, 2).join('-');
    const created: ExamItem = {
      id: `exam-${Date.now()}`,
      code: derivedCode,
      title: newExamForm.title.trim(),
      titleHi: newExamForm.titleHi.trim() || newExamForm.title.trim(),
      boardCategory: newExamForm.boardCategory,
      conductingBody: newExamForm.boardCategory === 'RPSC' ? 'RPSC, Ajmer' : newExamForm.boardCategory === 'RSSB / RSMSSB' ? 'RSSB / RSMSSB, Jaipur' : 'Rajasthan Recruitment Board',
      officialWebsiteUrl: newExamForm.officialWebsiteUrl.trim() || 'https://rssb.rajasthan.gov.in',
      category: newExamForm.boardCategory,
      mode: newExamForm.mode,
      datesSummary: newExamForm.datesSummary.trim() || 'TBA',
      formReleaseDate: newExamForm.formReleaseDate.trim() || 'TBA',
      applicationDeadline: newExamForm.applicationDeadline.trim() || 'TBA',
      vacancyCount: newExamForm.vacancyCount.trim() || 'TBA',
      patternSummary: newExamForm.patternSummary.trim() || 'TBA',
      totalMarks: newExamForm.totalMarks.trim() || 'TBA',
      negativeMarking: newExamForm.negativeMarking.trim() || 'TBA',
      syllabusSummary: newExamForm.syllabusSummary.trim() || 'Refer to official notification.',
      syllabusPdfUrl: newExamForm.syllabusPdfUrl.trim(),
      status: newExamForm.status,
      statusDetail: newExamForm.statusDetail.trim() || newExamForm.status,
      lastVerifiedDate: newExamForm.lastVerifiedDate.trim() || 'Verified',
      durationMinutes: 150,
      pyqYears: 'Admin Editable Archive',
      syllabus: [
        {
          unitTitle: 'Syllabus Overview',
          unitTitleHi: 'पाठ्यक्रम सारांश',
          topics: [newExamForm.syllabusSummary.trim() || 'Official Notification Topics'],
          weightage: newExamForm.totalMarks.trim() || 'TBA',
        },
      ],
    };
    onAddExam(created);
    setShowAddExamModal(false);
    setNewExamForm((prev) => ({
      ...prev,
      title: '',
      titleHi: '',
      code: '',
      syllabusPdfUrl: '',
    }));
    triggerNotice(`Added "${created.title}" across Student Portal and Guest Home.`);
  };

  const handleSaveExamEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExam) return;
    onUpdateExam(editingExam);
    triggerNotice(`Saved "${editingExam.title}" — live on Guest Home & Student Portal.`);
    setEditingExam(null);
  };

  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim()) return;
    onAddCurrentAffairs({
      id: `ca-${Date.now()}`,
      title: newsTitle.trim(),
      titleHi: newsTitleHi.trim() || newsTitle.trim(),
      category: newsCategory,
      date:
        newsDate.trim() ||
        new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      readTime: '3 min read',
      imageUrl: '/src/assets/images/ca_jaipur_metro_1797591835090.jpg',
      summary: newsSummary.trim(),
      summaryHi: newsSummary.trim(),
      fullContent: [newsSummary.trim()],
      fullContentHi: [newsSummary.trim()],
      examRelevance: 'RAS, CET, REET, Patwari',
      keyFacts: ['Published via MaruLakshya Admin Panel'],
      status: 'Published',
      isSample: false,
    });
    setNewsTitle('');
    setNewsTitleHi('');
    setNewsDate('');
    setNewsSummary('');
  };

  const SidebarList = (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="h-16 px-4 border-b border-[#9A3412]/50 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <JharokhaLogoMark className="w-8 h-8 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate font-display">MaruLakshya</p>
              <p className="text-[11px] text-[#FDE68A] truncate">Admin Console</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 text-[#FED7AA] hover:text-white"
            aria-label="Close admin sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="p-2.5 space-y-0.5 overflow-y-auto max-h-[calc(100vh-140px)]">
          {ADMIN_MODULES.map((mod) => {
            const active = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  setActiveModule(mod.id);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                  active
                    ? 'bg-[#C2410C] text-white font-semibold'
                    : 'text-[#FED7AA] hover:bg-[#5B1F0B] hover:text-white'
                }`}
              >
                <mod.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{mod.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-[#9A3412]/50 space-y-1">
        <button
          type="button"
          onClick={() => onSwitchView('student')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#FDE68A] hover:bg-[#5B1F0B] cursor-pointer"
        >
          <GraduationCap className="w-4 h-4" />
          <span>Student Portal</span>
        </button>
        <button
          type="button"
          onClick={() => onSwitchView('guest')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#FED7AA] hover:bg-[#5B1F0B] cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Guest Home</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#29150B] flex">
      <aside className="hidden lg:block w-64 bg-[#451A03] text-white shrink-0 border-r border-[#7C2D12]">
        {SidebarList}
      </aside>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-68 bg-[#451A03] text-white h-full shadow-2xl">{SidebarList}</div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileSidebarOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#FED7AA] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#FED7AA] text-[#7C2D12] bg-[#FFFBEB]"
              aria-label="Open 16-module sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#C2410C]">
                MaruLakshya Admin · 16 Modules
              </p>
              <h1 className="text-base sm:text-lg font-bold text-[#29150B] truncate">
                {activeModuleMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSwitchView('student')}
              className="px-3 py-1.5 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] rounded-lg hover:bg-[#FEF3C7] whitespace-nowrap cursor-pointer"
            >
              Student View
            </button>
            <button
              type="button"
              onClick={() => onSwitchView('guest')}
              className="px-3 py-1.5 text-xs font-semibold bg-[#7C2D12] text-white rounded-lg hover:bg-[#5B1F0B] whitespace-nowrap cursor-pointer"
            >
              Guest Home
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* 1. OVERVIEW */}
          {activeModule === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>Total Users</span>
                    <Users className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <p className="text-2xl font-bold font-mono-num text-[#29150B]">
                    {students.length}
                  </p>
                  <p className="text-xs text-[#7C2D12]/75">Live registered + demo state</p>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>Verified Exams</span>
                    <GraduationCap className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <p className="text-2xl font-bold font-mono-num text-[#29150B]">{exams.length}</p>
                  <p className="text-xs text-[#7C2D12]/75">{upcomingExamCount} Upcoming · RPSC &amp; RSSB</p>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>Active Coupons</span>
                    <Tag className="w-4 h-4 text-[#D97706]" />
                  </div>
                  <p className="text-2xl font-bold font-mono-num text-[#29150B]">{activeCouponCount}</p>
                  <p className="text-xs text-[#7C2D12]/75">{coupons.length} configured total</p>
                </div>

                <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-1">
                  <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
                    <span>Recorded Revenue</span>
                    <Award className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <p className="text-2xl font-bold font-mono-num text-[#29150B]">
                    ₹{recordedRevenue.toLocaleString()}
                  </p>
                  <p className="text-xs text-[#7C2D12]/75">Calculated from real accounts</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-[#29150B]">
                        Mission Control · Published CBT Coverage
                      </h2>
                      <p className="text-xs text-[#7C2D12]/80">
                        Published test sets across key RPSC &amp; RSSB tracks
                      </p>
                    </div>
                    <Activity className="w-5 h-5 text-[#C2410C]" />
                  </div>

                  <div className="flex items-center justify-center py-2">
                    <svg viewBox="0 0 280 240" className="w-full max-w-[300px]" aria-label="Published test coverage radar">
                      {[90, 65, 40].map((r, i) => (
                        <polygon
                          key={i}
                          points={`140,${120 - r} ${140 + r * 0.866},${120 - r * 0.5} ${140 + r * 0.866},${120 + r * 0.5} 140,${120 + r} ${140 - r * 0.866},${120 + r * 0.5} ${140 - r * 0.866},${120 - r * 0.5}`}
                          fill="none"
                          stroke="#FED7AA"
                          strokeWidth="1"
                        />
                      ))}
                      <polygon
                        points="140,65 188,92 188,148 140,175 92,148 92,92"
                        fill="rgba(194, 65, 12, 0.18)"
                        stroke="#C2410C"
                        strokeWidth="2"
                      />
                      <text x="140" y="20" textAnchor="middle" className="text-[11px] font-bold fill-[#7C2D12]">
                        RAS ({countTestsForExam('RAS')} sets)
                      </text>
                      <text x="234" y="76" textAnchor="start" className="text-[11px] font-bold fill-[#7C2D12]">
                        APO ({countTestsForExam('APO')} sets)
                      </text>
                      <text x="228" y="168" textAnchor="start" className="text-[11px] font-bold fill-[#7C2D12]">
                        CET 12th ({countTestsForExam('CET-12')} sets)
                      </text>
                      <text x="140" y="220" textAnchor="middle" className="text-[11px] font-bold fill-[#7C2D12]">
                        Patwari ({countTestsForExam('Patwari')} sets)
                      </text>
                      <text x="52" y="168" textAnchor="end" className="text-[11px] font-bold fill-[#7C2D12]">
                        CET Grad ({countTestsForExam('CET-Grad')} sets)
                      </text>
                      <text x="52" y="76" textAnchor="end" className="text-[11px] font-bold fill-[#7C2D12]">
                        1st Grade ({countTestsForExam('1st-Grade')} sets)
                      </text>
                    </svg>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-[#29150B]">
                        CMS &amp; Verification Shortcuts
                      </h2>
                      <p className="text-xs text-[#7C2D12]/80">
                        Enter verified official schedules, news briefs, and tests
                      </p>
                    </div>
                    <ClipboardList className="w-5 h-5 text-[#D97706]" />
                  </div>

                  <div className="divide-y divide-[#FDE68A] text-sm">
                    {[
                      {
                        label: 'Update Official Exam Dates & Vacancies',
                        value: `${exams.length} Categories`,
                        target: 'exam-management' as AdminModuleId,
                      },
                      {
                        label: 'Attach Official Syllabus PDFs & Topics',
                        value: `${exams.filter((e) => Boolean(e.syllabusPdfUrl)).length} Linked`,
                        target: 'syllabus' as AdminModuleId,
                      },
                      {
                        label: '15-Point Quality Audits Pending',
                        value: `${audits.filter((a) => a.checks.some((c) => !c)).length} Pending`,
                        target: 'quality-audit' as AdminModuleId,
                      },
                      {
                        label: 'Open Student Support Tickets',
                        value: `${tickets.filter((t) => t.status !== 'Resolved').length} Open`,
                        target: 'support-tickets' as AdminModuleId,
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="py-3 flex items-center justify-between gap-3">
                        <span className="text-[#3F2417]">{item.label}</span>
                        <button
                          type="button"
                          onClick={() => setActiveModule(item.target)}
                          className="text-xs font-bold text-[#C2410C] hover:underline font-mono-num whitespace-nowrap cursor-pointer"
                        >
                          {item.value} &rarr;
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. EXAM MANAGEMENT (Full RPSC & RSSB Official Schedule, Pattern, Syllabus & URL CMS) */}
          {activeModule === 'exam-management' && (
            <div className="space-y-5">
              {saveNotice && (
                <div className="bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] rounded-xl px-4 py-3 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{saveNotice}</span>
                </div>
              )}

              {/* Header Filter Tabs + Search + Add New Exam Button */}
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(['ALL', 'RPSC', 'RSSB / RSMSSB'] as const).map((tab) => {
                    const count =
                      tab === 'ALL' ? exams.length : exams.filter((e) => e.boardCategory === tab).length;
                    const active = boardFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setBoardFilter(tab)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C2410C] border-[#C2410C] text-white'
                            : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12] hover:bg-[#FEF3C7]'
                        }`}
                      >
                        {tab === 'ALL' ? 'All Exams' : tab} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#7C2D12]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={examSearch}
                      onChange={(e) => setExamSearch(e.target.value)}
                      placeholder="Search exam, code, dates..."
                      className="pl-8 pr-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl w-52 sm:w-64"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddExamModal(true)}
                    className="px-4 py-2 text-xs font-semibold bg-[#7C2D12] hover:bg-[#5B1F0B] text-white rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Exam</span>
                  </button>
                </div>
              </div>

              {/* Add New Exam Modal */}
              {showAddExamModal && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
                  role="dialog"
                  aria-modal="true"
                  onClick={() => setShowAddExamModal(false)}
                >
                  <form
                    onSubmit={handleCreateExam}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white border border-[#FED7AA] rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
                  >
                    <div className="px-6 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-[#C2410C]">Add New Rajasthan Exam</p>
                        <h3 className="text-base font-bold text-[#29150B]">
                          e.g. Police Constable, REET, VDO, High Court LDC
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAddExamModal(false)}
                        className="p-1.5 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="overflow-y-auto p-6 space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block font-semibold text-[#7C2D12] mb-1">Exam Title *</label>
                          <input
                            type="text"
                            required
                            value={newExamForm.title}
                            onChange={(e) => setNewExamForm({ ...newExamForm, title: e.target.value })}
                            placeholder="e.g., Rajasthan Police Constable"
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Short Code</label>
                          <input
                            type="text"
                            value={newExamForm.code}
                            onChange={(e) => setNewExamForm({ ...newExamForm, code: e.target.value })}
                            placeholder="e.g., REET / Police"
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Board Category</label>
                          <select
                            value={newExamForm.boardCategory}
                            onChange={(e) =>
                              setNewExamForm({ ...newExamForm, boardCategory: e.target.value as ExamBoardCategory })
                            }
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          >
                            <option value="RPSC">RPSC</option>
                            <option value="RSSB / RSMSSB">RSSB / RSMSSB</option>
                            <option value="Other">Other Rajasthan Board</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Exam Mode (OMR / CBT)</label>
                          <select
                            value={newExamForm.mode}
                            onChange={(e) =>
                              setNewExamForm({ ...newExamForm, mode: e.target.value as ExamAttemptMode })
                            }
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg font-semibold"
                          >
                            <option value="OMR">OMR (5 Options + 10m)</option>
                            <option value="CBT">CBT (Online)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Status Badge</label>
                          <select
                            value={newExamForm.status}
                            onChange={(e) =>
                              setNewExamForm({ ...newExamForm, status: e.target.value as ExamStatusBadge })
                            }
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          >
                            <option value="TBA">TBA</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Badge Label Detail</label>
                          <input
                            type="text"
                            value={newExamForm.statusDetail}
                            onChange={(e) => setNewExamForm({ ...newExamForm, statusDetail: e.target.value })}
                            placeholder="e.g., Upcoming (Mains) or TBA"
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Exam Dates</label>
                          <input
                            type="text"
                            value={newExamForm.datesSummary}
                            onChange={(e) => setNewExamForm({ ...newExamForm, datesSummary: e.target.value })}
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Official Website URL</label>
                          <input
                            type="url"
                            value={newExamForm.officialWebsiteUrl}
                            onChange={(e) => setNewExamForm({ ...newExamForm, officialWebsiteUrl: e.target.value })}
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Marks</label>
                          <input
                            type="text"
                            value={newExamForm.totalMarks}
                            onChange={(e) => setNewExamForm({ ...newExamForm, totalMarks: e.target.value })}
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Negative Marking</label>
                          <input
                            type="text"
                            value={newExamForm.negativeMarking}
                            onChange={(e) => setNewExamForm({ ...newExamForm, negativeMarking: e.target.value })}
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-[#7C2D12] mb-1">Exam Pattern</label>
                        <input
                          type="text"
                          value={newExamForm.patternSummary}
                          onChange={(e) => setNewExamForm({ ...newExamForm, patternSummary: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-[#7C2D12] mb-1">Syllabus Text</label>
                        <textarea
                          rows={2}
                          value={newExamForm.syllabusSummary}
                          onChange={(e) => setNewExamForm({ ...newExamForm, syllabusSummary: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Vacancies</label>
                          <input
                            type="text"
                            value={newExamForm.vacancyCount}
                            onChange={(e) => setNewExamForm({ ...newExamForm, vacancyCount: e.target.value })}
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Last Verified Date</label>
                          <input
                            type="text"
                            value={newExamForm.lastVerifiedDate}
                            onChange={(e) => setNewExamForm({ ...newExamForm, lastVerifiedDate: e.target.value })}
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#7C2D12] mb-1">Syllabus PDF URL</label>
                          <input
                            type="url"
                            value={newExamForm.syllabusPdfUrl}
                            onChange={(e) => setNewExamForm({ ...newExamForm, syllabusPdfUrl: e.target.value })}
                            placeholder="https://..."
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#FFFBEB] border-t border-[#FED7AA] flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddExamModal(false)}
                        className="px-4 py-2 text-xs font-semibold border border-[#FED7AA] rounded-lg bg-white text-[#7C2D12] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-lg cursor-pointer"
                      >
                        Save New Exam
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Full Inline Exam CMS Editor */}
              {editingExam && (
                <form onSubmit={handleSaveExamEdit} className="bg-white border-2 border-[#C2410C] rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#FDE68A] pb-3">
                    <div>
                      <p className="text-xs font-semibold text-[#C2410C]">
                        Official Exam CMS Editor · Live Sync to Guest &amp; Student Views
                      </p>
                      <h3 className="text-base font-bold text-[#29150B]">
                        {editingExam.title} ({editingExam.code})
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingExam(null)}
                      className="p-1.5 rounded-lg border border-[#FED7AA] text-[#7C2D12] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Exam Title</label>
                      <input
                        type="text"
                        value={editingExam.title}
                        onChange={(e) => setEditingExam({ ...editingExam, title: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Board Category</label>
                      <select
                        value={editingExam.boardCategory}
                        onChange={(e) =>
                          setEditingExam({
                            ...editingExam,
                            boardCategory: e.target.value as ExamBoardCategory,
                          })
                        }
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      >
                        <option value="RPSC">RPSC</option>
                        <option value="RSSB / RSMSSB">RSSB / RSMSSB</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Status Badge</label>
                      <select
                        value={editingExam.status}
                        onChange={(e) =>
                          setEditingExam({ ...editingExam, status: e.target.value as ExamStatusBadge })
                        }
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      >
                        <option value="Upcoming">Upcoming</option>
                        <option value="Completed">Completed</option>
                        <option value="TBA">TBA</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Exam Mode (OMR / CBT)</label>
                      <select
                        value={editingExam.mode}
                        onChange={(e) =>
                          setEditingExam({ ...editingExam, mode: e.target.value as ExamAttemptMode })
                        }
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg font-semibold"
                      >
                        <option value="OMR">OMR (5-Option Bubble Sheet + 10m)</option>
                        <option value="CBT">CBT (Online Computer-Based)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Status Badge Label</label>
                      <input
                        type="text"
                        value={editingExam.statusDetail}
                        onChange={(e) => setEditingExam({ ...editingExam, statusDetail: e.target.value })}
                        placeholder="e.g., Upcoming (Mains)"
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Official Exam Dates</label>
                      <input
                        type="text"
                        value={editingExam.datesSummary}
                        onChange={(e) => setEditingExam({ ...editingExam, datesSummary: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Marks</label>
                      <input
                        type="text"
                        value={editingExam.totalMarks}
                        onChange={(e) => setEditingExam({ ...editingExam, totalMarks: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Negative Marking</label>
                      <input
                        type="text"
                        value={editingExam.negativeMarking}
                        onChange={(e) => setEditingExam({ ...editingExam, negativeMarking: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Last Verified Date</label>
                      <input
                        type="text"
                        value={editingExam.lastVerifiedDate}
                        onChange={(e) => setEditingExam({ ...editingExam, lastVerifiedDate: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Form Release Date</label>
                      <input
                        type="text"
                        value={editingExam.formReleaseDate}
                        onChange={(e) => setEditingExam({ ...editingExam, formReleaseDate: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Application Deadline</label>
                      <input
                        type="text"
                        value={editingExam.applicationDeadline}
                        onChange={(e) => setEditingExam({ ...editingExam, applicationDeadline: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Vacancies</label>
                      <input
                        type="text"
                        value={editingExam.vacancyCount}
                        onChange={(e) => setEditingExam({ ...editingExam, vacancyCount: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Official Portal URL</label>
                      <input
                        type="url"
                        value={editingExam.officialWebsiteUrl}
                        onChange={(e) => setEditingExam({ ...editingExam, officialWebsiteUrl: e.target.value })}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#7C2D12] mb-1">Official Syllabus PDF URL</label>
                      <input
                        type="url"
                        value={editingExam.syllabusPdfUrl}
                        onChange={(e) => setEditingExam({ ...editingExam, syllabusPdfUrl: e.target.value })}
                        placeholder="https://rpsc.rajasthan.gov.in/.../syllabus.pdf"
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="block font-semibold text-[#7C2D12] mb-1">Exam Pattern Summary</label>
                    <input
                      type="text"
                      value={editingExam.patternSummary}
                      onChange={(e) => setEditingExam({ ...editingExam, patternSummary: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                    />
                  </div>

                  <div className="text-xs">
                    <label className="block font-semibold text-[#7C2D12] mb-1">Syllabus Text</label>
                    <textarea
                      rows={3}
                      value={editingExam.syllabusSummary}
                      onChange={(e) => setEditingExam({ ...editingExam, syllabusSummary: e.target.value })}
                      className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingExam(null)}
                      className="px-4 py-2 text-xs font-semibold border border-[#FED7AA] rounded-lg text-[#7C2D12] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-lg cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </form>
              )}

              {/* Exam Catalog Table */}
              <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                      <th className="py-3 px-4">Exam</th>
                      <th className="py-3 px-4">Board</th>
                      <th className="py-3 px-4">Exam Mode</th>
                      <th className="py-3 px-4">Dates</th>
                      <th className="py-3 px-4">Marks &amp; Negative</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FDE68A]">
                    {filteredExams.map((ex) => {
                      const badgeCls =
                        ex.status === 'Upcoming'
                          ? 'bg-[#FFFBEB] text-[#C2410C] border-[#FDBA74]'
                          : ex.status === 'Completed'
                            ? 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                            : 'bg-[#FAF5EE] text-[#7C2D12] border-[#FED7AA]';

                      return (
                        <tr key={ex.id} className="align-top">
                          <td className="py-3 px-4">
                            <p className="font-bold text-[#29150B]">{ex.title}</p>
                            <p className="text-[11px] text-[#7C2D12]/75">
                              {ex.code} · Verified {ex.lastVerifiedDate}
                            </p>
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#7C2D12] whitespace-nowrap">
                            {ex.boardCategory}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <select
                              aria-label={`Exam Mode for ${ex.title}`}
                              value={ex.mode}
                              onChange={(e) => {
                                const updatedMode = e.target.value as ExamAttemptMode;
                                onUpdateExam({ ...ex, mode: updatedMode });
                                triggerNotice(`${ex.code} switched to ${updatedMode} Mode.`);
                              }}
                              className="px-2 py-1 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] cursor-pointer"
                            >
                              <option value="OMR">OMR</option>
                              <option value="CBT">CBT</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-[#3F2417] max-w-[230px]">{ex.datesSummary}</td>
                          <td className="py-3 px-4 text-[#3F2417] max-w-[200px]">
                            <p className="font-medium">{ex.totalMarks}</p>
                            <p className="text-[11px] text-[#7C2D12]/75">Neg: {ex.negativeMarking}</p>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2 py-0.5 text-[11px] font-semibold rounded-md border ${badgeCls}`}
                            >
                              {ex.statusDetail || ex.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <a
                                href={ex.officialWebsiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FFFBEB] font-semibold inline-flex items-center gap-1"
                              >
                                <span>Portal</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                              <button
                                type="button"
                                onClick={() => setEditingExam(ex)}
                                className="px-3 py-1 rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] hover:bg-[#FEF3C7] font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. REGISTRATIONS */}
          {activeModule === 'registrations' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-bold text-[#29150B]">
                  Registered Aspirants Directory ({filteredStudents.length})
                </span>
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Filter by name, city, or exam..."
                  className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl w-64"
                />
              </div>

              <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                      <th className="py-3 px-4">Student</th>
                      <th className="py-3 px-4">City</th>
                      <th className="py-3 px-4">Target Exam</th>
                      <th className="py-3 px-4 text-right">Tests</th>
                      <th className="py-3 px-4 text-right">Avg Score</th>
                      <th className="py-3 px-4 text-right">Plan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FDE68A]">
                    {filteredStudents.map((s) => (
                      <tr key={s.id}>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-[#29150B]">{s.name}</p>
                          <p className="text-[11px] text-[#7C2D12]/70">{s.email}</p>
                        </td>
                        <td className="py-3 px-4">{s.city}</td>
                        <td className="py-3 px-4 font-semibold text-[#C2410C]">{s.targetExam}</td>
                        <td className="py-3 px-4 text-right font-mono-num">{s.testsAttempted}</td>
                        <td className="py-3 px-4 text-right font-mono-num">{s.averageScore}%</td>
                        <td className="py-3 px-4 text-right">
                          <select
                            value={s.plan}
                            onChange={(e) => onUpdateStudentPlan(s.id, e.target.value as UserProfile['plan'])}
                            className="px-2 py-1 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-lg capitalize"
                          >
                            <option value="free">Free</option>
                            <option value="single">Single</option>
                            <option value="bundle">Bundle</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. CONTENT MANAGEMENT */}
          {activeModule === 'content-management' && (
            <div className="space-y-5">
              <form onSubmit={handleCreateNews} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#29150B]">
                  Publish Verified Rajasthan Current Affairs Article
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newsTitle}
                    onChange={(e) => setNewsTitle(e.target.value)}
                    placeholder="Headline (English)"
                    className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
                  />
                  <input
                    type="text"
                    value={newsTitleHi}
                    onChange={(e) => setNewsTitleHi(e.target.value)}
                    placeholder="शीर्षक (हिंदी - वैकल्पिक)"
                    className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    type="text"
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value)}
                    placeholder="Category"
                    className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
                  />
                  <input
                    type="text"
                    value={newsDate}
                    onChange={(e) => setNewsDate(e.target.value)}
                    placeholder="Date (e.g., 18 Dec 2026)"
                    className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
                  />
                  <input
                    type="text"
                    value={newsSummary}
                    onChange={(e) => setNewsSummary(e.target.value)}
                    placeholder="Verified article content & exam relevance..."
                    className="sm:col-span-2 px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
                  />
                </div>
                <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer">
                  Publish to Guest &amp; Student Feed
                </button>
              </form>

              <div className="space-y-3">
                {currentAffairs.map((a) => (
                  <div key={a.id} className="bg-white border border-[#FED7AA] rounded-xl p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#C2410C]">
                        {a.category} · {a.isSample ? '[Sample UI]' : a.date}
                      </p>
                      <p className="text-sm font-bold text-[#29150B] truncate">{a.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleArticleStatus(a.id)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] cursor-pointer"
                      >
                        {a.status}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteArticle(a.id)}
                        className="p-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] cursor-pointer"
                        aria-label="Delete article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. 15-POINT QUALITY AUDIT */}
          {activeModule === 'quality-audit' && (
            <AdminQualityAuditModule audits={audits} onToggleCheck={onToggleAuditCheck} />
          )}

          {/* 8. QUESTION BANK */}
          {activeModule === 'question-bank' && (
            <AdminQuestionBankModule exams={exams} questions={questions} onAddQuestion={onAddQuestion} />
          )}

          {/* 9. MOCK TESTS */}
          {activeModule === 'mock-tests' && (
            <AdminMockTestsModule
              exams={exams}
              tests={mockTests}
              onTogglePublish={onToggleTestPublish}
              onAddTest={onAddTest}
            />
          )}

          {(activeModule === 'referrals' ||
            activeModule === 'content-register' ||
            activeModule === 'syllabus' ||
            activeModule === 'covers-assets' ||
            activeModule === 'plans-pricing' ||
            activeModule === 'launch-banners' ||
            activeModule === 'email-offers' ||
            activeModule === 'support-tickets' ||
            activeModule === 'campaigns') && (
            <AdminExtrasBundle
              module={activeModule}
              exams={exams}
              referrals={referrals}
              contentRegister={contentRegister}
              pricingPlans={pricingPlans}
              coupons={coupons}
              banners={banners}
              emails={emails}
              tickets={tickets}
              campaigns={campaigns}
              onToggleReferralPayout={onToggleReferralPayout}
              onToggleRegisterStatus={onToggleRegisterStatus}
              onAddSyllabusTopic={onAddSyllabusTopic}
              onUpdateExamSyllabusPdf={onUpdateExamSyllabusPdf}
              onUpdatePlanPrice={onUpdatePlanPrice}
              onToggleCoupon={onToggleCoupon}
              onToggleBanner={onToggleBanner}
              onAddBanner={onAddBanner}
              onSendEmailOffer={onSendEmailOffer}
              onResolveTicket={onResolveTicket}
              onToggleCampaignStatus={onToggleCampaignStatus}
            />
          )}
        </main>
      </div>
    </div>
  );
};

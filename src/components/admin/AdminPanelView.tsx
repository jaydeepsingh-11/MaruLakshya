import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  CreditCard,
  Edit3,
  ExternalLink,
  Eye,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Megaphone,
  Menu,
  Newspaper,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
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
  CreatorCommission,
  CurrentAffairsArticle,
  EmailOfferItem,
  ExamAttemptMode,
  ExamAvailabilityStatus,
  ExamBoardCategory,
  ExamCode,
  ExamItem,
  ExamStatusBadge,
  ExamWatchlistRecord,
  MockTestItem,
  OrderRecord,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SiteSettings,
  SupportTicket,
  UserProfile,
} from '../../types';
import { BrandLogoMark } from '../ui/JharokhaMotif';
import { generateGroqCurrentAffairs } from '../../lib/groq';
import {
  AdminExtrasBundle,
  AdminMockTestsModule,
  AdminQualityAuditModule,
  AdminQuestionBankModule,
} from './AdminSecondaryModules';
import { AdminWebsiteSettingsModule } from './AdminWebsiteSettingsModule';

interface AdminPanelViewProps {
  exams: ExamItem[];
  students: UserProfile[];
  currentAffairs: CurrentAffairsArticle[];
  questions: QuestionItem[];
  mockTests: MockTestItem[];
  audits: QualityAuditItem[];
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
  siteSettings: SiteSettings;
  watchlists?: ExamWatchlistRecord[];
  onOpenLivePreview: (target: 'guest' | 'student') => void;
  onLogout: () => void;
  onSaveSiteSettings: (next: SiteSettings) => void;
  onResetSiteSettings: () => void;
  onUpdateExam: (updated: ExamItem) => Promise<{ ok: boolean; error?: string; notConfigured?: boolean; missingTable?: boolean } | void> | void;
  onAddExam: (exam: ExamItem) => void;
  onAddCurrentAffairs: (article: CurrentAffairsArticle) => void;
  onUpdateCurrentAffairs: (article: CurrentAffairsArticle) => void;
  onToggleArticleStatus: (id: string) => void;
  onDeleteArticle: (id: string) => void;
  onToggleAuditCheck: (auditId: string, checkIndex: number) => void;
  onAddQuestion: (q: QuestionItem) => void;
  onUpdateQuestion: (q: QuestionItem) => void;
  onDeleteQuestion: (id: string) => void;
  onToggleTestPublish: (id: string) => void;
  onAddTest: (t: MockTestItem) => void;
  onUpdateTest: (t: MockTestItem) => void;
  onDeleteTest: (id: string) => void;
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
  { id: 'website-settings', label: '17. Website Settings', icon: Settings },
];

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  exams,
  students,
  currentAffairs,
  questions,
  mockTests,
  audits,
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
  siteSettings,
  watchlists = [],
  onOpenLivePreview,
  onLogout,
  onSaveSiteSettings,
  onResetSiteSettings,
  onUpdateExam,
  onAddExam,
  onAddCurrentAffairs,
  onUpdateCurrentAffairs,
  onToggleArticleStatus,
  onDeleteArticle,
  onToggleAuditCheck,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
  onToggleTestPublish,
  onAddTest,
  onUpdateTest,
  onDeleteTest,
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
  onUpdateStudentPlan,
}) => {
  const [activeModule, setActiveModule] = useState<AdminModuleId>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Module 2: Exam Management state (filters, Add New Exam modal, Edit Exam CMS, Watchlists)
  const [examTab, setExamTab] = useState<'exams' | 'watchlist'>('exams');
  const [boardFilter, setBoardFilter] = useState<'ALL' | 'RPSC' | 'RSSB / RSMSSB'>('ALL');
  const [availFilter, setAvailFilter] = useState<'ALL' | ExamAvailabilityStatus>('ALL');
  const [examSearch, setExamSearch] = useState('');
  const [showAddExamModal, setShowAddExamModal] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [editingExam, setEditingExam] = useState<ExamItem | null>(null);
  const [examSyncMap, setExamSyncMap] = useState<
    Record<string, { status: 'syncing' | 'synced' | 'warning' | 'error'; message?: string }>
  >({});

  const triggerExamUpdateWithSync = async (updated: ExamItem, noticeText: string) => {
    setExamSyncMap((prev) => ({
      ...prev,
      [updated.id]: { status: 'syncing', message: 'Syncing with database...' },
    }));
    try {
      const res = await onUpdateExam(updated);
      if (!res || res.ok) {
        setExamSyncMap((prev) => ({
          ...prev,
          [updated.id]: { status: 'synced', message: 'Synced to Supabase' },
        }));
      } else if (res.notConfigured || res.missingTable) {
        setExamSyncMap((prev) => ({
          ...prev,
          [updated.id]: {
            status: 'warning',
            message: res.error || 'Saved locally only (DB table missing or not configured)',
          },
        }));
      } else {
        setExamSyncMap((prev) => ({
          ...prev,
          [updated.id]: {
            status: 'error',
            message: res.error || 'Database sync failed',
          },
        }));
      }
      triggerNotice(noticeText);
    } catch (err) {
      setExamSyncMap((prev) => ({
        ...prev,
        [updated.id]: {
          status: 'error',
          message: err instanceof Error ? err.message : 'Database sync failed',
        },
      }));
    }
  };

  const [newExamForm, setNewExamForm] = useState<{
    title: string;
    titleHi: string;
    code: string;
    boardCategory: ExamBoardCategory;
    mode: ExamAttemptMode;
    availabilityStatus: ExamAvailabilityStatus;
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
    availabilityStatus: 'live',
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

  // Module 5: Content Management & AI Automation Draft Queue state
  const [newsTitle, setNewsTitle] = useState('');
  const [newsTitleHi, setNewsTitleHi] = useState('');
  const [newsCategory, setNewsCategory] = useState('State Policy');
  const [newsDate, setNewsDate] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [aiTopicHint, setAiTopicHint] = useState('');
  const [aiTargetDate, setAiTargetDate] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiGenError, setAiGenError] = useState('');
  const [expandedDraftId, setExpandedDraftId] = useState<string | null>(null);

  const draftArticles = currentAffairs.filter((a) => a.status === 'draft');
  const publishedArticles = currentAffairs.filter((a) => a.status === 'published');

  const activeModuleMeta = ADMIN_MODULES.find((m) => m.id === activeModule) || ADMIN_MODULES[0];
  const upcomingExamCount = exams.filter((e) => e.status === 'Upcoming').length;
  const activeCouponCount = coupons.filter((c) => c.active).length;

  const filteredExams = useMemo(() => {
    const q = examSearch.trim().toLowerCase();
    return exams.filter((ex) => {
      if (boardFilter !== 'ALL' && ex.boardCategory !== boardFilter) return false;
      if (availFilter !== 'ALL') {
        const stage = ex.availabilityStatus || (ex.isLive === false ? 'coming_soon' : 'live');
        if (stage !== availFilter) return false;
      }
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
  }, [exams, boardFilter, availFilter, examSearch]);

  // Real calculated revenue strictly from paid orders where finalAmount > 0
  const recordedRevenue =
    orders && orders.length > 0
      ? orders
          .filter((o) => o.status === 'paid' && o.finalAmount > 0)
          .reduce((acc, o) => acc + o.finalAmount, 0)
      : students
          .filter((s) => !s.isSample)
          .reduce((acc, s) => {
            const plan = pricingPlans.find((p) => p.id === s.plan);
            return acc + (plan ? plan.priceInr : 0);
          }, 0);

  const openTicketCount = tickets.filter((t) => t.status === 'Open' || t.status === 'In Review').length;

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
      isLive: newExamForm.availabilityStatus === 'live',
      availabilityStatus: newExamForm.availabilityStatus,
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
    const savedExam = editingExam;
    void triggerExamUpdateWithSync(
      savedExam,
      `Saved "${savedExam.title}" — live on Guest Home & Student Portal.`
    );
    setEditingExam(null);
  };

  const handleGenerateAiCurrentAffairs = async () => {
    if (isGeneratingAi) return;
    setIsGeneratingAi(true);
    setAiGenError('');
    try {
      const createdDraft = await generateGroqCurrentAffairs({
        topicHint: aiTopicHint.trim() || undefined,
        targetDate: aiTargetDate.trim() || undefined,
      });
      onAddCurrentAffairs(createdDraft);
      setExpandedDraftId(createdDraft.id);
      setAiTopicHint('');
      triggerNotice('Groq AI draft generated with 3 MCQs and saved to Draft Queue for review.');
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to generate AI draft right now.';
      setAiGenError(message);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleApproveAndPublishDraft = (article: CurrentAffairsArticle) => {
    onUpdateCurrentAffairs({
      ...article,
      status: 'published',
    });
    if (expandedDraftId === article.id) {
      setExpandedDraftId(null);
    }
    triggerNotice(`Approved & published "${article.title}" to Guest Home & Student Dashboard.`);
  };

  const handleCreateNews = (e: React.FormEvent, saveAs: 'published' | 'draft' = 'published') => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim()) return;
    const created: CurrentAffairsArticle = {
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
      keyFacts: [`Published via ${siteSettings.siteName} Admin Panel`],
      mcqs: [],
      status: saveAs,
      aiGenerated: false,
      isSample: false,
    };
    onAddCurrentAffairs(created);
    if (saveAs === 'draft') {
      setExpandedDraftId(created.id);
      triggerNotice('Manual article saved to Draft Queue.');
    } else {
      triggerNotice('Article published to Guest Home & Student Dashboard.');
    }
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
            <BrandLogoMark
              logoUrl={siteSettings.logoUrl}
              siteName={siteSettings.siteName}
              className="w-8 h-8"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate font-display">
                {siteSettings.siteName}
              </p>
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
                <span className="truncate flex-1">{mod.label}</span>
                {mod.id === 'support-tickets' && openTicketCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#EF4444] text-white text-[10px] font-bold font-mono-num">
                    {openTicketCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-[#9A3412]/50 space-y-1">
        <button
          type="button"
          onClick={() => onOpenLivePreview('guest')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#FDE68A] hover:bg-[#5B1F0B] cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Preview Website (Live)</span>
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#FECACA] hover:bg-[#5B1F0B] cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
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
                {siteSettings.siteName} Admin · 17 Modules
              </p>
              <h1 className="text-base sm:text-lg font-bold text-[#29150B] truncate">
                {activeModuleMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLivePreview('guest')}
              className="px-3.5 py-2 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-xs"
            >
              <Eye className="w-3.5 h-3.5 text-[#FDE68A]" />
              <span>Preview Website (Live)</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-3 py-2 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#7C2D12] rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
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
                  <p className="text-xs text-[#7C2D12]/75">Registered student accounts</p>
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

              {/* Module Sub-tabs: Exam Catalog vs Watchlist Alerts */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FED7AA] pb-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExamTab('exams')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                      examTab === 'exams'
                        ? 'bg-[#C2410C] text-white shadow-xs'
                        : 'bg-white border border-[#FED7AA] text-[#7C2D12] hover:bg-[#FFFBEB]'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Exam Catalog ({exams.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamTab('watchlist')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                      examTab === 'watchlist'
                        ? 'bg-[#C2410C] text-white shadow-xs'
                        : 'bg-white border border-[#FED7AA] text-[#7C2D12] hover:bg-[#FFFBEB]'
                    }`}
                  >
                    <Megaphone className="w-4 h-4" />
                    <span>🔔 Watchlist Pre-Registrations ({watchlists.length})</span>
                  </button>
                </div>
                {examTab === 'exams' && (
                  <p className="text-[11px] text-[#7C2D12]/75">
                    Live exams appear during signup. Coming Soon &amp; In Progress exams show on Home for Watchlist alerts.
                  </p>
                )}
              </div>

              {examTab === 'exams' ? (
                <>
                  {/* Header Filter Tabs + Search + Add New Exam Button */}
                  <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      {/* Board filters */}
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
                              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#C2410C] border-[#C2410C] text-white'
                                  : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12] hover:bg-[#FEF3C7]'
                              }`}
                            >
                              {tab === 'ALL' ? 'All Boards' : tab} ({count})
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
                          className="px-4 py-2 text-xs font-semibold bg-[#7C2D12] hover:bg-[#5B1F0B] text-white rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add New Exam</span>
                        </button>
                      </div>
                    </div>

                    {/* Stage Filter Pills */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#FED7AA]/60 text-xs">
                      <span className="font-semibold text-[#7C2D12]">Stage Filter:</span>
                      {(
                        [
                          { key: 'ALL', label: 'All Stages' },
                          { key: 'live', label: '🟢 Live (Signup)' },
                          { key: 'coming_soon', label: '⏳ Coming Soon' },
                          { key: 'in_progress', label: '🛠️ In Progress' },
                        ] as const
                      ).map((stage) => {
                        const count =
                          stage.key === 'ALL'
                            ? exams.length
                            : exams.filter((e) => (e.availabilityStatus || (e.isLive === false ? 'coming_soon' : 'live')) === stage.key).length;
                        const active = availFilter === stage.key;
                        return (
                          <button
                            key={stage.key}
                            type="button"
                            onClick={() => setAvailFilter(stage.key)}
                            className={`px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer border ${
                              active
                                ? 'bg-[#7C2D12] text-white border-[#7C2D12]'
                                : 'bg-[#FFFBEB] text-[#7C2D12] border-[#FED7AA] hover:bg-[#FEF3C7]'
                            }`}
                          >
                            {stage.label} ({count})
                          </button>
                        );
                      })}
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

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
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
                          <label className="block font-semibold text-[#7C2D12] mb-1">Availability Stage *</label>
                          <select
                            value={newExamForm.availabilityStatus}
                            onChange={(e) =>
                              setNewExamForm({
                                ...newExamForm,
                                availabilityStatus: e.target.value as ExamAvailabilityStatus,
                              })
                            }
                            className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg font-bold text-[#7C2D12]"
                          >
                            <option value="live">🟢 Live (Active on Signup)</option>
                            <option value="coming_soon">⏳ Coming Soon (Watchlist)</option>
                            <option value="in_progress">🛠️ In Progress (Watchlist)</option>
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
                      <label className="block font-semibold text-[#7C2D12] mb-1">Availability Stage *</label>
                      <select
                        value={editingExam.availabilityStatus || (editingExam.isLive === false ? 'coming_soon' : 'live')}
                        onChange={(e) => {
                          const newStage = e.target.value as ExamAvailabilityStatus;
                          setEditingExam({
                            ...editingExam,
                            availabilityStatus: newStage,
                            isLive: newStage === 'live',
                          });
                        }}
                        className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg font-bold text-[#7C2D12]"
                      >
                        <option value="live">🟢 Live (Active on Signup &amp; Free Tests)</option>
                        <option value="coming_soon">⏳ Coming Soon (Home &amp; Watchlist Alerts)</option>
                        <option value="in_progress">🛠️ In Progress (Home &amp; Watchlist Alerts)</option>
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
              <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-x-auto shadow-xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                      <th className="py-3 px-4">Exam</th>
                      <th className="py-3 px-4">Board</th>
                      <th className="py-3 px-4">Exam Mode</th>
                      <th className="py-3 px-4">Availability Stage</th>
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

                      const currentStage =
                        ex.availabilityStatus || (ex.isLive === false ? 'coming_soon' : 'live');

                      return (
                        <tr key={ex.id} className="align-top hover:bg-[#FFFBEB]/40 transition-colors">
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
                                void triggerExamUpdateWithSync(
                                  { ...ex, mode: updatedMode },
                                  `${ex.code} switched to ${updatedMode} Mode.`
                                );
                              }}
                              className="px-2 py-1 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] cursor-pointer"
                            >
                              <option value="OMR">OMR</option>
                              <option value="CBT">CBT</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <div className="space-y-1.5">
                              <div
                                role="group"
                                aria-label={`One-click status toggle for ${ex.title}`}
                                className="inline-flex items-center p-0.5 rounded-lg border border-[#FED7AA] bg-[#FFFBEB] gap-0.5"
                              >
                                {(
                                  [
                                    { key: 'live', label: 'LIVE', activeCls: 'bg-[#15803D] text-white shadow-xs' },
                                    { key: 'in_progress', label: 'Launching Soon', activeCls: 'bg-[#1D4ED8] text-white shadow-xs' },
                                    { key: 'coming_soon', label: 'Coming Soon', activeCls: 'bg-[#C2410C] text-white shadow-xs' },
                                  ] as const
                                ).map((opt) => {
                                  const isActive = currentStage === opt.key;
                                  return (
                                    <button
                                      key={opt.key}
                                      type="button"
                                      disabled={examSyncMap[ex.id]?.status === 'syncing'}
                                      onClick={() => {
                                        if (isActive) return;
                                        void triggerExamUpdateWithSync(
                                          {
                                            ...ex,
                                            availabilityStatus: opt.key,
                                            isLive: opt.key === 'live',
                                          },
                                          `${ex.code} set to ${opt.label}`
                                        );
                                      }}
                                      className={`px-2 py-1 text-[10px] font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 ${
                                        isActive
                                          ? opt.activeCls
                                          : 'text-[#7C2D12] hover:bg-white'
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  );
                                })}
                              </div>
                              {(() => {
                                const sync = examSyncMap[ex.id];
                                if (!sync) return null;
                                if (sync.status === 'syncing') {
                                  return (
                                    <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#1D4ED8]">
                                      <Loader2 className="w-3 h-3 animate-spin" />
                                      <span>Syncing...</span>
                                    </div>
                                  );
                                }
                                if (sync.status === 'synced') {
                                  return (
                                    <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#15803D]">
                                      <CheckCircle2 className="w-3 h-3" />
                                      <span>Synced</span>
                                    </div>
                                  );
                                }
                                return (
                                  <div
                                    title={sync.message}
                                    className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                                      sync.status === 'warning' ? 'text-[#B45309]' : 'text-[#B91C1C]'
                                    }`}
                                  >
                                    <AlertCircle className="w-3 h-3 shrink-0" />
                                    <span className="max-w-[160px] truncate">
                                      {sync.status === 'warning' ? 'Local only' : 'Sync error'}
                                    </span>
                                  </div>
                                );
                              })()}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-[#3F2417] max-w-[200px]">{ex.datesSummary}</td>
                          <td className="py-3 px-4 text-[#3F2417] max-w-[180px]">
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
            </>
          ) : (
            /* Watchlist Subscribers Table */
            <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FED7AA] pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#29150B] flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-[#C2410C]" />
                    <span>Exam Watchlist &amp; Early Alert Subscribers ({watchlists.length})</span>
                  </h3>
                  <p className="text-xs text-[#7C2D12]/75">
                    Candidates who requested WhatsApp &amp; Email alerts when upcoming or in-progress Rajasthan exams go Live.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] px-3 py-1 rounded-lg">
                    Total Subscriptions: {watchlists.length}
                  </span>
                </div>
              </div>

              {watchlists.length === 0 ? (
                <div className="py-12 text-center text-[#7C2D12]/70">
                  <Megaphone className="w-10 h-10 mx-auto mb-2 text-[#D97706]/40" />
                  <p className="font-semibold text-sm">No candidates have joined the watchlist yet.</p>
                  <p className="text-xs mt-1">
                    When non-live exams are displayed on the Home page, students can subscribe to early launch alerts.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                        <th className="py-3 px-4">Candidate Name</th>
                        <th className="py-3 px-4">Target Exam</th>
                        <th className="py-3 px-4">WhatsApp Contact</th>
                        <th className="py-3 px-4">Email Address</th>
                        <th className="py-3 px-4">Alert Preference</th>
                        <th className="py-3 px-4">Subscribed On</th>
                        <th className="py-3 px-4 text-right">Quick Alert</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#FDE68A]">
                      {watchlists.map((rec) => {
                        const displayName = rec.candidateName || rec.name;
                        const waDigits = rec.whatsappNumber.replace(/\D/g, '');
                        const fullPhone = waDigits.startsWith('91') ? waDigits : `91${waDigits}`;
                        const waMessage = encodeURIComponent(
                          `नमस्ते ${displayName}! MaruLakshya पर आपका लक्षित एग्जाम "${rec.examTitle}" अब लाइव हो चुका है। आप अभी अपनी तैयारी शुरू कर सकते हैं: https://marulakshya.in`
                        );
                        const waUrl = `https://wa.me/${fullPhone}?text=${waMessage}`;

                        return (
                          <tr key={rec.id} className="hover:bg-[#FFFBEB]/50 transition-colors">
                            <td className="py-3 px-4 font-bold text-[#29150B]">
                              {displayName}
                            </td>
                            <td className="py-3 px-4">
                              <span className="font-semibold text-[#C2410C] bg-[#FFFBEB] border border-[#FED7AA] px-2 py-0.5 rounded-md">
                                {rec.examTitle} ({rec.examCode})
                              </span>
                            </td>
                            <td className="py-3 px-4 font-mono text-[#3F2417]">
                              +91 {rec.whatsappNumber}
                            </td>
                            <td className="py-3 px-4 text-[#3F2417]">
                              {rec.email}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                {rec.notifyViaWhatsapp !== false && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#15803D] font-semibold text-[10px]">
                                    WhatsApp
                                  </span>
                                )}
                                {rec.notifyViaEmail !== false && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#DBEAFE] text-[#1D4ED8] font-semibold text-[10px]">
                                    Email
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-[#7C2D12]/75 whitespace-nowrap">
                              {new Date(rec.createdAt).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                              >
                                <span>Send WA Alert</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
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

          {/* 5. CONTENT MANAGEMENT (AI AUTOMATION & DRAFT QUEUE) */}
          {activeModule === 'content-management' && (
            <div className="space-y-6">
              {/* AI Automation Generator Panel */}
              <div className="bg-white border-2 border-[#D97706]/50 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C]">
                      <Sparkles className="w-4 h-4 text-[#D97706]" />
                      <span>AI Automation &amp; Draft Queue (Groq AI · Auto Model)</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#29150B]">
                      Daily Rajasthan Current Affairs &amp; 3-MCQ Generator
                    </h2>
                    <p className="text-xs text-[#5C3A28] max-w-2xl">
                      Generates a bilingual headline, summary, full article, key revision facts, and 3 practice MCQs. Output is always saved as a <strong>Draft</strong> for your review before going live.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleGenerateAiCurrentAffairs}
                    disabled={isGeneratingAi}
                    className="px-5 py-3 text-xs sm:text-sm font-bold bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-65 text-white rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isGeneratingAi ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generating Bilingual Draft &amp; 3 MCQs...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                        <span>Generate Today&apos;s Rajasthan Current Affairs (AI)</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#FDE68A]">
                  <input
                    type="text"
                    value={aiTopicHint}
                    onChange={(e) => setAiTopicHint(e.target.value)}
                    placeholder="Optional topic focus (e.g., Rajasthan Solar Policy, Tourism, Budget)..."
                    className="sm:col-span-2 px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                  <input
                    type="text"
                    value={aiTargetDate}
                    onChange={(e) => setAiTargetDate(e.target.value)}
                    placeholder="Date override (default: Today)"
                    className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                </div>

                {aiGenError && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C]">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{aiGenError}</span>
                  </div>
                )}
              </div>

              {/* Draft Queue Section */}
              <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#29150B] flex items-center gap-2">
                      <span>Draft Queue — Pending Admin Approval</span>
                      <span className="px-2 py-0.5 text-xs font-bold rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/40 tabular-nums">
                        {draftArticles.length} Draft{draftArticles.length === 1 ? '' : 's'}
                      </span>
                    </h3>
                    <p className="text-xs text-[#7C2D12]/80 mt-0.5">
                      Verify dates, facts, and MCQs directly below, then click Approve &amp; Publish to make it live immediately.
                    </p>
                  </div>
                </div>

                {draftArticles.length === 0 ? (
                  <div className="border border-dashed border-[#FED7AA] bg-[#FFFBEB] rounded-xl p-6 text-center space-y-1.5">
                    <p className="text-sm font-semibold text-[#7C2D12]">Draft Queue is clear</p>
                    <p className="text-xs text-[#5C3A28]">
                      Click &ldquo;Generate Today&apos;s Rajasthan Current Affairs (AI)&rdquo; above to draft a new bilingual article and 3 MCQs for review.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {draftArticles.map((draft) => {
                      const isExpanded = expandedDraftId === draft.id;
                      return (
                        <div
                          key={draft.id}
                          className="border border-[#F59E0B]/50 bg-[#FFFBEB] rounded-2xl p-5 space-y-4"
                        >
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                            <div className="space-y-1.5 min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                                <span className="px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/40">
                                  Draft · Pending Approval
                                </span>
                                {draft.aiGenerated && (
                                  <span className="px-2 py-0.5 rounded-md bg-[#7C2D12] text-[#FDE68A] inline-flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    <span>AI Generated</span>
                                  </span>
                                )}
                                <span className="text-[#C2410C]">{draft.category}</span>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#7C2D12] tabular-nums">{draft.date}</span>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#7C2D12] tabular-nums">
                                  {draft.mcqs.length} MCQs
                                </span>
                              </div>
                              <h4 className="text-base font-bold text-[#29150B]">{draft.title}</h4>
                              <p className="text-xs font-medium text-[#7C2D12]">{draft.titleHi}</p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => setExpandedDraftId(isExpanded ? null : draft.id)}
                                className="px-3 py-2 text-xs font-semibold border border-[#FED7AA] bg-white hover:bg-[#FEF3C7] text-[#7C2D12] rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>{isExpanded ? 'Hide Editor' : 'Quick Edit & Review MCQs'}</span>
                                {isExpanded ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleApproveAndPublishDraft(draft)}
                                className="px-4 py-2 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Approve &amp; Publish</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteArticle(draft.id);
                                  triggerNotice('Draft discarded.');
                                }}
                                className="px-3 py-2 text-xs font-semibold border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Discard</span>
                              </button>
                            </div>
                          </div>

                          {/* Quick inline Fact & Date Edit fields (always accessible, expanded details for full article & MCQs) */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#FDE68A]">
                            <div>
                              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                Verify / Edit Date
                              </label>
                              <input
                                type="text"
                                value={draft.date}
                                onChange={(e) =>
                                  onUpdateCurrentAffairs({ ...draft, date: e.target.value })
                                }
                                className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:border-[#C2410C]"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                Category
                              </label>
                              <input
                                type="text"
                                value={draft.category}
                                onChange={(e) =>
                                  onUpdateCurrentAffairs({ ...draft, category: e.target.value })
                                }
                                className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:border-[#C2410C]"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                Exam Relevance
                              </label>
                              <input
                                type="text"
                                value={draft.examRelevance}
                                onChange={(e) =>
                                  onUpdateCurrentAffairs({ ...draft, examRelevance: e.target.value })
                                }
                                className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg focus:outline-none focus:border-[#C2410C]"
                              />
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="space-y-4 pt-3 border-t border-[#FDE68A]">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                    Headline (English)
                                  </label>
                                  <input
                                    type="text"
                                    value={draft.title}
                                    onChange={(e) =>
                                      onUpdateCurrentAffairs({ ...draft, title: e.target.value })
                                    }
                                    className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                                  />
                                </div>
                                <div>
                                  <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                    Headline (हिंदी)
                                  </label>
                                  <input
                                    type="text"
                                    value={draft.titleHi}
                                    onChange={(e) =>
                                      onUpdateCurrentAffairs({ ...draft, titleHi: e.target.value })
                                    }
                                    className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                    Short Summary (English)
                                  </label>
                                  <textarea
                                    rows={2}
                                    value={draft.summary}
                                    onChange={(e) =>
                                      onUpdateCurrentAffairs({ ...draft, summary: e.target.value })
                                    }
                                    className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                                  />
                                </div>
                                <div>
                                  <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                    Short Summary (हिंदी)
                                  </label>
                                  <textarea
                                    rows={2}
                                    value={draft.summaryHi}
                                    onChange={(e) =>
                                      onUpdateCurrentAffairs({ ...draft, summaryHi: e.target.value })
                                    }
                                    className="w-full px-3 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                    Full Article Paragraphs (English — separate paragraphs by blank line)
                                  </label>
                                  <textarea
                                    rows={5}
                                    value={draft.fullContent.join('\n\n')}
                                    onChange={(e) =>
                                      onUpdateCurrentAffairs({
                                        ...draft,
                                        fullContent: e.target.value
                                          .split(/\n{2,}/)
                                          .map((p) => p.trim())
                                          .filter(Boolean),
                                      })
                                    }
                                    className="w-full px-3 py-2 text-xs bg-white border border-[#FED7AA] rounded-lg leading-relaxed"
                                  />
                                </div>
                                <div>
                                  <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                    Full Article Paragraphs (हिंदी — रिक्त पंक्ति से पैराग्राफ अलग करें)
                                  </label>
                                  <textarea
                                    rows={5}
                                    value={draft.fullContentHi.join('\n\n')}
                                    onChange={(e) =>
                                      onUpdateCurrentAffairs({
                                        ...draft,
                                        fullContentHi: e.target.value
                                          .split(/\n{2,}/)
                                          .map((p) => p.trim())
                                          .filter(Boolean),
                                      })
                                    }
                                    className="w-full px-3 py-2 text-xs bg-white border border-[#FED7AA] rounded-lg leading-relaxed"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">
                                  Key Revision Facts (one fact per line)
                                </label>
                                <textarea
                                  rows={3}
                                  value={draft.keyFacts.join('\n')}
                                  onChange={(e) =>
                                    onUpdateCurrentAffairs({
                                      ...draft,
                                      keyFacts: e.target.value
                                        .split('\n')
                                        .map((f) => f.trim())
                                        .filter(Boolean),
                                    })
                                  }
                                  className="w-full px-3 py-2 text-xs bg-white border border-[#FED7AA] rounded-lg"
                                />
                              </div>

                              {draft.mcqs.length > 0 && (
                                <div className="space-y-3 pt-2 border-t border-[#FDE68A]">
                                  <p className="text-xs font-bold text-[#7C2D12]">
                                    Review &amp; Edit Generated Practice MCQs ({draft.mcqs.length})
                                  </p>
                                  {draft.mcqs.map((mcq, mIdx) => (
                                    <div
                                      key={mcq.id}
                                      className="bg-white border border-[#FED7AA] rounded-xl p-3.5 space-y-2.5 text-xs"
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="font-bold text-[#C2410C]">MCQ {mIdx + 1}</span>
                                        <div className="flex items-center gap-1.5">
                                          <span className="text-[11px] text-[#7C2D12]/80">Correct Option:</span>
                                          <select
                                            value={mcq.correctIndex}
                                            onChange={(e) => {
                                              const nextMcqs = draft.mcqs.map((item, idx) =>
                                                idx === mIdx
                                                  ? {
                                                      ...item,
                                                      correctIndex: Number(e.target.value) as 0 | 1 | 2 | 3,
                                                    }
                                                  : item
                                              );
                                              onUpdateCurrentAffairs({ ...draft, mcqs: nextMcqs });
                                            }}
                                            className="px-2 py-1 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                                          >
                                            <option value={0}>Option A</option>
                                            <option value={1}>Option B</option>
                                            <option value={2}>Option C</option>
                                            <option value={3}>Option D</option>
                                          </select>
                                        </div>
                                      </div>

                                      <input
                                        type="text"
                                        value={mcq.questionEn}
                                        onChange={(e) => {
                                          const nextMcqs = draft.mcqs.map((item, idx) =>
                                            idx === mIdx ? { ...item, questionEn: e.target.value } : item
                                          );
                                          onUpdateCurrentAffairs({ ...draft, mcqs: nextMcqs });
                                        }}
                                        placeholder="Question (English)"
                                        className="w-full px-3 py-1.5 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg font-medium"
                                      />
                                      <input
                                        type="text"
                                        value={mcq.questionHi}
                                        onChange={(e) => {
                                          const nextMcqs = draft.mcqs.map((item, idx) =>
                                            idx === mIdx ? { ...item, questionHi: e.target.value } : item
                                          );
                                          onUpdateCurrentAffairs({ ...draft, mcqs: nextMcqs });
                                        }}
                                        placeholder="Question (Hindi)"
                                        className="w-full px-3 py-1.5 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                                      />
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {mcq.optionsEn.map((opt, oIdx) => (
                                          <div key={oIdx} className="flex items-center gap-1.5">
                                            <span
                                              className={`w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                                mcq.correctIndex === oIdx
                                                  ? 'bg-[#16A34A] text-white'
                                                  : 'bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12]'
                                              }`}
                                            >
                                              {String.fromCharCode(65 + oIdx)}
                                            </span>
                                            <input
                                              type="text"
                                              value={opt}
                                              onChange={(e) => {
                                                const nextOpts = [...mcq.optionsEn] as [
                                                  string,
                                                  string,
                                                  string,
                                                  string,
                                                ];
                                                nextOpts[oIdx] = e.target.value;
                                                const nextMcqs = draft.mcqs.map((item, idx) =>
                                                  idx === mIdx ? { ...item, optionsEn: nextOpts } : item
                                                );
                                                onUpdateCurrentAffairs({ ...draft, mcqs: nextMcqs });
                                              }}
                                              className="w-full px-2.5 py-1 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                                            />
                                          </div>
                                        ))}
                                      </div>
                                      <input
                                        type="text"
                                        value={mcq.explanationEn}
                                        onChange={(e) => {
                                          const nextMcqs = draft.mcqs.map((item, idx) =>
                                            idx === mIdx
                                              ? { ...item, explanationEn: e.target.value }
                                              : item
                                          );
                                          onUpdateCurrentAffairs({ ...draft, mcqs: nextMcqs });
                                        }}
                                        placeholder="Explanation (English)"
                                        className="w-full px-3 py-1.5 bg-[#FFFBEB] border border-[#FED7AA] rounded-lg text-[#5C3A28]"
                                      />
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Manual Article Composer */}
              <form
                onSubmit={(e) => handleCreateNews(e, 'published')}
                className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3"
              >
                <h2 className="text-sm font-bold text-[#29150B]">
                  Manual Current Affairs Entry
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
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer"
                  >
                    Publish to Guest &amp; Student Feed
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleCreateNews(e, 'draft')}
                    className="px-4 py-2 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] rounded-xl cursor-pointer"
                  >
                    Save to Draft Queue
                  </button>
                </div>
              </form>

              {/* Published Current Affairs Feed */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#29150B]">
                  Live Published Articles ({publishedArticles.length})
                </h3>
                {publishedArticles.length === 0 && (
                  <div className="bg-white border border-dashed border-[#FED7AA] rounded-xl p-6 text-center text-xs text-[#7C2D12]/75">
                    No published Current Affairs articles yet. Use the AI generator or form above to publish real updates.
                  </div>
                )}
                {publishedArticles.map((a) => (
                  <div
                    key={a.id}
                    className="bg-white border border-[#FED7AA] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className="text-[#C2410C]">{a.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#7C2D12]">{a.date}</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#DCFCE7] text-[#15803D]">
                          Published
                        </span>
                        {a.aiGenerated && (
                          <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>AI Generated</span>
                          </span>
                        )}
                        <span className="text-[#7C2D12]/75 tabular-nums">
                          {a.mcqs.length} MCQs
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#29150B] truncate mt-1">{a.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleArticleStatus(a.id)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] hover:bg-[#FEF3C7] cursor-pointer"
                      >
                        Move to Draft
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
            <AdminQuestionBankModule
              exams={exams}
              questions={questions}
              onAddQuestion={onAddQuestion}
              onUpdateQuestion={onUpdateQuestion}
              onDeleteQuestion={onDeleteQuestion}
            />
          )}

          {/* 9. MOCK TESTS */}
          {activeModule === 'mock-tests' && (
            <AdminMockTestsModule
              exams={exams}
              tests={mockTests}
              questions={questions}
              onTogglePublish={onToggleTestPublish}
              onAddTest={onAddTest}
              onUpdateTest={onUpdateTest}
              onDeleteTest={onDeleteTest}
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
              students={students}
              referrals={referrals}
              commissions={commissions}
              orders={orders}
              contentRegister={contentRegister}
              pricingPlans={pricingPlans}
              coupons={coupons}
              banners={banners}
              emails={emails}
              tickets={tickets}
              campaigns={campaigns}
              onToggleReferralPayout={onToggleReferralPayout}
              onUpdateCommissionStatus={onUpdateCommissionStatus}
              onToggleRegisterStatus={onToggleRegisterStatus}
              onAddSyllabusTopic={onAddSyllabusTopic}
              onUpdateExamSyllabusPdf={onUpdateExamSyllabusPdf}
              onUpdatePlanPrice={onUpdatePlanPrice}
              onAddCoupon={onAddCoupon}
              onToggleCoupon={onToggleCoupon}
              onAdminMarkOrderPaid={onAdminMarkOrderPaid}
              onAdminRefundOrder={onAdminRefundOrder}
              onToggleBanner={onToggleBanner}
              onAddBanner={onAddBanner}
              onSendEmailOffer={onSendEmailOffer}
              onResolveTicket={onResolveTicket}
              onToggleCampaignStatus={onToggleCampaignStatus}
            />
          )}

          {/* 17. WEBSITE SETTINGS & GLOBAL BRANDING */}
          {activeModule === 'website-settings' && (
            <div className="space-y-5">
              {saveNotice && (
                <div className="bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] rounded-xl px-4 py-3 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{saveNotice}</span>
                </div>
              )}
              <AdminWebsiteSettingsModule
                siteSettings={siteSettings}
                onSaveSiteSettings={onSaveSiteSettings}
                onResetSiteSettings={onResetSiteSettings}
                onOpenLivePreview={onOpenLivePreview}
                onNotify={triggerNotice}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

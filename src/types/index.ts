export type AppView = 'guest' | 'student' | 'admin';

export type ExamBoardCategory = 'RPSC' | 'RSSB / RSMSSB' | 'Other';

export type ExamStatusBadge = 'Upcoming' | 'Completed' | 'TBA';

export type ExamAttemptMode = 'OMR' | 'CBT';

export type ExamCode = string;

export type LanguageMode = 'en' | 'hi';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  city: string;
  phone?: string;
  gender?: 'Male' | 'Female' | 'Other';
  location?: string;
  age?: number;
  targetExams?: string[];
  targetYear?: number;
  activeExamId: string;
  targetExam: ExamCode;
  role: 'student' | 'admin';
  plan: 'free' | 'single' | 'bundle';
  testsAttempted: number;
  averageScore: number;
  rank: number | null;
  streakDays: number;
  joinedAt: string;
  referralCode: string;
  referredByCode?: string;
  walletBalance: number;
  rewardPoints: number;
  referralClicks: number;
  isSample?: boolean;
}

export type PaperLanguageMode = 'bilingual' | 'hindi_only' | 'english_only';

export interface MockTestSection {
  id: string;
  title: string;
  titleHi?: string;
  questionCount: number;
  durationMinutes?: number;
  languageMode?: PaperLanguageMode;
}

export interface TestAttemptRecord {
  testId: string;
  examId: string;
  examCode: ExamCode;
  mode: ExamAttemptMode;
  scorePercent: number;
  correct: number;
  wrong?: number;
  optionECount?: number;
  unattempted?: number;
  total: number;
  totalMarks?: number;
  positiveMarks?: number;
  negativeDeduction?: number;
  netScore?: number;
  accuracy?: number;
  missedQuestionIds?: string[];
  completedAt: string;
}

export interface SyllabusUnit {
  moduleCode?: string;
  unitTitle: string;
  unitTitleHi: string;
  topics: string[];
  weightage: string;
  expectedQuestions?: string;
  priority?: 'High' | 'Medium-High' | 'Medium' | 'Scoring' | string;
}

export interface ExamShiftItem {
  id: string;
  date: string;
  dateLabel: string;
  shiftLabel: string;
  timeSlot: string;
  status: 'Scheduled' | 'Upcoming' | 'TBA' | 'Completed';
  notes?: string;
}

export interface LinkedRecruitmentItem {
  id: string;
  title: string;
  titleHi: string;
  department: string;
  qualification: string;
  notes?: string;
}

export interface ExamSprintWeek {
  weekLabel: string;
  dateRange: string;
  focusTitle: string;
  tasks: string[];
  milestone: string;
}

export interface ExamPatternDetails {
  modeLabel: string;
  questionsCount: number;
  totalMarks: number;
  marksPerQuestion: number;
  durationMinutes: number;
  negativeMarkingLabel: string;
  negativeMarkingRatio: string;
  fifthOptionEnabled: boolean;
  fifthOptionExtraMinutes: number;
  blankDisqualificationPercent: number;
  notes?: string;
}

export type ExamAvailabilityStatus = 'live' | 'coming_soon' | 'in_progress';

export interface ExamWatchlistRecord {
  id: string;
  examId: string;
  examCode: ExamCode | string;
  examTitle: string;
  name: string;
  candidateName?: string;
  whatsappNumber: string;
  email: string;
  notifyViaWhatsapp?: boolean;
  notifyViaEmail?: boolean;
  notified?: boolean;
  status?: 'pending' | 'notified';
  createdAt: string;
}

export interface ExamItem {
  id: string;
  slug?: string;
  code: ExamCode;
  title: string;
  titleHi: string;
  boardCategory: ExamBoardCategory;
  conductingBody: string;
  officialWebsiteUrl: string;
  ssoPortalUrl?: string;
  category: string;
  mode: ExamAttemptMode;
  advtNo?: string;
  advtDate?: string;
  latestNoticeDate?: string;
  qualification?: string;
  scoreValidity?: string;
  isPriority?: boolean;
  isLive?: boolean;
  isActive?: boolean;
  availabilityStatus?: ExamAvailabilityStatus;
  countdownTargetDate?: string;
  datesSummary: string;
  formReleaseDate: string;
  applicationDeadline: string;
  vacancyCount: string;
  patternSummary: string;
  totalMarks: string;
  negativeMarking: string;
  syllabusSummary: string;
  syllabusPdfUrl: string;
  status: ExamStatusBadge;
  statusDetail: string;
  lastVerifiedDate: string;
  durationMinutes: number;
  pyqYears: string;
  syllabus: SyllabusUnit[];
  patternDetails?: ExamPatternDetails;
  scheduleShifts?: ExamShiftItem[];
  admitCardNote?: string;
  answerKeyNote?: string;
  resultNote?: string;
  linkedRecruitments?: LinkedRecruitmentItem[];
  sprintRoadmap?: ExamSprintWeek[];
}

export interface CurrentAffairsMcq {
  id: string;
  questionEn: string;
  questionHi: string;
  optionsEn: [string, string, string, string];
  optionsHi: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationEn: string;
  explanationHi: string;
}

export interface CurrentAffairsArticle {
  id: string;
  title: string;
  titleHi: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
  summary: string;
  summaryHi: string;
  fullContent: string[];
  fullContentHi: string[];
  examRelevance: string;
  keyFacts: string[];
  mcqs: CurrentAffairsMcq[];
  status: 'draft' | 'published';
  aiGenerated: boolean;
  isSample?: boolean;
}

export interface QuestionItem {
  id: string;
  examCode: ExamCode;
  subject: string;
  sectionId?: string;
  languageMode?: PaperLanguageMode;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  questionEn: string;
  questionHi: string;
  optionsEn: [string, string, string, string];
  optionsHi: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationEn: string;
  explanationHi: string;
  yearTag?: string;
  isSample?: boolean;
}

export interface MockTestItem {
  id: string;
  examId?: string;
  title: string;
  titleHi: string;
  examCode: ExamCode;
  type: 'mock' | 'pyq' | 'sectional' | 'remedial';
  year?: number;
  questionsCount: number;
  durationMinutes: number;
  totalMarks: number;
  marksPerCorrect?: number;
  negativeMarking?: number;
  hasFifthOptionE?: boolean;
  blankPenaltyEnabled?: boolean;
  languageMode?: PaperLanguageMode;
  sections?: MockTestSection[];
  isFree: boolean;
  attemptsCount: number;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  status: 'Published' | 'Draft';
  questionIds: string[];
  description?: string;
  isSample?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  city: string;
  targetExam: ExamCode;
  score: number;
  accuracy: number;
  percentile: number;
  testsCompleted: number;
  isCurrentUser?: boolean;
  isSample?: boolean;
}

export interface PricingPlan {
  id: 'free' | 'single' | 'bundle';
  name: string;
  audience: string;
  priceInr: number;
  cadence: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  featured?: boolean;
}

export type AdminModuleId =
  | 'overview'
  | 'exam-management'
  | 'referrals'
  | 'registrations'
  | 'content-management'
  | 'content-register'
  | 'quality-audit'
  | 'question-bank'
  | 'mock-tests'
  | 'syllabus'
  | 'covers-assets'
  | 'plans-pricing'
  | 'launch-banners'
  | 'email-offers'
  | 'support-tickets'
  | 'campaigns'
  | 'website-settings';

export interface QualityAuditItem {
  id: string;
  testTitle: string;
  examCode: ExamCode;
  reviewer: string;
  updatedAt: string;
  checks: boolean[];
  isSample?: boolean;
}

export interface SupportTicket {
  id: string;
  studentName: string;
  email: string;
  city: string;
  subject: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Review' | 'Resolved';
  createdAt: string;
  message: string;
  reply?: string;
  isSample?: boolean;
}

export interface CampaignItem {
  id: string;
  name: string;
  channel: string;
  region: string;
  budgetInr: number;
  signups: number;
  conversions: number;
  status: 'Live' | 'Scheduled' | 'Paused';
  isSample?: boolean;
}

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  placement: 'Hero Ribbon' | 'Student Top' | 'Checkout';
  active: boolean;
  isSample?: boolean;
}

export interface CouponItem {
  id: string;
  code: string;
  discountType: 'flat' | 'percentage';
  discountValue: number;
  applicablePlan: string;
  creatorUserId?: string;
  creatorName?: string;
  usedCount: number;
  maxRedemptions: number;
  expiresAt?: string;
  active: boolean;
  isSample?: boolean;
}

export interface OrderRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planId: PricingPlan['id'];
  planName: string;
  idempotencyKey: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  originalAmount: number;
  discountAmount: number;
  walletApplied: number;
  finalAmount: number;
  couponCode?: string;
  status: 'created' | 'paid' | 'failed' | 'refunded';
  paymentMethod: string;
  receiptNumber?: string;
  createdAt: string;
  paidAt?: string;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'credit' | 'debit';
  amount: number;
  points: number;
  reason: string;
  referenceId?: string;
  createdAt: string;
}

export interface CreatorCommission {
  id: string;
  creatorUserId?: string;
  creatorName: string;
  couponCode: string;
  orderId: string;
  buyerUserId: string;
  buyerName: string;
  orderAmount: number;
  commissionRate: number;
  commissionAmount: number;
  status: 'pending' | 'paid' | 'void';
  createdAt: string;
}

export interface EmailOfferItem {
  id: string;
  subject: string;
  segment: string;
  openRate: string;
  sentDate: string;
  status: 'Sent' | 'Scheduled' | 'Draft';
  isSample?: boolean;
}

export interface ReferralRecord {
  id: string;
  referrerName: string;
  city: string;
  code: string;
  invites: number;
  paidConversions: number;
  rewardEarnedInr: number;
  payoutStatus: 'Paid' | 'Pending';
  isSample?: boolean;
}

export interface ContentRegisterItem {
  id: string;
  assetCode: string;
  title: string;
  format: 'PDF Compendium' | 'Bilingual Test Pack' | 'PYQ Archive' | 'Current Affairs Digest';
  examCode: ExamCode;
  author: string;
  version: string;
  status: 'Verified' | 'Reviewing';
  isSample?: boolean;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  supportEmail: string;
  supportPhone: string;
  whatsappNumber: string;
  officeAddress: string;
  telegramUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  socialXUrl: string;
  footerAbout: string;
  copyrightText: string;
  privacyPolicyUrl: string;
  termsUrl: string;
  refundPolicyUrl: string;
}

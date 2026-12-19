import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { BannerItem, LanguageMode, PricingPlan } from '../types';

const STORAGE_KEY = 'marulakshya_lang';

export type TranslationKey = keyof typeof DICTIONARY.en;

export const DICTIONARY = {
  en: {
    // Navigation & Common
    navHome: 'Home',
    navExams: 'Exams',
    navMockTests: 'Mock Tests',
    navPyqs: 'PYQs',
    navCurrentAffairs: 'Current Affairs',
    navPricing: 'Pricing',
    navLogin: 'Login',
    navRegister: 'Free Register',
    navLogout: 'Logout',
    navAdminView: 'Admin View',
    navHomePage: 'Home Page',
    close: 'Close',
    done: 'Done',
    search: 'Search',
    save: 'Save',
    cancel: 'Cancel',
    remove: 'Remove',
    apply: 'Apply',
    free: 'FREE',
    pro: 'PRO',

    // Language Modal
    langModalTitle: 'Choose Your Language / अपनी भाषा चुनें',
    langModalSubtitle:
      'Switch anytime later from the EN | हि button in the top bar. / आप ऊपर बार से कभी भी भाषा बदल सकते हैं।',
    langEnTitle: 'English',
    langEnDesc: 'Continue entire portal, exams & tests in English',
    langHiTitle: 'हिंदी (Hindi)',
    langHiDesc: 'पूरी वेबसाइट, परीक्षाएं व मॉक टेस्ट हिंदी में पढ़ें',

    // Hero & Trust Strip
    heroCtaRegister: 'Start Free Preparation',
    heroCtaExplore: 'Explore Exams',
    trustCatalogSub: 'RPSC & RSSB / RSMSSB Catalog',
    trustSetsLabel: 'OMR / CBT Sets',
    trustSetsSub: 'Editable Mock & PYQ Library',
    trustBilingualTitle: 'Hindi & English',
    trustBilingualSub: 'Instant Full-Site Switch',
    trustOfficialTitle: 'Official Links',
    trustOfficialSub: 'Direct RPSC & RSSB Portals',

    // Exam Directory & Featured CET Card
    verifiedExamDirectory: 'Verified Exam Directory',
    examDirectoryTitle: 'Rajasthan RPSC & RSSB Competitive Exams',
    examDirectorySub:
      'Official dates, exam patterns, negative marking rules, and direct portal links. Future unannounced cycles remain clearly labeled TBA until published.',
    filterAllExams: 'All Exams',
    searchExamPlaceholder: 'Search exam (RAS, APO, CET, Patwari)...',
    noMatchingExams: 'No matching exams found',
    noMatchingExamsSub: 'Try clearing your search query or switching to All Exams.',
    examDates: 'Exam Dates',
    patternMarks: 'Pattern & Marks',
    viewSyllabusBtn: 'View Syllabus & Pattern',
    freeTestBtn: 'Free Test',
    officialWebsite: 'Official Website',

    priorityBadge: '#1 Priority Exam',
    lastVerified: 'Last Verified',
    liveCountdownTitle: 'Live Countdown to 16 Jan 2027',
    examWindowStarted: 'Exam Window Started',
    days: 'Days',
    hours: 'Hours',
    mins: 'Mins',
    secs: 'Secs',
    questionsLabel: 'Questions',
    totalMarksLabel: 'Total Marks',
    durationLabel: 'Duration',
    negativeLabel: 'Negative',
    fifthOptionAlertTitle: '5th Option (E) Mandatory:',
    fifthOptionAlertBody:
      '+10 extra minutes for OMR verification. Leaving >10% blanks leads to disqualification.',
    readMoreCetBtn: 'Read More: Shifts, Syllabus & 28-Day Roadmap',
    startFreeOmrBtn: 'Start Free OMR Mock',
    activeWorkspaceBtn: 'Active Exam Workspace',
    focusExamBtn: 'Focus This Exam',
    rssbPortal: 'RSSB Portal',

    // Current Affairs & Mock Teaser & Pricing
    caEyebrow: 'Rajasthan Current Affairs & Study Digest',
    caTitle: "Today's Rajasthan Current Affairs",
    caSub:
      'Click Read More to open the full bilingual article in a modal. Publish live updates anytime from the Admin Panel.',
    readMore: 'Read More',
    mockTeaserEyebrow: 'Practice Preview',
    mockTeaserTitle: 'Free Mock Tests & PYQs',
    pricingEyebrow: 'Simple Plans',
    pricingTitle: 'Choose Your Preparation Plan',
    pricingSub: 'Start free with sample bilingual mock tests and upgrade anytime when ready.',

    // Auth Modal (Login & 9-Field Signup)
    accountSuffix: 'Account',
    tabRegister: 'Free Registration',
    tabLogin: 'Login',
    fullNameLabel: 'Full Name *',
    fullNamePlaceholder: 'e.g., Priya Rathore',
    phoneLabel: 'Phone Number (10 digits) *',
    phonePlaceholder: 'e.g., 9876543210',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'aspirant@rajasthan.in',
    genderLabel: 'Gender *',
    genderMale: 'Male',
    genderFemale: 'Female',
    genderOther: 'Other',
    locationLabel: 'City / District / Location (Kaha se hai) *',
    locationPlaceholder: 'e.g., Jaipur, Sikar, Barmer, Kota...',
    ageLabel: 'Age (15–60) *',
    agePlaceholder: 'e.g., 22',
    targetYearLabel: 'Target Year *',
    targetExamsLabel: 'Target Exam(s) — Live Exams Only (Max 2) *',
    maxTwoExamsMsg: 'Max 2 exams allowed / अधिकतम 2 परीक्षाएं चुन सकते हैं',
    noLiveExamsMsg: 'No exams are currently marked live by the admin.',
    selectedCountLabel: 'selected',
    passwordLabel: 'Password *',
    passwordPlaceholder: 'Minimum 6 characters',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    workspaceModeLabel: 'Active Workspace Mode',
    createAccountBtn: 'Create Free Account & Enter Portal',
    creatingAccountBtn: 'Creating Account...',
    signingInBtn: 'Signing In...',
    errInvalidName: 'Please enter your full name.',
    errInvalidPhone: 'Please enter a valid 10-digit phone number.',
    errInvalidEmail: 'Please enter a valid email address.',
    errInvalidLocation: 'Please enter your city, district, or location.',
    errInvalidAge: 'Age must be between 15 and 60.',
    errNoExamSelected: 'Please select at least 1 live target exam (max 2).',
    errMaxTwoExams: 'Max 2 exams allowed / अधिकतम 2 परीक्षाएं चुन सकते हैं',
    errInvalidPassword: 'Password must be at least 6 characters.',

    // Student Dashboard
    greetingNamaste: 'Namaste',
    aspirantProfile: 'Aspirant Profile',
    tabOverview: 'Overview / Dashboard',
    tabExams: 'RPSC & RSSB Exams',
    tabTests: 'Mock Tests & PYQs',
    tabCurrentAffairs: 'Current Affairs',
    tabLeaderboard: 'Leaderboard',
    tabDoubtSolver: 'AI Doubt Solver',
    tabErrorNotebook: 'Error Notebook',
    tabWallet: 'Account / Wallet',
    tabPricing: 'Pricing / Plan',
    shortHome: 'Home',
    shortExams: 'Exams',
    shortTests: 'Tests',
    shortAffairs: 'Affairs',
    shortRanks: 'Ranks',
    shortDoubts: 'Doubts',
    shortMistakes: 'Mistakes',
    shortWallet: 'Wallet',
    shortPlan: 'Plan',
    statTestsTaken: 'Tests Taken',
    statAvgScore: 'Average Score',
    statRank: 'Exam Rank',
    statStreak: 'Study Streak',
    allSets: 'All Sets',
    fullMocks: 'Full Mocks',
    sectional: 'Sectional',
    remedial: 'Remedial',
    pyqs: 'PYQs',
    startMockTest: 'Start OMR Mock Test',
    startCbtTest: 'Start Online CBT Test',
    askAiMentor: 'Ask AI Mentor',
    viewAll: 'View All',

    // Checkout Modal
    checkoutTitle: 'Checkout',
    orderConfirmation: 'Order Confirmation',
    secureUpgrade: 'Secure Plan Upgrade',
    promoLabel: 'Promo / Creator Coupon Code',
    promoPlaceholder: 'Enter promo code',
    walletBalanceLabel: 'Use Student Wallet Balance',
    availableLabel: 'Available',
    emptyLabel: 'Empty',
    originalPrice: 'Original Plan Price',
    couponDiscount: 'Coupon Discount',
    walletApplied: 'Wallet Balance Applied',
    finalPayable: 'Final Payable Amount',
    payWithRazorpay: 'Pay with Razorpay',
    confirmZeroPay: 'Activate Plan for ₹0',
    processingPayment: 'Processing...',
    orderSavedFallback: 'Order Saved (Awaiting Live Razorpay Payment)',
    orderActivated: 'Activated Successfully',
    receiptRef: 'Receipt Reference',
    idempotencyKeyLabel: 'Idempotency Key',
    finalAmountLabel: 'Final Amount',

    // Read More / Syllabus Modal
    modalOverview: 'Overview & Dates',
    modalPattern: 'Pattern & OMR Rule',
    modalSyllabus: 'Syllabus & Weightage',
    modalRecruitments: 'Linked Recruitments',
    modalRoadmap: '28-Day Sprint Roadmap',
    modalOfficialPortal: 'Official Portal',
    modalStartFreeMock: 'Start Free Mock',
    shortOverview: 'Overview',
    shortOmr: 'OMR Rule',
    shortSyllabus: 'Syllabus',
    shortPosts: 'Posts',
    shortRoadmap: 'Roadmap',
  },
  hi: {
    // Navigation & Common (kept in English as requested)
    navHome: 'Home',
    navExams: 'Exams',
    navMockTests: 'Mock Tests',
    navPyqs: 'PYQs',
    navCurrentAffairs: 'Current Affairs',
    navPricing: 'Pricing',
    navLogin: 'Login',
    navRegister: 'Free Register',
    navLogout: 'Logout',
    navAdminView: 'Admin View',
    navHomePage: 'Home Page',
    close: 'बंद करें',
    done: 'पूर्ण',
    search: 'खोजें',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    remove: 'हटाएं',
    apply: 'लागू करें',
    free: 'निःशुल्क',
    pro: 'प्रो',

    // Language Modal
    langModalTitle: 'अपनी भाषा चुनें / Choose Your Language',
    langModalSubtitle:
      'आप ऊपर बार में दिए गए EN | हि बटन से कभी भी भाषा बदल सकते हैं।',
    langEnTitle: 'English',
    langEnDesc: 'पूरी वेबसाइट, परीक्षाएं व मॉक टेस्ट अंग्रेज़ी में देखें',
    langHiTitle: 'हिंदी (Hindi)',
    langHiDesc: 'पूरी वेबसाइट, परीक्षाएं व मॉक टेस्ट हिंदी में पढ़ें',

    // Hero & Trust Strip
    heroCtaRegister: 'निःशुल्क तैयारी शुरू करें',
    heroCtaExplore: 'परीक्षाएं देखें',
    trustCatalogSub: 'RPSC व RSSB / RSMSSB सूची',
    trustSetsLabel: 'OMR / CBT सेट',
    trustSetsSub: 'मॉक टेस्ट व PYQ लाइब्रेरी',
    trustBilingualTitle: 'हिंदी और अंग्रेज़ी',
    trustBilingualSub: 'तुरंत पूरी वेबसाइट भाषा बदलें',
    trustOfficialTitle: 'आधिकारिक लिंक',
    trustOfficialSub: 'सीधे RPSC व RSSB पोर्टल',

    // Exam Directory & Featured CET Card
    verifiedExamDirectory: 'सत्यापित परीक्षा निर्देशिका',
    examDirectoryTitle: 'राजस्थान RPSC एवं RSSB प्रतियोगी परीक्षाएं',
    examDirectorySub:
      'आधिकारिक तिथियां, परीक्षा पैटर्न, नेगेटिव मार्किंग नियम और सीधे पोर्टल लिंक। आगामी अघोषित चक्र स्पष्ट रूप से TBA अंकित हैं।',
    filterAllExams: 'सभी परीक्षाएं',
    searchExamPlaceholder: 'परीक्षा खोजें (RAS, APO, CET, पटवारी)...',
    noMatchingExams: 'कोई मेल खाने वाली परीक्षा नहीं मिली',
    noMatchingExamsSub: 'कृपया खोज शब्द हटाएं या "सभी परीक्षाएं" चुनें।',
    examDates: 'परीक्षा तिथियां',
    patternMarks: 'पैटर्न एवं अंक',
    viewSyllabusBtn: 'सिलेबस व पैटर्न देखें',
    freeTestBtn: 'फ्री टेस्ट',
    officialWebsite: 'आधिकारिक वेबसाइट',

    priorityBadge: '#1 प्राथमिकता परीक्षा',
    lastVerified: 'अंतिम सत्यापन',
    liveCountdownTitle: '16 जनवरी 2027 तक लाइव काउंटडाउन',
    examWindowStarted: 'परीक्षा समय शुरू',
    days: 'दिन',
    hours: 'घंटे',
    mins: 'मिनट',
    secs: 'सेकंड',
    questionsLabel: 'कुल प्रश्न',
    totalMarksLabel: 'कुल अंक',
    durationLabel: 'समय अवधि',
    negativeLabel: 'नेगेटिव मार्किंग',
    fifthOptionAlertTitle: '5वां विकल्प (E) अनिवार्य:',
    fifthOptionAlertBody:
      'OMR जांच के लिए +10 अतिरिक्त मिनट। 10% से अधिक प्रश्न खाली छोड़ने पर अयोग्यता।',
    readMoreCetBtn: 'विस्तार से पढ़ें: शिफ्ट, सिलेबस और 28-दिन की रणनीति',
    startFreeOmrBtn: 'निःशुल्क OMR मॉक शुरू करें',
    activeWorkspaceBtn: 'सक्रिय परीक्षा कार्यक्षेत्र',
    focusExamBtn: 'इस परीक्षा पर फोकस करें',
    rssbPortal: 'RSSB पोर्टल',

    // Current Affairs & Mock Teaser & Pricing
    caEyebrow: 'राजस्थान समसामयिकी एवं अध्ययन सार',
    caTitle: 'आज के राजस्थान करेंट अफेयर्स',
    caSub:
      'पूरा द्विभाषी लेख पढ़ने के लिए "और पढ़ें" पर क्लिक करें। एडमिन पैनल से लाइव अपडेट जोड़ें।',
    readMore: 'और पढ़ें',
    mockTeaserEyebrow: 'अभ्यास झलक',
    mockTeaserTitle: 'निःशुल्क मॉक टेस्ट और PYQs',
    pricingEyebrow: 'सरल प्लान',
    pricingTitle: 'अपनी तैयारी का प्लान चुनें',
    pricingSub: 'सैंपल द्विभाषी मॉक टेस्ट के साथ निःशुल्क शुरू करें और कभी भी अपग्रेड करें।',

    // Auth Modal (Login & 9-Field Signup)
    accountSuffix: 'खाता',
    tabRegister: 'निःशुल्क पंजीकरण',
    tabLogin: 'लॉगिन',
    fullNameLabel: 'पूरा नाम *',
    fullNamePlaceholder: 'जैसे: प्रिया राठौड़',
    phoneLabel: 'मोबाइल नंबर (10 अंक) *',
    phonePlaceholder: 'जैसे: 9876543210',
    emailLabel: 'ईमेल पता *',
    emailPlaceholder: 'aspirant@rajasthan.in',
    genderLabel: 'लिंग *',
    genderMale: 'पुरुष',
    genderFemale: 'महिला',
    genderOther: 'अन्य',
    locationLabel: 'शहर / जिला / स्थान (कहाँ से हैं) *',
    locationPlaceholder: 'जैसे: जयपुर, सीकर, बाड़मेर, कोटा...',
    ageLabel: 'आयु (15–60) *',
    agePlaceholder: 'जैसे: 22',
    targetYearLabel: 'लक्ष्य वर्ष *',
    targetExamsLabel: 'लक्ष्य परीक्षा चुनें — केवल लाइव परीक्षाएं (अधिकतम 2) *',
    maxTwoExamsMsg: 'Max 2 exams allowed / अधिकतम 2 परीक्षाएं चुन सकते हैं',
    noLiveExamsMsg: 'वर्तमान में एडमिन द्वारा कोई परीक्षा लाइव नहीं है।',
    selectedCountLabel: 'चयनित',
    passwordLabel: 'पासवर्ड *',
    passwordPlaceholder: 'न्यूनतम 6 अक्षर',
    showPassword: 'पासवर्ड दिखाएं',
    hidePassword: 'पासवर्ड छुपाएं',
    workspaceModeLabel: 'सक्रिय परीक्षा मोड',
    createAccountBtn: 'निःशुल्क खाता बनाएं और आगे बढ़ें',
    creatingAccountBtn: 'खाता बन रहा है...',
    signingInBtn: 'लॉगिन हो रहा है...',
    errInvalidName: 'कृपया अपना पूरा नाम दर्ज करें।',
    errInvalidPhone: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    errInvalidEmail: 'कृपया सही ईमेल पता दर्ज करें।',
    errInvalidLocation: 'कृपया अपना शहर, जिला या स्थान लिखें।',
    errInvalidAge: 'आयु 15 से 60 वर्ष के बीच होनी चाहिए।',
    errNoExamSelected: 'कृपया कम से कम 1 लाइव परीक्षा चुनें (अधिकतम 2)।',
    errMaxTwoExams: 'Max 2 exams allowed / अधिकतम 2 परीक्षाएं चुन सकते हैं',
    errInvalidPassword: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',

    // Student Dashboard
    greetingNamaste: 'नमस्ते',
    aspirantProfile: 'अभ्यर्थी प्रोफ़ाइल',
    tabOverview: 'डैशबोर्ड सारांश',
    tabExams: 'RPSC व RSSB परीक्षाएं',
    tabTests: 'मॉक टेस्ट व PYQs',
    tabCurrentAffairs: 'करेंट अफेयर्स',
    tabLeaderboard: 'लीडरबोर्ड',
    tabDoubtSolver: 'AI डाउट सॉल्वर',
    tabErrorNotebook: 'त्रुटि नोटबुक',
    tabWallet: 'खाता / वॉलेट',
    tabPricing: 'प्लान व शुल्क',
    shortHome: 'होम',
    shortExams: 'परीक्षा',
    shortTests: 'टेस्ट',
    shortAffairs: 'अफेयर्स',
    shortRanks: 'रैंक',
    shortDoubts: 'डाउट',
    shortMistakes: 'गलतियाँ',
    shortWallet: 'वॉलेट',
    shortPlan: 'प्लान',
    statTestsTaken: 'दिए गए टेस्ट',
    statAvgScore: 'औसत स्कोर',
    statRank: 'परीक्षा रैंक',
    statStreak: 'अध्ययन स्ट्रीक',
    allSets: 'सभी सेट',
    fullMocks: 'पूर्ण मॉक',
    sectional: 'विषयवार',
    remedial: 'सुधार ड्रिल',
    pyqs: 'PYQs',
    startMockTest: 'OMR मॉक टेस्ट शुरू करें',
    startCbtTest: 'ऑनलाइन CBT टेस्ट शुरू करें',
    askAiMentor: 'AI मेंटर से पूछें',
    viewAll: 'सभी देखें',

    // Checkout Modal
    checkoutTitle: 'चेकआउट',
    orderConfirmation: 'ऑर्डर पुष्टि',
    secureUpgrade: 'सुरक्षित प्लान अपग्रेड',
    promoLabel: 'प्रोमो / क्रिएटर कूपन कोड',
    promoPlaceholder: 'कूपन कोड दर्ज करें',
    walletBalanceLabel: 'स्टूडेंट वॉलेट बैलेंस उपयोग करें',
    availableLabel: 'उपलब्ध',
    emptyLabel: 'खाली',
    originalPrice: 'मूल प्लान मूल्य',
    couponDiscount: 'कूपन छूट',
    walletApplied: 'वॉलेट बैलेंस लागू',
    finalPayable: 'कुल देय राशि',
    payWithRazorpay: 'Razorpay से भुगतान करें',
    confirmZeroPay: '₹0 में प्लान सक्रिय करें',
    processingPayment: 'प्रोसेस हो रहा है...',
    orderSavedFallback: 'ऑर्डर सहेजा गया (लाइव Razorpay भुगतान शेष)',
    orderActivated: 'सफलतापूर्वक सक्रिय हुआ',
    receiptRef: 'रसीद संदर्भ संख्या',
    idempotencyKeyLabel: 'आइडम्पोटेंसी कुंजी',
    finalAmountLabel: 'अंतिम राशि',

    // Read More / Syllabus Modal
    modalOverview: 'सारांश और तिथियां',
    modalPattern: 'पैटर्न और OMR नियम',
    modalSyllabus: 'सिलेबस और वेटेज',
    modalRecruitments: 'संबंधित भर्तियां',
    modalRoadmap: '28-दिन की रणनीति',
    modalOfficialPortal: 'आधिकारिक पोर्टल',
    modalStartFreeMock: 'निःशुल्क मॉक शुरू करें',
    shortOverview: 'सारांश',
    shortOmr: 'OMR नियम',
    shortSyllabus: 'सिलेबस',
    shortPosts: 'भर्तियां',
    shortRoadmap: 'रोडमैप',
  },
} as const;

interface LanguageContextValue {
  lang: LanguageMode;
  isHi: boolean;
  setLang: (next: LanguageMode) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
  showFirstVisitModal: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageMode>('en');
  const [showFirstVisitModal, setShowFirstVisitModal] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hi') {
        setLangState(saved);
        setShowFirstVisitModal(false);
        document.documentElement.lang = saved;
      } else {
        setShowFirstVisitModal(true);
      }
    } catch {
      setShowFirstVisitModal(false);
    }
  }, []);

  const setLang = useCallback((next: LanguageMode) => {
    setLangState(next);
    setShowFirstVisitModal(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'hi' : 'en');
  }, [lang, setLang]);

  const t = useCallback(
    (key: TranslationKey) => {
      return DICTIONARY[lang][key] ?? DICTIONARY.en[key] ?? key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isHi: lang === 'hi',
        setLang,
        toggleLang,
        t,
        showFirstVisitModal,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

const STATUS_HI_MAP: Record<string, string> = {
  upcoming: 'आगामी',
  completed: 'संपन्न',
  tba: 'घोषणा शेष (TBA)',
  'exam scheduled': 'परीक्षा तिथि घोषित',
  scheduled: 'निर्धारित',
  active: 'सक्रिय',
  pending: 'लंबित',
  paid: 'भुगतान पूर्ण',
  failed: 'असफल',
  refunded: 'वापसी पूर्ण',
  credit: 'क्रेडिट',
  debit: 'डेबिट',
  void: 'रद्द',
  easy: 'आसान',
  moderate: 'मध्यम',
  hard: 'कठिन',
  high: 'उच्च प्राथमिकता',
  medium: 'मध्यम',
  'medium-high': 'मध्यम-उच्च',
  scoring: 'स्कोरिंग',
  all: 'सभी',
  'all exams': 'सभी परीक्षाएं',
  'live': 'लाइव',
  'published': 'प्रकाशित',
  'draft': 'ड्राफ्ट',
  'reviewing': 'समीक्षाधीन',
  'open': 'खुला',
  'closed': 'बंद',
};

export function localizeStatus(value: string | undefined, isHi: boolean): string {
  if (!value) return '';
  if (!isHi) return value;
  const key = value.trim().toLowerCase();
  if (STATUS_HI_MAP[key]) return STATUS_HI_MAP[key];
  return localizeCommonText(value, true);
}

const CATEGORY_HI_MAP: Record<string, string> = {
  all: 'सभी',
  'state infrastructure': 'राज्य अवसंरचना',
  'economy & energy': 'अर्थव्यवस्था एवं ऊर्जा',
  'culture & heritage': 'कला, संस्कृति एवं विरासत',
  'polity & governance': 'राजव्यवस्था एवं शासन',
  'science & tech': 'विज्ञान एवं प्रौद्योगिकी',
  'sports & awards': 'खेल एवं पुरस्कार',
  'education & exams': 'शिक्षा एवं परीक्षाएं',
  agriculture: 'कृषि एवं पशुपालन',
  schemes: 'सरकारी योजनाएं',
  geography: 'भूगोल एवं पर्यावरण',
  'rajasthan gk': 'राजस्थान सामान्य ज्ञान',
  history: 'इतिहास',
  polity: 'राजव्यवस्था',
  economy: 'अर्थव्यवस्था',
  'current affairs': 'समसामयिकी',
  'graduate': 'स्नातक स्तर',
  '12th level': '12वीं स्तर',
  'administrative': 'प्रशासनिक सेवा',
  'teaching': 'शिक्षण भर्ती',
  'law': 'विधि / कानून',
  'technical': 'तकनीकी भर्ती',
  'clerical': 'लिपिक भर्ती',
  'police': 'पुलिस भर्ती',
};

export function localizeCategory(value: string | undefined, isHi: boolean): string {
  if (!value) return '';
  if (!isHi) return value;
  const mapped = CATEGORY_HI_MAP[value.trim().toLowerCase()];
  return mapped || value;
}

export function localizeCommonText(value: string | undefined, isHi: boolean): string {
  if (!value || !isHi) return value || '';
  return value
    .replace(/\bSample Brief\b/gi, 'सैंपल संक्षेप')
    .replace(/\bSample UI\b/gi, 'सैंपल UI')
    .replace(/\bmin read\b/gi, 'मिनट पठन')
    .replace(/\bmins\b/gi, 'मिनट')
    .replace(/\bmin\b/gi, 'मिनट')
    .replace(/\bJanuary\b/gi, 'जनवरी')
    .replace(/\bFebruary\b/gi, 'फरवरी')
    .replace(/\bMarch\b/gi, 'मार्च')
    .replace(/\bApril\b/gi, 'अप्रैल')
    .replace(/\bJune\b/gi, 'जून')
    .replace(/\bJuly\b/gi, 'जुलाई')
    .replace(/\bAugust\b/gi, 'अगस्त')
    .replace(/\bSeptember\b/gi, 'सितंबर')
    .replace(/\bOctober\b/gi, 'अक्टूबर')
    .replace(/\bNovember\b/gi, 'नवंबर')
    .replace(/\bDecember\b/gi, 'दिसंबर')
    .replace(/\bJan\b/g, 'जनवरी')
    .replace(/\bFeb\b/g, 'फरवरी')
    .replace(/\bMar\b/g, 'मार्च')
    .replace(/\bApr\b/g, 'अप्रैल')
    .replace(/\bMay\b/g, 'मई')
    .replace(/\bJun\b/g, 'जून')
    .replace(/\bJul\b/g, 'जुलाई')
    .replace(/\bAug\b/g, 'अगस्त')
    .replace(/\bSep\b/g, 'सितंबर')
    .replace(/\bSept\b/g, 'सितंबर')
    .replace(/\bOct\b/g, 'अक्टूबर')
    .replace(/\bNov\b/g, 'नवंबर')
    .replace(/\bDec\b/g, 'दिसंबर')
    .replace(/\bShifts\b/gi, 'शिफ्ट')
    .replace(/\bShift\b/gi, 'शिफ्ट')
    .replace(/\bUpcoming\b/gi, 'आगामी')
    .replace(/\bExam Scheduled\b/gi, 'परीक्षा तिथि घोषित')
    .replace(/\bCompleted\b/gi, 'संपन्न')
    .replace(/\b1 Year\b/gi, '1 वर्ष')
    .replace(/\bYears\b/gi, 'वर्ष')
    .replace(/\bYear\b/gi, 'वर्ष')
    .replace(/\bAdmit Card\b/gi, 'प्रवेश पत्र')
    .replace(/\bAnswer Key\b/gi, 'उत्तर कुंजी')
    .replace(/\bResult\b/gi, 'परिणाम')
    .replace(/\bOffline OMR-Based MCQ\b/gi, 'ऑफ़लाइन OMR-आधारित MCQ')
    .replace(/\bOffline OMR MCQ\b/gi, 'ऑफ़लाइन OMR MCQ')
    .replace(/\bOnline CBT\b/gi, 'ऑनलाइन CBT')
    .replace(/\bQuestions\b/gi, 'प्रश्न')
    .replace(/\bMarks\b/gi, 'अंक')
    .replace(/\bNegative Marking\b/gi, 'नेगेटिव मार्किंग')
    .replace(/\bMandatory\b/gi, 'अनिवार्य')
    .replace(/\bGraduation \(Snatak\) or equivalent\b/gi, 'स्नातक या समकक्ष')
    .replace(/\bPer Official Notification\b/gi, 'आधिकारिक विज्ञप्ति के अनुसार')
    .replace(/\bAs notified by Board\b/gi, 'बोर्ड द्वारा अधिसूचित');
}

export function localizePlanTierLabel(plan: 'free' | 'single' | 'bundle', isHi: boolean): string {
  if (!isHi) {
    if (plan === 'bundle') return 'All Exams Plan';
    if (plan === 'single') return 'Single Exam Plan';
    return 'Free Plan';
  }
  if (plan === 'bundle') return 'सभी परीक्षा प्लान';
  if (plan === 'single') return 'एकल परीक्षा प्लान';
  return 'निःशुल्क प्लान';
}

export function localizePlan(plan: PricingPlan, isHi: boolean): PricingPlan {
  if (!isHi) return plan;

  const isDefaultFree = plan.id === 'free' && plan.name === 'Free Tier';
  const isDefaultSingle = plan.id === 'single' && plan.name === 'Single Exam Access';
  const isDefaultBundle = plan.id === 'bundle' && plan.name === 'All Exams Bundle';

  if (isDefaultFree) {
    return {
      ...plan,
      name: 'निःशुल्क प्लान',
      audience: 'राजस्थान परीक्षाओं की तैयारी शुरू करने के लिए',
      cadence: 'हमेशा निःशुल्क',
      description: 'सैंपल द्विभाषी मॉक टेस्ट, विगत प्रश्नपत्र झलक और दैनिक राजस्थान करेंट अफेयर्स प्राप्त करें।',
      highlights: [
        'निःशुल्क द्विभाषी सैंपल मॉक टेस्ट',
        'आधिकारिक PYQ अभ्यास प्रश्नपत्र झलक',
        'दैनिक राजस्थान करेंट अफेयर्स सारांश',
        'लाइव CBT स्कोर व समाधान समीक्षा',
      ],
      ctaLabel: 'निःशुल्क शुरू करें',
    };
  }

  if (isDefaultSingle) {
    return {
      ...plan,
      name: 'एकल परीक्षा एक्सेस',
      audience: 'किसी 1 परीक्षा पर केंद्रित अभ्यर्थियों के लिए',
      cadence: 'एडमिन से परिवर्तनीय',
      description: 'एक लक्ष्य परीक्षा के लिए संपूर्ण टेस्ट सीरीज़, हल सहित PYQ संग्रह, सिलेबस ट्रैकर और AI डाउट सॉल्वर।',
      highlights: [
        '1 परीक्षा के लिए संपूर्ण द्विभाषी टेस्ट सीरीज़',
        'हल सहित RPSC / RSSB PYQ संग्रह',
        'AI डाउट सॉल्वर (हिंदी व अंग्रेज़ी)',
        'संरचित सिलेबस एवं PDF नोट्स',
      ],
      ctaLabel: 'एकल परीक्षा चुनें',
    };
  }

  if (isDefaultBundle) {
    return {
      ...plan,
      name: 'सभी परीक्षा बंडल',
      audience: 'एक से अधिक राजस्थान परीक्षा देने वाले अभ्यर्थियों के लिए',
      cadence: 'एडमिन से परिवर्तनीय',
      description: 'सभी RPSC और RSSB/RSMSSB परीक्षा श्रेणियों, टेस्ट सीरीज़ और अध्ययन सामग्री तक पूर्ण पहुँच।',
      highlights: [
        'सभी 15+ RPSC व RSSB परीक्षा श्रेणियां',
        'संपूर्ण हल सहित PYQ संग्रह',
        'द्विभाषी AI डाउट सॉल्वर',
        'सभी सिलेबस संग्रह एवं करेंट अफेयर्स सार',
      ],
      ctaLabel: 'सभी परीक्षाएं अनलॉक करें',
    };
  }

  return {
    ...plan,
    cadence: plan.cadence === 'Editable in Admin' ? 'एडमिन से परिवर्तनीय' : plan.cadence,
  };
}

export function localizeSiteText(
  value: string,
  field: 'tagline' | 'heroHeadline' | 'heroSubheadline' | 'footerAbout' | 'copyright' | 'officeAddress',
  isHi: boolean
): string {
  if (!isHi) return value;
  switch (field) {
    case 'tagline':
      return value === 'Rajasthan ke Har Sarkari Exam ki Taiyari, Ek Hi Jagah'
        ? 'राजस्थान के हर सरकारी एग्जाम की तैयारी, एक ही जगह'
        : value;
    case 'heroHeadline':
      return value === 'Rajasthan ke Har Sarkari Exam ki Taiyari, Ek Hi Jagah'
        ? 'राजस्थान के हर सरकारी एग्जाम की तैयारी, एक ही जगह'
        : value;
    case 'heroSubheadline':
      return value.startsWith('Verified RPSC & RSSB exam schedules')
        ? 'सत्यापित RPSC व RSSB परीक्षा कार्यक्रम, हिंदी व अंग्रेज़ी OMR / CBT मॉक टेस्ट, PYQ संग्रह, दैनिक राज्य समसामयिकी और AI डाउट सॉल्वर — राजस्थान के अभ्यर्थियों के लिए समर्पित।'
        : value;
    case 'footerAbout':
      return value.startsWith('Dedicated Rajasthan competitive exam preparation portal')
        ? 'RPSC एवं RSSB / RSMSSB अभ्यर्थियों के लिए समर्पित राजस्थान प्रतियोगी परीक्षा तैयारी पोर्टल।'
        : value;
    case 'copyright':
      return value.replace('All rights reserved.', 'सर्वाधिकार सुरक्षित।');
    case 'officeAddress':
      return value.includes('Update full address & PIN in Admin Settings')
        ? 'जयपुर, राजस्थान (एडमिन सेटिंग्स में पूरा पता व पिन अपडेट करें)'
        : value;
    default:
      return value;
  }
}

export function localizeBanner(banner: BannerItem, isHi: boolean): BannerItem {
  if (!isHi) return banner;
  if (banner.id === 'bn-1' && banner.title.includes('Official RPSC & RSSB 2026')) {
    return {
      ...banner,
      title: 'आधिकारिक RPSC एवं RSSB 2026–27 परीक्षा कैलेंडर अपडेटेड',
      subtitle: 'RAS मेन्स (1–2 मई 2027) व APO मेन्स (27 दिसंबर 2026) कार्यक्रम लाइव। कभी भी पोर्टल सत्यापित करें।',
      ctaText: 'सैंपल CBT आज़माएं',
    };
  }
  return banner;
}

/** Compact EN | हि switcher pill for top navbars & headers */
export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className={`inline-flex items-center p-0.5 rounded-full border border-[#FED7AA] bg-[#FFFBEB] shrink-0 ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2 py-1 text-[11px] font-bold rounded-full transition-colors cursor-pointer leading-none ${
          lang === 'en'
            ? 'bg-[#C2410C] text-white shadow-xs'
            : 'text-[#7C2D12] hover:bg-[#FEF3C7]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        className={`px-2 py-1 text-[11px] font-bold rounded-full transition-colors cursor-pointer leading-none ${
          lang === 'hi'
            ? 'bg-[#C2410C] text-white shadow-xs'
            : 'text-[#7C2D12] hover:bg-[#FEF3C7]'
        }`}
      >
        हि
      </button>
    </div>
  );
};

/** First-visit Royal Rajasthan themed Language Selection Modal */
export const LanguageSelectionModal: React.FC<{ siteName?: string }> = ({
  siteName = 'MaruLakshya',
}) => {
  const { showFirstVisitModal, setLang, t } = useLanguage();

  if (!showFirstVisitModal) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#29150B]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-selection-title"
    >
      <div className="w-full max-w-md rounded-3xl border-2 border-[#D97706] bg-[#FFFBEB] shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-[#7C2D12] via-[#9A3412] to-[#C2410C] px-6 py-6 text-center text-[#FFFBEB] space-y-2">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#D97706] text-[#29150B] flex items-center justify-center shadow-md">
            <Globe className="w-6 h-6" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#FDE68A]">
            {siteName} • Rajasthan Exams Portal
          </p>
          <h2 id="lang-selection-title" className="text-xl font-extrabold leading-snug text-white">
            {t('langModalTitle')}
          </h2>
        </div>

        <div className="p-6 space-y-3.5">
          <button
            type="button"
            onClick={() => setLang('en')}
            className="w-full p-4 rounded-2xl border-2 border-[#FED7AA] hover:border-[#C2410C] bg-white hover:bg-[#FEF3C7]/40 transition-all text-left flex items-center justify-between gap-4 shadow-xs cursor-pointer group"
          >
            <div>
              <p className="text-lg font-extrabold text-[#7C2D12] group-hover:text-[#C2410C]">
                English
              </p>
              <p className="text-xs text-[#5C3A28] mt-0.5">{t('langEnDesc')}</p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-[#C2410C] text-white text-xs font-bold shrink-0">
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={() => setLang('hi')}
            className="w-full p-4 rounded-2xl border-2 border-[#FED7AA] hover:border-[#C2410C] bg-white hover:bg-[#FEF3C7]/40 transition-all text-left flex items-center justify-between gap-4 shadow-xs cursor-pointer group"
          >
            <div>
              <p className="text-lg font-extrabold text-[#7C2D12] group-hover:text-[#C2410C]">
                हिंदी (Hindi)
              </p>
              <p className="text-xs text-[#5C3A28] mt-0.5">{t('langHiDesc')}</p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-[#7C2D12] text-[#FFFBEB] text-xs font-bold shrink-0">
              हि
            </span>
          </button>

          <p className="text-[11px] text-center text-[#7C2D12]/80 pt-1 leading-relaxed">
            {t('langModalSubtitle')}
          </p>
        </div>
      </div>
    </div>
  );
};

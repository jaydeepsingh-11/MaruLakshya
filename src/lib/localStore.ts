export const STORAGE_KEYS = {
  EXAMS: 'marulakshya_store_exams_v2',
  MOCK_TESTS: 'marulakshya_store_mock_tests_v2',
  QUESTIONS: 'marulakshya_store_questions_v2',
  CURRENT_AFFAIRS: 'marulakshya_store_current_affairs_v2',
  PLANS: 'marulakshya_store_plans_v2',
  COUPONS: 'marulakshya_store_coupons_v2',
  BANNERS: 'marulakshya_store_banners_v2',
  TICKETS: 'marulakshya_store_tickets_v2',
  CAMPAIGNS: 'marulakshya_store_campaigns_v2',
  AUDITS: 'marulakshya_store_audits_v2',
  CONTENT_REGISTER: 'marulakshya_store_register_v2',
  REFERRALS: 'marulakshya_store_referrals_v2',
  EMAILS: 'marulakshya_store_emails_v2',
  SITE_SETTINGS: 'marulakshya_store_site_settings_v2',
  ATTEMPTS: 'marulakshya_store_attempts_v2',
  WATCHLISTS: 'marulakshya_watchlists',
} as const;

export function loadLocalState<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    if (Array.isArray(fallback)) {
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
    }
    if (parsed && typeof parsed === 'object') {
      return { ...fallback, ...parsed };
    }
    return parsed ?? fallback;
  } catch (err) {
    console.warn(`[LocalStore] Failed reading ${key}:`, err);
    return fallback;
  }
}

export function loadLocalArrayStrict<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch (err) {
    console.warn(`[LocalStore] Failed reading array ${key}:`, err);
    return fallback;
  }
}

export function saveLocalState<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`[LocalStore] Failed writing ${key}:`, err);
    return false;
  }
}

export function hasLocalOverride(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

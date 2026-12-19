import { CetMcq } from '../data/cetStudy';

export function normalizeQuestionText(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[^\w\u0900-\u097F\s]/g, '') // Keep alphanumeric, Devanagari, and whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

export function deduplicateQuestions(questions: CetMcq[]): CetMcq[] {
  if (!Array.isArray(questions)) return [];
  const seenIds = new Set<string>();
  const seenStems = new Set<string>();
  const result: CetMcq[] = [];

  for (const q of questions) {
    if (!q || !q.id) continue;
    if (seenIds.has(q.id)) continue;

    const stemHi = normalizeQuestionText(q.questionHi);
    const stemEn = normalizeQuestionText(q.questionEn);
    const key = stemHi || stemEn;

    if (key && seenStems.has(key)) {
      continue;
    }

    seenIds.add(q.id);
    if (key) {
      seenStems.add(key);
    }
    result.push(q);
  }

  return result;
}

export function fisherYatesShuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SEEN_STORAGE_PREFIX = 'marulakshya_cet_seen_q_ch_';

export function getSeenQuestionIds(chapterId: number | string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`${SEEN_STORAGE_PREFIX}${chapterId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSeenQuestionIds(chapterId: number | string, ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${SEEN_STORAGE_PREFIX}${chapterId}`, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function resetSeenQuestionHistory(chapterId: number | string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${SEEN_STORAGE_PREFIX}${chapterId}`);
  } catch {
    // Ignore
  }
}

export function selectCustomTestQuestions(
  pool: CetMcq[],
  requestedCount: number,
  chapterId: number | string,
  pyqOnly: boolean = false
): CetMcq[] {
  const cleanPool = deduplicateQuestions(pool);
  const filtered = pyqOnly ? cleanPool.filter((m) => Boolean(m.pyqBadge)) : cleanPool;
  if (filtered.length === 0) return [];

  const seenIds = new Set(getSeenQuestionIds(chapterId));

  // Prioritize unseen questions
  const unseen = filtered.filter((m) => !seenIds.has(m.id));
  const seen = filtered.filter((m) => seenIds.has(m.id));

  const shuffledUnseen = fisherYatesShuffle(unseen);
  const shuffledSeen = fisherYatesShuffle(seen);

  const combined = [...shuffledUnseen, ...shuffledSeen];
  const takeCount = requestedCount === -1 ? combined.length : Math.min(requestedCount, combined.length);
  const selected = combined.slice(0, takeCount);

  // Record newly seen
  const newlySeen = new Set([...seenIds, ...selected.map((m) => m.id)]);
  saveSeenQuestionIds(chapterId, Array.from(newlySeen));

  return selected;
}

import { CetProgressState, CetQuizScoreRecord } from '../data/cetStudy/types';

const STORAGE_KEY = 'marulakshya_cet_2026_progress_v1';

export const DEFAULT_CET_PROGRESS: CetProgressState = {
  completedChapterIds: [],
  bookmarkedMcqIds: [],
  quizScores: [],
  lastReadChapterId: 1,
  updatedAt: new Date().toISOString(),
};

export function loadCetProgress(): CetProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CET_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<CetProgressState>;
    return {
      completedChapterIds: Array.isArray(parsed.completedChapterIds)
        ? parsed.completedChapterIds.filter((n) => typeof n === 'number')
        : [],
      bookmarkedMcqIds: Array.isArray(parsed.bookmarkedMcqIds)
        ? parsed.bookmarkedMcqIds.filter((s) => typeof s === 'string')
        : [],
      quizScores: Array.isArray(parsed.quizScores) ? parsed.quizScores.slice(0, 50) : [],
      lastReadChapterId:
        typeof parsed.lastReadChapterId === 'number' ? parsed.lastReadChapterId : 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return { ...DEFAULT_CET_PROGRESS };
  }
}

export function saveCetProgress(state: CetProgressState): CetProgressState {
  const next: CetProgressState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function toggleChapterComplete(
  prev: CetProgressState,
  chapterId: number
): CetProgressState {
  const exists = prev.completedChapterIds.includes(chapterId);
  const completedChapterIds = exists
    ? prev.completedChapterIds.filter((id) => id !== chapterId)
    : [...prev.completedChapterIds, chapterId].sort((a, b) => a - b);
  return saveCetProgress({ ...prev, completedChapterIds });
}

export function toggleMcqBookmark(
  prev: CetProgressState,
  mcqId: string
): CetProgressState {
  const exists = prev.bookmarkedMcqIds.includes(mcqId);
  const bookmarkedMcqIds = exists
    ? prev.bookmarkedMcqIds.filter((id) => id !== mcqId)
    : [mcqId, ...prev.bookmarkedMcqIds];
  return saveCetProgress({ ...prev, bookmarkedMcqIds });
}

export function recordCetQuizScore(
  prev: CetProgressState,
  score: CetQuizScoreRecord
): CetProgressState {
  const quizScores = [score, ...prev.quizScores].slice(0, 50);
  return saveCetProgress({ ...prev, quizScores });
}

export function setLastReadChapter(
  prev: CetProgressState,
  chapterId: number
): CetProgressState {
  return saveCetProgress({ ...prev, lastReadChapterId: chapterId });
}

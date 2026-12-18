export type CetLangView = 'hi' | 'en' | 'both';

export interface CetRevisionTable {
  id: string;
  titleEn: string;
  titleHi: string;
  headersEn: string[];
  headersHi: string[];
  rows: {
    en: string[];
    hi: string[];
  }[];
  pyqBadge?: string;
}

export interface CetNoteBullet {
  en: string;
  hi: string;
  pyqBadge?: string;
}

export interface CetDeepSection {
  id: string;
  titleEn: string;
  titleHi: string;
  paragraphsEn: string[];
  paragraphsHi: string[];
  facts?: CetNoteBullet[];
  tables?: CetRevisionTable[];
}

export interface CetExamTrap {
  trapEn: string;
  trapHi: string;
  factEn: string;
  factHi: string;
}

export interface CetPart {
  id: string;
  partLabelEn: string;
  partLabelHi: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  keyPoints: CetNoteBullet[];
  tables: CetRevisionTable[];
}

/**
 * Every Rajasthan CET (Graduate Level) 2026 MCQ strictly follows the 5-option OMR rule:
 * options 0..3 = (A)-(D), option 4 = (E) Anuttarit Prashna / Unattempted
 */
export interface CetMcq {
  id: string;
  chapterId: number;
  partId: string;
  questionEn: string;
  questionHi: string;
  optionsEn: [string, string, string, string, string];
  optionsHi: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationEn: string;
  explanationHi: string;
  pyqBadge?: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
}

export interface CetChapterDeepData {
  chapterId: number;
  deepSections: CetDeepSection[];
  examTraps: CetExamTrap[];
  verifiedSources: string[];
  lastVerifiedDate: string;
}

export interface CetChapter {
  id: number;
  code: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  weightageEn: string;
  weightageHi: string;
  priority: 'High' | 'Medium-High' | 'Medium' | 'Scoring';
  overviewEn: string;
  overviewHi: string;
  expectedMcqCount: number;
  parts: CetPart[];
  mcqs: CetMcq[];
  deepSections?: CetDeepSection[];
  examTraps?: CetExamTrap[];
  verifiedSources?: string[];
  lastVerifiedDate?: string;
}

export interface CetQuizScoreRecord {
  id: string;
  chapterId: number | 'all' | 'pyq' | 'bookmarks';
  mode: 'practice' | 'exam';
  scoreMarks: number;
  totalMarks: number;
  correct: number;
  wrong: number;
  unattemptedE: number;
  blankUnmarked: number;
  accuracyPercent: number;
  disqualifiedByBlankRule: boolean;
  completedAt: string;
}

/**
 * Client-side progress schema designed for 1:1 future sync with Supabase tables
 * (`cet_chapter_progress`, `cet_bookmarks`, `cet_quiz_attempts`).
 */
export interface CetProgressState {
  completedChapterIds: number[];
  bookmarkedMcqIds: string[];
  quizScores: CetQuizScoreRecord[];
  lastReadChapterId: number;
  updatedAt: string;
}

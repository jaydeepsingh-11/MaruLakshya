import { MockTestItem, QuestionItem } from '../types';
import { CET_CHAPTERS, CetMcq } from './cetStudy';
import { deduplicateQuestions } from '../lib/cetDeduplicate';

const CHAPTER_SUBJECT_MAP: Record<number, string> = {
  1: 'Rajasthan & India History, Art & Culture',
  2: 'Geography of India & Rajasthan',
  3: 'Indian Polity & Rajasthan Administration',
  4: 'Economy of India & Rajasthan',
  5: 'Science & Technology',
  6: 'Logical Reasoning & Mathematics',
  7: 'General Hindi & General English',
  8: 'Basic Computer Knowledge',
  9: 'Current Affairs',
};

function mapCetMcqToQuestionItem(m: CetMcq): QuestionItem {
  return {
    id: m.id,
    examCode: 'CET-Grad',
    subject: CHAPTER_SUBJECT_MAP[m.chapterId] || 'Rajasthan CET GK',
    languageMode: 'bilingual',
    difficulty: m.difficulty || 'Moderate',
    questionEn: m.questionEn,
    questionHi: m.questionHi,
    optionsEn: [m.optionsEn[0], m.optionsEn[1], m.optionsEn[2], m.optionsEn[3]],
    optionsHi: [m.optionsHi[0], m.optionsHi[1], m.optionsHi[2], m.optionsHi[3]],
    correctIndex: m.correctIndex,
    explanationEn: m.explanationEn,
    explanationHi: m.explanationHi,
    yearTag: m.pyqBadge || 'CET 2026 Bank',
    isSample: false,
  };
}

// Strict deduplication by ID and normalized stem across all 9 chapters
const UNIQUE_CET_MCQS: CetMcq[] = deduplicateQuestions(
  CET_CHAPTERS.flatMap((ch) => ch.mcqs)
);

export const CET_QUESTION_BANK: QuestionItem[] = UNIQUE_CET_MCQS.map(
  mapCetMcqToQuestionItem
);

// Build a balanced round-robin sequence spanning all 9 chapters
function buildBalancedSequence(mcqs: CetMcq[]): string[] {
  const byChapter = new Map<number, CetMcq[]>();
  for (const m of mcqs) {
    const arr = byChapter.get(m.chapterId) || [];
    arr.push(m);
    byChapter.set(m.chapterId, arr);
  }

  const chapterIds = Array.from(byChapter.keys()).sort((a, b) => a - b);
  const result: string[] = [];
  let round = 0;
  let added = true;

  while (added) {
    added = false;
    for (const chId of chapterIds) {
      const list = byChapter.get(chId);
      if (list && round < list.length) {
        result.push(list[round].id);
        added = true;
      }
    }
    round++;
  }

  return result;
}

const BALANCED_CET_IDS = buildBalancedSequence(UNIQUE_CET_MCQS);

// Zero-duplicate partition: Mock #01 gets exact 150 unique Qs, Mock #02 gets remaining unique Qs
export const CET_FULL_MOCK_1_IDS: string[] = BALANCED_CET_IDS.slice(0, 150);
export const CET_FULL_MOCK_2_IDS: string[] = BALANCED_CET_IDS.slice(150);

// Sectional: 50 unique Rajasthan GK / Geography / Polity / Economy questions
const RAJ_GK_POOL = UNIQUE_CET_MCQS.filter((m) => [1, 2, 3, 4].includes(m.chapterId));
export const CET_RAJ_GK_SECTIONAL_IDS: string[] = buildBalancedSequence(RAJ_GK_POOL).slice(0, 50);

// Verified PYQ Shift Sets partitioned with zero overlap across all PYQ-tagged CET bank questions
const PYQ_TAGGED_MCQS = UNIQUE_CET_MCQS.filter((m) => Boolean(m.pyqBadge));
const pyqCetCorePool: CetMcq[] = [];
const pyqPatwariVdoPool: CetMcq[] = [];
const pyqRasRssbPool: CetMcq[] = [];

for (const m of PYQ_TAGGED_MCQS) {
  const badge = m.pyqBadge || '';
  if (/^PYQ:\s*CET(\s|$)/i.test(badge)) {
    pyqCetCorePool.push(m);
  } else if (/Patwari|VDO/i.test(badge)) {
    pyqPatwariVdoPool.push(m);
  } else {
    pyqRasRssbPool.push(m);
  }
}

export const CET_PYQ_CORE_IDS: string[] = buildBalancedSequence(pyqCetCorePool);
export const CET_PYQ_PATWARI_VDO_IDS: string[] = buildBalancedSequence(pyqPatwariVdoPool);
export const CET_PYQ_RAS_RSSB_IDS: string[] = buildBalancedSequence(pyqRasRssbPool);

const LEGACY_PLACEHOLDER_TEST_IDS = new Set([
  'cet-g-mock-free-1',
  'cet-g-mock-series-2-10',
  'cet-g-sectional-raj-gk',
]);

function isLegacyPlaceholderTest(test: MockTestItem): boolean {
  if (!LEGACY_PLACEHOLDER_TEST_IDS.has(test.id)) return false;
  if (!Array.isArray(test.questionIds) || test.questionIds.length === 0) return true;
  if (test.questionIds.length <= 10 && test.questionIds.every((id) => /^q-\d+$/.test(id))) {
    return true;
  }
  return false;
}

export function mergeQuestionsWithDefaults(
  existing: QuestionItem[],
  defaults: QuestionItem[]
): QuestionItem[] {
  const seen = new Set<string>();
  const merged: QuestionItem[] = [];

  for (const q of existing) {
    if (!q?.id || seen.has(q.id)) continue;
    seen.add(q.id);
    merged.push(q);
  }

  for (const q of defaults) {
    if (!q?.id || seen.has(q.id)) continue;
    seen.add(q.id);
    merged.push(q);
  }

  return merged;
}

export function mergeMockTestsWithDefaults(
  existing: MockTestItem[],
  defaults: MockTestItem[]
): MockTestItem[] {
  const defaultById = new Map(defaults.map((t) => [t.id, t]));
  const seen = new Set<string>();
  const merged: MockTestItem[] = [];

  for (const test of existing) {
    if (!test?.id || seen.has(test.id)) continue;
    seen.add(test.id);
    const def = defaultById.get(test.id);
    if (def && isLegacyPlaceholderTest(test)) {
      merged.push({
        ...def,
        status: test.status,
        isFree: test.isFree,
      });
    } else {
      merged.push(test);
    }
  }

  for (const def of defaults) {
    if (!def?.id || seen.has(def.id)) continue;
    seen.add(def.id);
    merged.push(def);
  }

  return merged;
}

import { CHAPTER_1 } from './chapter1';
import { CHAPTER_2 } from './chapter2';
import { CHAPTER_3 } from './chapter3';
import { CHAPTER_4 } from './chapter4';
import { CHAPTER_5 } from './chapter5';
import { CHAPTER_6 } from './chapter6';
import { CHAPTER_7 } from './chapter7';
import { CHAPTER_8 } from './chapter8';
import { CHAPTER_9 } from './chapter9';
import { CH1_DEEP } from './deepNotes/ch1Deep';
import { CH2_DEEP } from './deepNotes/ch2Deep';
import { CH3_DEEP } from './deepNotes/ch3Deep';
import { CH4_DEEP } from './deepNotes/ch4Deep';
import { CH5_DEEP } from './deepNotes/ch5Deep';
import { CH6_DEEP } from './deepNotes/ch6Deep';
import { CH7_DEEP } from './deepNotes/ch7Deep';
import { CH8_DEEP } from './deepNotes/ch8Deep';
import { CH9_DEEP } from './deepNotes/ch9Deep';
import { CetChapter, CetChapterDeepData, CetMcq } from './types';

export * from './types';

const DEEP_DATA_BY_ID: Record<number, CetChapterDeepData> = {
  1: CH1_DEEP,
  2: CH2_DEEP,
  3: CH3_DEEP,
  4: CH4_DEEP,
  5: CH5_DEEP,
  6: CH6_DEEP,
  7: CH7_DEEP,
  8: CH8_DEEP,
  9: CH9_DEEP,
};

function mergeDeepData(chapter: CetChapter): CetChapter {
  const deep = DEEP_DATA_BY_ID[chapter.id];
  if (!deep) return chapter;
  return {
    ...chapter,
    deepSections: deep.deepSections,
    examTraps: deep.examTraps,
    verifiedSources: deep.verifiedSources,
    lastVerifiedDate: deep.lastVerifiedDate,
  };
}

export const CET_CHAPTERS: CetChapter[] = [
  CHAPTER_1,
  CHAPTER_2,
  CHAPTER_3,
  CHAPTER_4,
  CHAPTER_5,
  CHAPTER_6,
  CHAPTER_7,
  CHAPTER_8,
  CHAPTER_9,
].map(mergeDeepData);

export const ALL_CET_MCQS: CetMcq[] = CET_CHAPTERS.flatMap((ch) => ch.mcqs);

export const TOTAL_CET_MCQS = ALL_CET_MCQS.length;

export function getCetChapterById(id: number): CetChapter | undefined {
  return CET_CHAPTERS.find((ch) => ch.id === id);
}

import { CHAPTER_1 } from './chapter1';
import { CHAPTER_2 } from './chapter2';
import { CHAPTER_3 } from './chapter3';
import { CHAPTER_4 } from './chapter4';
import { CHAPTER_5 } from './chapter5';
import { CHAPTER_6 } from './chapter6';
import { CHAPTER_7 } from './chapter7';
import { CHAPTER_8 } from './chapter8';
import { CHAPTER_9 } from './chapter9';
import { CetChapter, CetMcq } from './types';

export * from './types';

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
];

export const ALL_CET_MCQS: CetMcq[] = CET_CHAPTERS.flatMap((ch) => ch.mcqs);

export const TOTAL_CET_MCQS = ALL_CET_MCQS.length;

export function getCetChapterById(id: number): CetChapter | undefined {
  return CET_CHAPTERS.find((ch) => ch.id === id);
}

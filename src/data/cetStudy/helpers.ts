import { CetMcq } from './types';

export const OPT_E_EN = 'Unattempted (Option E)';
export const OPT_E_HI = 'अनुत्तरित प्रश्न (विकल्प E)';

export function mcq(
  id: string,
  chapterId: number,
  partId: string,
  questionEn: string,
  questionHi: string,
  optsEn: [string, string, string, string],
  optsHi: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanationEn: string,
  explanationHi: string,
  opts?: { pyqBadge?: string; difficulty?: 'Easy' | 'Moderate' | 'Hard' }
): CetMcq {
  return {
    id,
    chapterId,
    partId,
    questionEn,
    questionHi,
    optionsEn: [optsEn[0], optsEn[1], optsEn[2], optsEn[3], OPT_E_EN],
    optionsHi: [optsHi[0], optsHi[1], optsHi[2], optsHi[3], OPT_E_HI],
    correctIndex,
    explanationEn,
    explanationHi,
    pyqBadge: opts?.pyqBadge,
    difficulty: opts?.difficulty ?? 'Moderate',
  };
}

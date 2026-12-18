import { CetDeepSection } from '../../types';

/**
 * Chapter 6 Reference Volume 2: Clock Special Positions, Figure Counting Matrix,
 * and Alphabet Reverse-Pair Mnemonics for Rapid Coding-Decoding.
 */
export const CH6_VOL2_REASONING_SHORTCUTS: CetDeepSection[] = [
  {
    id: 'c6-vol2-clock-figures',
    titleEn: 'Clock Hand Alignments & Figure-Counting Formula Matrix',
    titleHi: 'घड़ी सुई स्थितियाँ एवं आकृति गणना सूत्र तालिका',
    paragraphsEn: [
      'Memorizing exact 12-hour and 24-hour counts for coinciding, opposite, and right-angle positions alongside grid counting formulas eliminates guesswork under exam pressure.',
    ],
    paragraphsHi: [
      'घड़ी की सुइयों के संपाती, विपरीत व समकोण होने की 12/24 घंटे की सटीक संख्याएँ तथा वर्ग/आयत/त्रिभुज गणना के सूत्र परीक्षा में समय व सटीकता दोनों बढ़ाते हैं।',
    ],
    tables: [
      {
        id: 'c6-vol2-tbl-clock-pos',
        titleEn: 'Clock Hands Relative Positions (12h vs 24h)',
        titleHi: 'घड़ी की सुइयों की सापेक्ष स्थितियाँ (12 बनाम 24 घंटे)',
        pyqBadge: 'PYQ: VDO / CET',
        headersEn: ['Relative Position', 'Angle', 'In 12 Hours', 'In 24 Hours', 'Excluded Window'],
        headersHi: ['स्थिति', 'कोण', '12 घंटे में', '24 घंटे में', 'अपवाद अंतराल'],
        rows: [
          { en: ['Coincide / Overlap', '0°', '11 times', '22 times', 'Only once in 11–1 (at 12:00)'], hi: ['संपाती (एक साथ)', '0°', '11 बार', '22 बार', '11–1 के बीच केवल 12:00 बजे'] },
          { en: ['Opposite / Straight', '180°', '11 times', '22 times', 'Only once in 5–7 (at 6:00)'], hi: ['विपरीत दिशा', '180°', '11 बार', '22 बार', '5–7 के बीच केवल 6:00 बजे'] },
          { en: ['Straight Line (0° or 180°)', '0° / 180°', '22 times', '44 times', 'Sum of coincide + opposite'], hi: ['सीधी रेखा (0° या 180°)', '0° / 180°', '22 बार', '44 बार', 'संपाती + विपरीत का योग'] },
          { en: ['Right Angle (Perpendicular)', '90°', '22 times', '44 times', 'Lost once in 2–4 & once in 8–10'], hi: ['समकोण (लंबवत)', '90°', '22 बार', '44 बार', '2–4 व 8–10 के बीच 1-1 कम'] },
        ],
      },
      {
        id: 'c6-vol2-tbl-figures',
        titleEn: 'Rapid Figure-Counting & Coding Reference',
        titleHi: 'त्वरित आकृति गणना एवं विपरीत अक्षर युग्म',
        headersEn: ['Shape / Pattern', 'Exact Formula / Mnemonic Pair', 'Example'],
        headersHi: ['आकृति / पैटर्न', 'सटीक सूत्र / युग्म', 'उदाहरण'],
        rows: [
          { en: ['Triangles in X-crossed Square', '2 × (number of smallest triangles)', '4-part square → 8 | 8-part → 16'], hi: ['क्रॉस वर्ग में त्रिभुज', '2 × (छोटे भागों की संख्या)', '4 भाग → 8 | 8 भाग → 16'] },
          { en: ['Squares in n × n Grid', '1² + 2² + … + n²', '3×3 grid → 1+4+9 = 14 squares'], hi: ['n × n ग्रिड में कुल वर्ग', '1² + 2² + … + n²', '3×3 → 14 वर्ग'] },
          { en: ['Rectangles in m × n Grid (incl. squares)', '[m(m+1)/2] × [n(n+1)/2]', '3×3 grid → 6 × 6 = 36 rectangles'], hi: ['m × n ग्रिड में कुल आयत', '[m(m+1)/2] × [n(n+1)/2]', '3×3 → 36 आयत (वर्ग सहित)'] },
          { en: ['Opposite Letters (Sum = 27)', 'A-Z, B-Y, C-X, D-W, E-V, F-U, G-T', 'AZad, BoY, CraX, DeW, EV, FU, GT'], hi: ['विपरीत अक्षर (प्रथम 7)', 'A-Z, B-Y, C-X, D-W, E-V, F-U, G-T', 'योग सदैव 27 होता है'] },
          { en: ['Opposite Letters (Next 6)', 'H-S, I-R, J-Q, K-P, L-O, M-N', 'High School, Indian Rail, JQ, KP, LO, MN'], hi: ['विपरीत अक्षर (शेष 6)', 'H-S, I-R, J-Q, K-P, L-O, M-N', 'कुल 13 विपरीत जोड़े'] },
          { en: ['Number of Days in Leap Year', '366 days = 52 weeks + 2 odd days', 'Ordinary year: 52 weeks + 1 odd day'], hi: ['अधिवर्ष में विषम दिन', '366 दिन = 52 सप्ताह + 2 विषम दिन', 'साधारण वर्ष: 1 विषम दिन'] },
        ],
      },
    ],
  },
];

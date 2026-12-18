import { CetDeepSection } from '../../types';

/**
 * Chapter 6 Reference Volume 1: Divisibility Laws, Algebraic/AP-GP/Probability Formulas,
 * and Polygon/Commercial Arithmetic Reference Tables (zero overlap with ch6Deep base tables).
 */
export const CH6_VOL1_ARITHMETIC_GEOMETRY: CetDeepSection[] = [
  {
    id: 'c6-vol1-divisibility-algebra',
    titleEn: 'Divisibility Rules (2–12), Algebraic Identities & Sequences',
    titleHi: 'विभाज्यता नियम (2–12), बीजगणितीय सर्वसमिकाएँ एवं श्रेणियाँ',
    paragraphsEn: [
      'Checking divisibility rapidly and recalling classic algebraic expansions plus natural-number sum formulas eliminate long manual calculations inside the 3-hour CET OMR exam.',
    ],
    paragraphsHi: [
      'विभाज्यता नियमों की तीव्र जाँच, प्रमुख बीजगणितीय सूत्र तथा प्राकृत संख्याओं के योग सूत्र परीक्षा में लंबी गणनाओं को सेकंडों में बदल देते हैं।',
    ],
    tables: [
      {
        id: 'c6-vol1-tbl-div',
        titleEn: 'Complete Divisibility Tests (2 to 12)',
        titleHi: 'संपूर्ण विभाज्यता नियम (2 से 12 तक)',
        pyqBadge: 'PYQ: Patwari / CET',
        headersEn: ['Divisor', 'Exact Test Rule'],
        headersHi: ['भाजक', 'सटीक जाँच नियम'],
        rows: [
          { en: ['2 / 5 / 10', 'Last digit even (2) | 0 or 5 (5) | 0 (10)'], hi: ['2 / 5 / 10', 'अंतिम अंक सम (2) | 0 या 5 (5) | 0 (10)'] },
          { en: ['3 / 9', 'Sum of all digits divisible by 3 / 9'], hi: ['3 / 9', 'सभी अंकों का योग 3 / 9 से विभाज्य हो'] },
          { en: ['4 / 8', 'Last 2 digits ÷ 4 | Last 3 digits ÷ 8'], hi: ['4 / 8', 'अंतिम 2 अंक ÷ 4 | अंतिम 3 अंक ÷ 8'] },
          { en: ['6 / 12', 'Must satisfy BOTH: 2 & 3 (for 6) | 3 & 4 (for 12)'], hi: ['6 / 12', '6 हेतु: 2 व 3 दोनों | 12 हेतु: 3 व 4 दोनों से विभाज्य'] },
          { en: ['11', 'Difference of (sum of odd-place digits) and (even-place digits) is 0 or multiple of 11'], hi: ['11', 'विषम व सम स्थान के अंकों के योग का अंतर 0 या 11 का गुणज हो'] },
        ],
      },
      {
        id: 'c6-vol1-tbl-alg',
        titleEn: 'Key Algebraic Identities, Natural Sums & Polygon Formulas',
        titleHi: 'प्रमुख बीजगणित, योग एवं बहुभुज सूत्र',
        pyqBadge: 'Verified NCERT',
        headersEn: ['Concept', 'Exact Formula'],
        headersHi: ['संकल्पना', 'सटीक सूत्र'],
        rows: [
          { en: ['Sum of first n natural numbers', 'n(n + 1) / 2'], hi: ['प्रथम n प्राकृत संख्याओं का योग', 'n(n + 1) / 2'] },
          { en: ['Sum of squares of first n naturals', 'n(n + 1)(2n + 1) / 6'], hi: ['प्रथम n वर्गों का योग', 'n(n + 1)(2n + 1) / 6'] },
          { en: ['Sum of cubes of first n naturals', '[n(n + 1) / 2]²'], hi: ['प्रथम n घनों का योग', '[n(n + 1) / 2]²'] },
          { en: ['Sum of first n odd / even numbers', 'Odd: n² | Even: n(n + 1)'], hi: ['प्रथम n विषम / सम का योग', 'विषम: n² | सम: n(n + 1)'] },
          { en: ['Cubic Identities', 'a³+b³ = (a+b)(a²−ab+b²) | a³−b³ = (a−b)(a²+ab+b²)'], hi: ['घन सर्वसमिकाएँ', 'a³+b³ = (a+b)(a²−ab+b²) | a³−b³ = (a−b)(a²+ab+b²)'] },
          { en: ['Quadratic Roots (ax²+bx+c=0)', 'Sum α+β = −b/a | Product αβ = c/a'], hi: ['द्विघात समीकरण मूल', 'योग α+β = −b/a | गुणनफल αβ = c/a'] },
          { en: ['n-sided Polygon Properties', 'Interior sum = (n−2)×180° | Exterior sum = 360° | Diagonals = n(n−3)/2'], hi: ['n-भुजा बहुभुज', 'अंतःकोण योग = (n−2)×180° | बाह्य योग = 360° | विकर्ण = n(n−3)/2'] },
        ],
      },
    ],
  },
  {
    id: 'c6-vol1-commercial-formulas',
    titleEn: 'Commercial Math, Interest, Boats & Probability Reference Sheet',
    titleHi: 'व्यावसायिक गणित, ब्याज, नाव-धारा एवं प्रायिकता संदर्भ तालिका',
    paragraphsEn: [
      'A single compact revision sheet pairing Mark-up/Discount ratios, 3-year CI–SI difference, Train/Boat identities, and Permutations/Combinations shortcuts.',
    ],
    paragraphsHi: [
      'अंकित मूल्य/छूट अनुपात, 3 वर्ष का CI–SI अंतर, रेलगाड़ी/नाव-धारा तथा क्रमचय-संचय व प्रायिकता के त्वरित पुनरावलोकन हेतु एकीकृत तालिका।',
    ],
    tables: [
      {
        id: 'c6-vol1-tbl-comm',
        titleEn: 'Verified Quantitative Shortcut Formulas',
        titleHi: 'सत्यापित अंकगणितीय शॉर्टकट सूत्र',
        headersEn: ['Topic', 'Exact Formula / Rule', 'Note / Check'],
        headersHi: ['विषय', 'सटीक सूत्र / नियम', 'नोट / उदाहरण'],
        rows: [
          { en: ['False Weight Profit %', '[Error / (True − Error)] × 100', '800g for 1kg → 200/800 = 25%'], hi: ['गलत बाट लाभ %', '[त्रुटि / (सही − त्रुटि)] × 100', '1kg के स्थान पर 800g → 25% लाभ'] },
          { en: ['CI − SI (3 years)', 'P(R/100)² × (300 + R)/100', 'P=1000, R=10% → ₹31'], hi: ['CI − SI (3 वर्ष)', 'P(R/100)² × (300 + R)/100', 'P=1000, R=10% → ₹31'] },
          { en: ['Time & Work Chain Rule', '(M₁·D₁·H₁)/W₁ = (M₂·D₂·H₂)/W₂', 'Men, Days, Hours, Work'], hi: ['MDH श्रृंखला नियम', '(M₁·D₁·H₁)/W₁ = (M₂·D₂·H₂)/W₂', 'पुरुष, दिन, घंटे, कार्य'] },
          { en: ['Boats & Streams', 'B = (D+U)/2 | S = (D−U)/2', 'D = B+S, U = B−S'], hi: ['नाव एवं धारा', 'B = (D+U)/2 | S = (D−U)/2', 'D = B+S, U = B−S'] },
          { en: ['Permutation / Combination', 'nPr = n!/(n−r)! | nCr = n!/[r!(n−r)!]', 'nPr = r! × nCr'], hi: ['क्रमचय / संचय', 'nPr = n!/(n−r)! | nCr = n!/[r!(n−r)!]', 'क्रम महत्वपूर्ण = nPr'] },
          { en: ['Handshakes (n persons)', 'n(n − 1) / 2 (= nC₂)', '10 people → 45 handshakes'], hi: ['हाथ मिलाना (n व्यक्ति)', 'n(n − 1) / 2 (= nC₂)', '10 व्यक्ति → 45 बार'] },
        ],
      },
    ],
  },
];

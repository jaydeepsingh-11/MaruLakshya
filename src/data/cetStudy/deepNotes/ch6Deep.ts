import { CetChapterDeepData } from '../types';
import { CH6_BOOK_PROSE_CHAPTERS } from './ch6Volumes/bookProseChapters';
import { CH6_VOL1_ARITHMETIC_GEOMETRY } from './ch6Volumes/vol1ArithmeticGeometry';
import { CH6_VOL2_REASONING_SHORTCUTS } from './ch6Volumes/vol2ReasoningShortcuts';

export const CH6_DEEP: CetChapterDeepData = {
  chapterId: 6,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'NCERT Mathematics Class 8, 9 & 10 (Standard Proofs, Mensuration & Probability)',
    'NCERT Class 11 Mathematics — Permutations, Combinations & Progressions (AP/GP)',
    'RSSB / RPSC Official CET Graduate, VDO & Patwari Previous Year Question Patterns',
    'Quantitative Aptitude Standard Verification (R.S. Aggarwal & Official Answer Keys)',
  ],
  deepSections: [
    ...CH6_BOOK_PROSE_CHAPTERS,
    ...CH6_VOL1_ARITHMETIC_GEOMETRY,
    ...CH6_VOL2_REASONING_SHORTCUTS,
    {
      id: 'c6-deep-reasoning-rules',
      titleEn: 'Calendar Odd-Days, Cube Painting & Dice Shortcuts',
      titleHi: 'कैलेंडर (विषम दिन), घन रंगाई एवं पासा शॉर्टकट नियम',
      paragraphsEn: [
        'Non-verbal and calendar reasoning give 100% accuracy once you memorize three invariant rules: (1) Century odd days follow the 400-year cycle (100 yrs = 5 odd days, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0). (2) A painted cube cut into n × n × n smaller cubes ALWAYS has exactly 8 corner cubes with 3 painted faces. (3) In a Standard Dice, opposite faces strictly sum to 7 (1–6, 2–5, 3–4).',
      ],
      paragraphsHi: [
        'रीजनिंग के कैलेंडर, घन और पासा प्रश्न तीन अचूक नियमों से सेकंडों में हल होते हैं: (1) शताब्दी विषम दिन 400 वर्ष में 0 होते हैं (100=5, 200=3, 300=1, 400=0)। (2) n × n × n छोटे घनों में कटे रंगे हुए घन में 3 फलक रंगे घन सदैव 8 (कोने) होते हैं। (3) मानक पासे (Standard Dice) में विपरीत फलकों का योग 7 होता है।',
      ],
      tables: [
        {
          id: 'c6-deep-tbl-reasoning',
          titleEn: 'Solved Cube Painting, Calendar & Direction Rules',
          titleHi: 'घन रंगाई, कैलेंडर एवं दिशा-दूरी सूत्र तालिका',
          pyqBadge: 'Speed Tricks',
          headersEn: ['Topic', 'Exact Formula / Rule', 'Mini Solved Example'],
          headersHi: ['विषय', 'सटीक सूत्र / नियम', 'लघु हल उदाहरण'],
          rows: [
            { en: ['Cube: 3 faces painted', 'Always 8 (vertices)', 'For n = 4 (64 cubes): 8'], hi: ['घन: 3 फलक रंगे', 'सदैव 8 (कोने)', 'n = 4 (64 घन) → 8'] },
            { en: ['Cube: 2 faces painted', '12 × (n − 2) (edges)', 'For n = 4: 12 × 2 = 24'], hi: ['घन: 2 फलक रंगे', '12 × (n − 2) (किनारे)', 'n = 4 → 12 × 2 = 24'] },
            { en: ['Cube: 1 face painted', '6 × (n − 2)² (faces)', 'For n = 4: 6 × 4 = 24'], hi: ['घन: 1 फलक रंगा', '6 × (n − 2)² (फलक)', 'n = 4 → 6 × 4 = 24'] },
            { en: ['Cube: 0 faces painted', '(n − 2)³ (inner core)', 'For n = 4: 2³ = 8 (Check: 8+24+24+8=64)'], hi: ['घन: 0 फलक रंगे (रंगहीन)', '(n − 2)³ (आंतरिक घन)', 'n = 4 → 2³ = 8 (योग: 64)'] },
            { en: ['Century Year Leap Rule', 'Divisible by 400 = Leap; else Ordinary', '2000 = Leap; 1900 = NOT Leap'], hi: ['शताब्दी अधिवर्ष (Leap Year)', '400 से विभाज्य = अधिवर्ष', '2000 = लीप; 1900 = लीप नहीं'] },
            { en: ['Sunrise / Sunset Shadow', 'Morning: shadow falls West | Evening: East', 'Person facing North in morning → shadow to LEFT'], hi: ['सूर्योदय / सूर्यास्त छाया', 'सुबह: पश्चिम | शाम: पूर्व', 'सुबह उत्तर मुख → छाया बाईं ओर'] },
          ],
        },
      ],
    },
    {
      id: 'c6-deep-fraction-mensuration',
      titleEn: 'Fraction-to-% Table, Mensuration Matrix & Statistics',
      titleHi: 'भिन्न-प्रतिशत तालिका, क्षेत्रमिति सूत्र एवं सांख्यिकी',
      paragraphsEn: [
        'Fast arithmetic starts with instant fraction-to-percentage recall so you convert "16⅔%" into "1/6" or "12.5%" into "1/8" mentally without long multiplication. For Mensuration, keep 2D area formulas cleanly separated from 3D curved surface area (CSA), total surface area (TSA), and volume.',
      ],
      paragraphsHi: [
        'तेज़ गणित के लिए प्रतिशत को सीधे भिन्न में बदलना आना आवश्यक है—जैसे 16⅔% = 1/6 या 12.5% = 1/8। क्षेत्रमिति में 2D क्षेत्रफल और 3D वक्र पृष्ठीय क्षेत्रफल (CSA), कुल पृष्ठीय क्षेत्रफल (TSA) व आयतन का स्पष्ट अंतर याद रखें।',
      ],
      tables: [
        {
          id: 'c6-deep-tbl-frac',
          titleEn: 'High-Speed Fraction ↔ Percentage Conversion Table',
          titleHi: 'त्वरित भिन्न ↔ प्रतिशत तालिका',
          headersEn: ['Fraction', 'Percentage', 'Fraction', 'Percentage'],
          headersHi: ['भिन्न', 'प्रतिशत', 'भिन्न', 'प्रतिशत'],
          rows: [
            { en: ['1/2', '50%', '1/9', '11.11% (11 1/9%)'], hi: ['1/2', '50%', '1/9', '11.11% (11 1/9%)'] },
            { en: ['1/3', '33.33% (33 1/3%)', '1/11', '9.09% (9 1/11%)'], hi: ['1/3', '33.33% (33 1/3%)', '1/11', '9.09% (9 1/11%)'] },
            { en: ['1/6', '16.67% (16 2/3%)', '1/12', '8.33% (8 1/3%)'], hi: ['1/6', '16.67% (16 2/3%)', '1/12', '8.33% (8 1/3%)'] },
            { en: ['1/7', '14.28% (14 2/7%)', '1/15', '6.67% (6 2/3%)'], hi: ['1/7', '14.28% (14 2/7%)', '1/15', '6.67% (6 2/3%)'] },
            { en: ['1/8', '12.5% (12 1/2%)', '1/16', '6.25% (6 1/4%)'], hi: ['1/8', '12.5% (12 1/2%)', '1/16', '6.25% (6 1/4%)'] },
          ],
        },
        {
          id: 'c6-deep-tbl-mensuration',
          titleEn: 'Complete 2D / 3D Mensuration & Statistics Matrix',
          titleHi: 'पूर्ण 2D / 3D क्षेत्रमिति एवं सांख्यिकी सूत्र',
          pyqBadge: 'Verified NCERT',
          headersEn: ['Shape / Concept', 'Area / Surface Area', 'Volume / Key Relation'],
          headersHi: ['आकृति / सूत्र', 'क्षेत्रफल / पृष्ठीय क्षेत्रफल', 'आयतन / प्रमुख संबंध'],
          rows: [
            { en: ['Trapezium (समलंब)', '½ × (sum of parallel sides) × h', '2D figure'], hi: ['समलंब चतुर्भुज', '½ × (समानांतर भुजाओं का योग) × h', '2D आकृति'] },
            { en: ['Rhombus (समचतुर्भुज)', '½ × d₁ × d₂', 'Side a = √((d₁/2)² + (d₂/2)²)'], hi: ['समचतुर्भुज', '½ × d₁ × d₂', 'भुजा a = √((d₁/2)² + (d₂/2)²)'] },
            { en: ['Cylinder (बेलन)', 'CSA: 2πrh | TSA: 2πr(r + h)', 'Volume: πr²h'], hi: ['बेलन', 'CSA: 2πrh | TSA: 2πr(r + h)', 'आयतन: πr²h'] },
            { en: ['Cone (शंकु)', 'CSA: πrl | TSA: πr(r + l)', 'Volume: ⅓πr²h (where l = √(r²+h²))'], hi: ['शंकु', 'CSA: πrl | TSA: πr(r + l)', 'आयतन: ⅓πr²h (l = √(r²+h²))'] },
            { en: ['Sphere / Hemisphere', 'Sphere: 4πr² | Hemi TSA: 3πr²', 'Sphere: (4/3)πr³ | Hemi: (2/3)πr³'], hi: ['गोला / अर्धगोला', 'गोला: 4πr² | अर्धगोला TSA: 3πr²', 'गोला: (4/3)πr³ | अर्धगोला: (2/3)πr³'] },
            { en: ['Empirical Stats Formula', 'Mode = 3(Median) − 2(Mean)', 'Works for moderately skewed data'], hi: ['सांख्यिकी संबंध सूत्र', 'बहुलक = 3(माध्यिका) − 2(माध्य)', 'NCERT मानक सूत्र'] },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Taking simple arithmetic average for Average Speed when distances are equal.',
      trapHi: 'समान दूरी के लिए औसत चाल को सीधे (x + y)/2 मान लेना।',
      factEn: 'For equal distances at speeds x and y, Average Speed = 2xy / (x + y) (Harmonic Mean), NOT (x + y)/2.',
      factHi: 'समान दूरी के लिए औसत चाल = 2xy / (x + y) होती है, (x + y)/2 नहीं।',
    },
    {
      trapEn: 'Adding two successive discounts/increases directly (e.g., 20% + 20% = 40%).',
      trapHi: 'दो क्रमिक छूट या वृद्धि को सीधे जोड़ देना (20% + 20% = 40%)।',
      factEn: 'Successive % formula: a + b + (ab/100). Two successive 20% discounts = 20 + 20 − 4 = 36% net discount.',
      factHi: 'दो क्रमिक 20% छूट का समतुल्य बट्टा = 20 + 20 − (20×20)/100 = 36% (40% नहीं)।',
    },
    {
      trapEn: 'Calculating a dishonest dealer’s false-weight profit on the claimed weight instead of actual weight given.',
      trapHi: 'बेईमान दुकानदार का लाभ सही बाट (1000g) पर निकाल देना।',
      factEn: 'Profit % = [Error / (True − Error)] × 100. Giving 800g instead of 1000g yields 200/800 × 100 = 25% profit (NOT 20%).',
      factHi: 'वास्तविक लाभ % = [त्रुटि / (सही बाट − त्रुटि)] × 100। 1000g की जगह 800g देने पर 200/800 × 100 = 25% लाभ होगा (20% नहीं)।',
    },
    {
      trapEn: 'Treating "All A are B" + "No A are B" as an Either–Or pair in Syllogism.',
      trapHi: 'न्याय निगमन में "सभी + कोई नहीं" को Either–Or पूरक युग्म मान लेना।',
      factEn: 'Valid Either–Or pairs are strictly "Some + No" and "Some + Some Not" (same elements, both uncertain). "All + No" can both be false simultaneously!',
      factHi: 'केवल "कुछ + कोई नहीं" और "कुछ + कुछ नहीं" ही वैध Either–Or युग्म हैं; "सभी + कोई नहीं" एक साथ असत्य हो सकते हैं।',
    },
    {
      trapEn: 'Applying LCM × HCF = A × B × C for three numbers.',
      trapHi: 'तीन संख्याओं के लिए LCM × HCF = A × B × C लगा देना।',
      factEn: 'The identity LCM × HCF = Product of numbers holds strictly for TWO numbers only (e.g., for 2, 4, 6: LCM=12, HCF=2 → 24 ≠ 48).',
      factHi: 'सूत्र LCM × HCF = संख्याओं का गुणनफल केवल दो संख्याओं पर ही सत्य होता है, तीन पर नहीं।',
    },
    {
      trapEn: 'Saying clock hands form a straight line only 11 times in 12 hours.',
      trapHi: '12 घंटे में घड़ी की सुइयों के सीधी रेखा में आने की संख्या 11 मान लेना।',
      factEn: '"Coincide (0°)" = 11 times and "Opposite (180°)" = 11 times in 12 hrs. Together, "Straight line (0° OR 180°)" = 22 times in 12 hrs (44 times in 24 hrs)!',
      factHi: '12 घंटे में संपाती (0°) = 11 बार तथा विपरीत (180°) = 11 बार। अतः "सीधी रेखा" कुल 22 बार (24 घंटे में 44 बार) बनती है।',
    },
  ],
};

import { CetChapterDeepData } from '../types';
import { CH7_BOOK_PROSE_CHAPTERS } from './ch7Volumes/bookProseChapters';
import { CH7_VOL1_HINDI_VYAKARAN } from './ch7Volumes/vol1HindiVyakaran';
import { CH7_VOL2_ENGLISH_GRAMMAR } from './ch7Volumes/vol2EnglishGrammar';

export const CH7_DEEP: CetChapterDeepData = {
  chapterId: 7,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'RBSE / NCERT Standard Hindi Vyakaran evam Rachna (Classes 9–12)',
    'Kamta Prasad Guru — Hindi Vyakaran & Dr. Raghav Prakash — Vyavaharik Samanya Hindi (Reference Patterns)',
    'High School English Grammar & Composition (Wren & Martin)',
    'Rajasthan Rajbhasha / Administrative Terminology Glossaries (CSTT, GoI)',
    'RSSB CET Graduate, Patwari & Junior Accountant Official Previous Year Keys',
  ],
  deepSections: [
    ...CH7_BOOK_PROSE_CHAPTERS,
    ...CH7_VOL1_HINDI_VYAKARAN,
    ...CH7_VOL2_ENGLISH_GRAMMAR,
    {
      id: 'c7-deep-hindi-vyakaran',
      titleEn: 'Hindi Varn-Vichar, Shabd-Yugm & Official Administrative Glossary',
      titleHi: 'हिंदी वर्ण-विचार, समश्रुत भिन्नार्थक शब्द एवं कार्यालयी शब्दावली',
      paragraphsEn: [
        'Beyond Sandhi and Samas, RSSB Hindi papers consistently reward mastery of three high-scoring topics: (1) Phonetics/Varn-Vichar (Alpaprana vs Mahaprana, Aghosh vs Saghosh), (2) Homophonic Confusing Word Pairs (Shabd-Yugm), and (3) Official Hindi↔English Administrative Terminology (Paribhashik Shabdavali).',
      ],
      paragraphsHi: [
        'संधि और समास के अतिरिक्त RSSB हिंदी प्रश्नपत्रों में तीन उच्च-स्कोरिंग क्षेत्र सर्वाधिक अंक दिलाते हैं: (1) वर्ण-विचार (अल्पप्राण/महाप्राण, अघोष/सघोष), (2) समश्रुत भिन्नार्थक शब्द-युग्म, और (3) कार्यालयी पारिभाषिक शब्दावली (अंग्रेजी-हिंदी आधिकारिक शब्द)।',
      ],
      tables: [
        {
          id: 'c7-deep-tbl-varn',
          titleEn: 'Hindi Consonants Classification Matrix',
          titleHi: 'हिंदी व्यंजन वर्गीकरण तालिका (अल्पप्राण/महाप्राण, अघोष/सघोष)',
          pyqBadge: 'RBSE Verified',
          headersEn: ['Property', 'Consonants Included'],
          headersHi: ['वर्गीकरण', 'शामिल वर्ण'],
          rows: [
            { en: ['Alpaprana (less breath)', '1st, 3rd, 5th of each varg (क,ग,ङ...) + य, र, ल, व + all vowels'], hi: ['अल्पप्राण', 'प्रत्येक वर्ग का 1, 3, 5वाँ वर्ण + य, र, ल, व + सभी स्वर'] },
            { en: ['Mahaprana (more breath)', '2nd, 4th of each varg (ख,घ...) + श, ष, स, ह'], hi: ['महाप्राण', 'प्रत्येक वर्ग का 2, 4वाँ वर्ण + श, ष, स, ह (ऊष्म)'] },
            { en: ['Aghosh (voiceless)', '1st, 2nd of each varg + श, ष, स'], hi: ['अघोष', 'प्रत्येक वर्ग का 1, 2रा वर्ण + श, ष, स'] },
            { en: ['Saghosh / Ghosh (voiced)', '3rd, 4th, 5th of each varg + य, र, ल, व, ह + all vowels'], hi: ['सघोष / घोष', 'प्रत्येक वर्ग का 3, 4, 5वाँ वर्ण + य, र, ल, व, ह + सभी स्वर'] },
          ],
        },
        {
          id: 'c7-deep-tbl-glossary',
          titleEn: 'Shabd-Yugm & Official Administrative Glossary (CSTT)',
          titleHi: 'प्रमुख शब्द-युग्म एवं कार्यालयी पारिभाषिक शब्दावली',
          headersEn: ['Term / Pair', 'Verified Exact Meaning'],
          headersHi: ['शब्द / युग्म', 'सत्यापित सटीक अर्थ'],
          rows: [
            { en: ['अनल – अनिल', 'अनल = अग्नि (Fire) | अनिल = वायु (Wind)'], hi: ['अनल – अनिल', 'अनल = अग्नि | अनिल = वायु'] },
            { en: ['अभिज्ञ – अनभिज्ञ', 'अभिज्ञ = जानकार (Knowing) | अनभिज्ञ = अनजान (Ignorant)'], hi: ['अभिज्ञ – अनभिज्ञ', 'अभिज्ञ = जानकार | अनभिज्ञ = अनजान'] },
            { en: ['कपिश – कपीश', 'कपिश = मटमैला/भूरा (Brownish) | कपीश = वानरों के स्वामी (हनुमान/सुग्रीव)'], hi: ['कपिश – कपीश', 'कपिश = भूरा/मटमैला | कपीश = हनुमान / सुग्रीव'] },
            { en: ['Gazette / Notification', 'राजपत्र (Gazette) | अधिसूचना (Notification)'], hi: ['Gazette / Notification', 'राजपत्र | अधिसूचना'] },
            { en: ['Memorandum / Circular', 'ज्ञापन (Memorandum) | परिपत्र (Circular)'], hi: ['Memorandum / Circular', 'ज्ञापन | परिपत्र'] },
            { en: ['Endorsement / Ratification', 'पृष्ठांकन (Endorsement) | अनुसमर्थन (Ratification)'], hi: ['Endorsement / Ratification', 'पृष्ठांकन | अनुसमर्थन'] },
            { en: ['Quorum / Tribunal', 'गणपूर्ति (Quorum) | अधिकरण (Tribunal)'], hi: ['Quorum / Tribunal', 'गणपूर्ति | अधिकरण'] },
          ],
        },
      ],
    },
    {
      id: 'c7-deep-english-rules',
      titleEn: 'English Determiners, Subject-Verb Rules & Confusing Pairs',
      titleHi: 'अंग्रेजी निर्धारक (Determiners), कर्ता-क्रिया सहमति एवं भ्रामक शब्द',
      paragraphsEn: [
        'In General English, the most repeated non-preposition traps test subtle quantifiers (few / a few / the few for countable plural nouns; little / a little / the little for uncountable nouns), subject-verb agreement with collective/either-or subjects, and Direct-to-Indirect speech backshifting of time adverbs.',
      ],
      paragraphsHi: [
        'सामान्य अंग्रेजी में सर्वाधिक पूछे जाने वाले नियम हैं: गणनीय संज्ञा के लिए few/a few/the few व अगणनीय के लिए little/a little/the little का अंतर, Either-Or/Neither-Nor के साथ नजदीकी कर्ता के अनुसार क्रिया, तथा Indirect Speech में समय सूचक शब्दों का परिवर्तन।',
      ],
      tables: [
        {
          id: 'c7-deep-tbl-eng',
          titleEn: 'Verified English Grammar & Confusing Pairs Matrix',
          titleHi: 'सत्यापित अंग्रेजी व्याकरण नियम एवं भ्रामक शब्द युग्म',
          headersEn: ['Rule / Word Pair', 'Exact Usage & Distinction'],
          headersHi: ['नियम / शब्द युग्म', 'सटीक प्रयोग एवं अंतर'],
          rows: [
            { en: ['Few / A few / The few', 'Few = almost none (negative) | A few = some (positive) | The few = all that exist (countable)'], hi: ['Few / A few / The few', 'Few = लगभग शून्य | A few = कुछ | The few = जो थोड़े से हैं सभी (गणनीय)'] },
            { en: ['Little / A little / The little', 'Same logic strictly for UNCOUNTABLE nouns (water, time, money)'], hi: ['Little / A little / The little', 'यही नियम केवल अगणनीय संज्ञा (water, time, money) हेतु'] },
            { en: ['Either…or / Neither…nor', 'Verb agrees with the NEAREST subject (e.g., Neither he nor his friends ARE ready)'], hi: ['Either…or / Neither…nor', 'क्रिया अपने सबसे निकट वाले कर्ता के अनुसार होती है'] },
            { en: ['Affect vs Effect', 'Affect = verb (to influence) | Effect = noun (result/outcome)'], hi: ['Affect बनाम Effect', 'Affect = क्रिया (प्रभावित करना) | Effect = संज्ञा (प्रभाव/परिणाम)'] },
            { en: ['Principal vs Principle', 'Principal = head of school / main | Principle = moral rule or law'], hi: ['Principal बनाम Principle', 'Principal = प्राचार्य/मुख्य | Principle = सिद्धांत'] },
            { en: ['Stationary vs Stationery', 'Stationary = not moving (still) | Stationery = paper, pens, office goods'], hi: ['Stationary बनाम Stationery', 'Stationary = स्थिर | Stationery = लेखन सामग्री'] },
            { en: ['Direct → Indirect Time Words', 'Now→Then | Today→That day | Yesterday→Previous day | Tomorrow→Next day'], hi: ['Direct → Indirect समय परिवर्तन', 'Now→Then | Today→That day | Yesterday→Previous day | Tomorrow→Next day'] },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Assuming "अभिज्ञ" means ignorant in Hindi.',
      trapHi: '"अभिज्ञ" का अर्थ अनजान समझ लेना।',
      factEn: 'अभिज्ञ means "knowledgeable / aware", while अनभिज्ञ means "ignorant / unaware".',
      factHi: 'अभिज्ञ = जानकार; अनभिज्ञ = अनजान (विलोम जोड़ी)।',
    },
    {
      trapEn: 'Using a plural verb after "One of the" + plural noun.',
      trapHi: '"One of the students" के बाद plural verb लगा देना।',
      factEn: 'Correct rule: "One of the + plural noun + SINGULAR verb" (e.g., One of the boys IS absent).',
      factHi: 'सही नियम: "One of the + बहुवचन संज्ञा + एकवचन क्रिया" (उदा. One of the boys IS absent)।',
    },
    {
      trapEn: 'Writing "अनेकों" in Hindi sentence-correction questions.',
      trapHi: 'वाक्य-शुद्धि में "अनेकों लोग" को सही मान लेना।',
      factEn: '"अनेक" is already plural (opposite of "एक"). "अनेकों" is grammatically incorrect — always choose "अनेक".',
      factHi: '"अनेक" स्वयं बहुवचन शब्द है ("एक" का विलोम)। अतः "अनेकों" सदैव अशुद्ध होता है — शुद्ध रूप "अनेक" है।',
    },
    {
      trapEn: 'Confusing करण कारक "से" with अपादान कारक "से".',
      trapHi: 'करण कारक और अपादान कारक दोनों के "से" को एक समझ लेना।',
      factEn: 'करण से = instrument/means ("कलम से लिखा"). अपादान से = separation, fear, or comparison ("पेड़ से पत्ता गिरा", "शेर से डरा").',
      factHi: 'करण "से" = साधन/माध्यम ("कलम से लिखा")। अपादान "से" = अलग होना, डर या तुलना ("पेड़ से पत्ता गिरा")।',
    },
    {
      trapEn: 'Using Present Perfect with "yesterday", "ago", or "last week".',
      trapHi: 'yesterday / ago / last week के साथ has/have + V3 लगा देना।',
      factEn: 'Definite past time markers strictly require Simple Past (V2): "I saw him yesterday" (NOT "I have seen him yesterday").',
      factHi: 'निश्चित भूतकाल सूचक शब्दों (yesterday, ago, last week) के साथ सदैव Simple Past (V2) आता है, Present Perfect कभी नहीं।',
    },
    {
      trapEn: 'Matching the verb to the second subject after "as well as" / "along with".',
      trapHi: '"as well as" या "along with" के बाद दूसरे कर्ता के अनुसार क्रिया लगाना।',
      factEn: 'Unlike "neither…nor" (nearest subject), "as well as / along with / together with" ALWAYS agree with the FIRST subject ("The captain, along with his players, IS here").',
      factHi: '"as well as / along with / together with" में क्रिया सदैव प्रथम कर्ता के अनुसार होती है ("The captain, along with his players, IS here")।',
    },
  ],
};

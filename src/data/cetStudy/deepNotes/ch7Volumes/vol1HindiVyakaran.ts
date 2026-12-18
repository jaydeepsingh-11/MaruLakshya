import { CetDeepSection } from '../../types';

/**
 * Chapter 7 Reference Volume 1: Hindi Swar Sandhi 5 Types, 8 Karak Signs,
 * Non-overlapping Shabd-Yugm & Extended CSTT Administrative Glossary.
 */
export const CH7_VOL1_HINDI_VYAKARAN: CetDeepSection[] = [
  {
    id: 'c7-vol1-sandhi-karak',
    titleEn: 'Hindi Sandhi Patterns & 8 Karak Vibhakti Table',
    titleHi: 'हिंदी संधि भेद सूत्र एवं 8 कारक विभक्ति तालिका',
    paragraphsEn: [
      'Use these compact tables to verify all five vowel-sandhi transformations alongside the exact vibhakti markers separating Karan from Apadan and Karm from Sampradan.',
    ],
    paragraphsHi: [
      'स्वर संधि के पाँचों भेदों के सूत्र तथा आठों कारकों के विभक्ति चिह्नों के त्वरित पुनरावलोकन हेतु यह संदर्भ तालिका अत्यंत उपयोगी है।',
    ],
    tables: [
      {
        id: 'c7-vol1-tbl-sandhi',
        titleEn: 'The 5 Types of Swar Sandhi & Key Examples',
        titleHi: 'स्वर संधि के पाँचों भेद एवं मानक उदाहरण',
        pyqBadge: 'RBSE Standard',
        headersEn: ['Sandhi Type', 'Phonetic Rule', 'Standard Examples'],
        headersHi: ['संधि भेद', 'ध्वनि परिवर्तन नियम', 'मानक उदाहरण'],
        rows: [
          { en: ['दीर्घ संधि', 'अ/आ + अ/आ = आ; इ/ई = ई; उ/ऊ = ऊ', 'विद्या+आलय = विद्यालय | कपि+ईश = कपीश'], hi: ['दीर्घ संधि', 'अ/आ = आ; इ/ई = ई; उ/ऊ = ऊ', 'विद्या+आलय = विद्यालय | भानु+उदय = भानूदय'] },
          { en: ['गुण संधि', 'अ/आ + इ/ई = ए; + उ/ऊ = ओ; + ऋ = अर्', 'नर+इंद्र = नरेंद्र | महा+ऋषि = महर्षि'], hi: ['गुण संधि', 'अ/आ + इ/ई = ए; + उ/ऊ = ओ; + ऋ = अर्', 'नर+इंद्र = नरेंद्र | सूर्य+उदय = सूर्योदय'] },
          { en: ['वृद्धि संधि', 'अ/आ + ए/ऐ = ऐ; + ओ/औ = औ', 'एक+एक = एकैक | सदा+एव = सदैव'], hi: ['वृद्धि संधि', 'अ/आ + ए/ऐ = ऐ; + ओ/औ = औ', 'सदा+एव = सदैव | महा+औषधि = महौषधि'] },
          { en: ['यण् संधि', 'इ/ई→य्, उ/ऊ→व्, ऋ→र् (+ भिन्न स्वर)', 'सु+आगत = स्वागत | प्रति+एक = प्रत्येक'], hi: ['यण् संधि', 'इ/ई→य्, उ/ऊ→व्, ऋ→र् (+ भिन्न स्वर)', 'अति+अंत = अत्यंत | पितृ+आज्ञा = पित्राज्ञा'] },
          { en: ['अयादि संधि', 'ए→अय्, ऐ→आय्, ओ→अव्, औ→आव्', 'ने+अन = नयन | पौ+अक = पावक'], hi: ['अयादि संधि', 'ए→अय्, ऐ→आय्, ओ→अव्, औ→आव्', 'ने+अन = नयन | पौ+अक = पावक'] },
        ],
      },
      {
        id: 'c7-vol1-tbl-karak',
        titleEn: 'The 8 Hindi Karaks & Identifying Postpositions',
        titleHi: 'हिंदी के आठ कारक एवं विभक्ति चिह्न',
        headersEn: ['Karak', 'Vibhakti Sign', 'Key Usage Clue'],
        headersHi: ['कारक', 'विभक्ति चिह्न', 'प्रमुख पहचान'],
        rows: [
          { en: ['कर्ता / कर्म', 'ने / को', 'Subject / Direct object (राम ने पुस्तक पढ़ी)'], hi: ['कर्ता / कर्म', 'ने / को', 'क्रिया करने वाला / फल पड़ने वाला'] },
          { en: ['करण', 'से, के द्वारा', 'Instrument / tool (कलम से लिखना)'], hi: ['करण', 'से, के द्वारा', 'साधन या माध्यम का भाव'] },
          { en: ['संप्रदान', 'को, के लिए', 'Purpose / permanent gift (गरीबों को दान)'], hi: ['संप्रदान', 'को, के लिए', 'देने या उद्देश्य का भाव'] },
          { en: ['अपादान', 'से (अलग होना)', 'Separation, fear, comparison (पेड़ से पत्ता गिरा)'], hi: ['अपादान', 'से (अलगाव)', 'अलग होने, डरने व तुलना का भाव'] },
          { en: ['संबंध / अधिकरण / संबोधन', 'का-के-की / में-पर / हे-अरे', 'Possession / Location / Addressing'], hi: ['संबंध / अधिकरण / संबोधन', 'का-के-की / में-पर / हे-अरे', 'रिश्ता / आधार-स्थान / पुकारना'] },
        ],
      },
    ],
  },
  {
    id: 'c7-vol1-yugm-glossary-ext',
    titleEn: 'High-Yield Shabd-Yugm & Extended Administrative Glossary',
    titleHi: 'नए समश्रुत भिन्नार्थक शब्द-युग्म एवं विस्तृत पारिभाषिक शब्दावली',
    paragraphsEn: [
      'A fresh set of RSSB-repeated homophone pairs and official English↔Hindi government terms complementing those in the base deep-notes table without repetition.',
    ],
    paragraphsHi: [
      'मूल अध्याय में दी गई तालिका के अतिरिक्त ये नए समश्रुत शब्द-युग्म और कार्यालयी पारिभाषिक शब्द जूनियर अकाउंटेंट, पटवारी व CET में निरंतर पूछे जाते हैं।',
    ],
    tables: [
      {
        id: 'c7-vol1-tbl-yugm2',
        titleEn: 'Additional High-Frequency Shabd-Yugm (Zero Overlap)',
        titleHi: 'अतिरिक्त प्रमुख शब्द-युग्म (बिना दोहराव)',
        pyqBadge: 'PYQ: RSSB Hindi',
        headersEn: ['Word Pair', 'Exact Meaning Split'],
        headersHi: ['शब्द-युग्म', 'सटीक अर्थ अंतर'],
        rows: [
          { en: ['अवधि – अवधी', 'अवधि = समय-सीमा | अवधी = एक बोली/भाषा'], hi: ['अवधि – अवधी', 'अवधि = समय-सीमा | अवधी = एक हिंदी बोली/भाषा'] },
          { en: ['उपल – उत्पल', 'उपल = पत्थर | उत्पल = कमल'], hi: ['उपल – उत्पल', 'उपल = पत्थर | उत्पल = कमल'] },
          { en: ['कुल – कूल', 'कुल = वंश/योग | कूल = किनारा'], hi: ['कुल – कूल', 'कुल = वंश/योग | कूल = किनारा'] },
          { en: ['चीर – चिर', 'चीर = वस्त्र | चिर = दीर्घकालीन/पुराना'], hi: ['चीर – चिर', 'चीर = वस्त्र | चिर = दीर्घ/पुराना'] },
          { en: ['तरणि – तरणी', 'तरणि = सूर्य | तरणी = नाव'], hi: ['तरणि – तरणी', 'तरणि = सूर्य | तरणी = नाव'] },
          { en: ['परिणाम – परिमाण', 'परिणाम = नतीजा | परिमाण = मात्रा/नाप'], hi: ['परिणाम – परिमाण', 'परिणाम = नतीजा | परिमाण = मात्रा/नाप'] },
          { en: ['प्रसाद – प्रासाद', 'प्रसाद = कृपा/भोग | प्रासाद = महल'], hi: ['प्रसाद – प्रासाद', 'प्रसाद = कृपा/भोग | प्रासाद = महल'] },
          { en: ['ग्रह – गृह / शंकर – संकर', 'ग्रह = नक्षत्र, गृह = घर | शंकर = शिव, संकर = मिश्रित'], hi: ['ग्रह – गृह / शंकर – संकर', 'ग्रह = नक्षत्र, गृह = घर | शंकर = शिव, संकर = मिश्रित'] },
        ],
      },
      {
        id: 'c7-vol1-tbl-cstt2',
        titleEn: 'Extended Official Administrative Terminology (CSTT)',
        titleHi: 'विस्तृत कार्यालयी पारिभाषिक शब्दावली (अतिरिक्त)',
        headersEn: ['English Term', 'Hindi Equivalent', 'English Term', 'Hindi Equivalent'],
        headersHi: ['अंग्रेज़ी शब्द', 'हिंदी अर्थ', 'अंग्रेज़ी शब्द', 'हिंदी अर्थ'],
        rows: [
          { en: ['Ad-hoc', 'तदर्थ', 'Affidavit', 'शपथ-पत्र'], hi: ['Ad-hoc', 'तदर्थ', 'Affidavit', 'शपथ-पत्र'] },
          { en: ['Amendment', 'संशोधन', 'Arrears', 'बकाया राशि'], hi: ['Amendment', 'संशोधन', 'Arrears', 'बकाया राशि'] },
          { en: ['Cadre', 'संवर्ग', 'Consensus', 'सर्वसम्मति'], hi: ['Cadre', 'संवर्ग', 'Consensus', 'सर्वसम्मति'] },
          { en: ['Contempt', 'अवमानना', 'Deputation', 'प्रतिनियुक्ति'], hi: ['Contempt', 'अवमानना', 'Deputation', 'प्रतिनियुक्ति'] },
          { en: ['Discrepancy', 'विसंगति', 'Indemnity', 'क्षतिपूर्ति'], hi: ['Discrepancy', 'विसंगति', 'Indemnity', 'क्षतिपूर्ति'] },
          { en: ['Ordinance', 'अध्यादेश', 'Probation', 'परिवीक्षा'], hi: ['Ordinance', 'अध्यादेश', 'Probation', 'परिवीक्षा'] },
          { en: ['Tender', 'निविदा', 'Vigilance', 'सतर्कता'], hi: ['Tender', 'निविदा', 'Vigilance', 'सतर्कता'] },
        ],
      },
    ],
  },
];

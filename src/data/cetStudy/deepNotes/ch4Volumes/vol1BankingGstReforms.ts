import { CetDeepSection } from '../../types';

/**
 * Chapter 4 Reference Volume 1: Apex Development Banks, Regulators, GST 2.0 Framework & Agricultural Revolutions.
 */
export const CH4_VOL1_BANKING_GST_REFORMS: CetDeepSection[] = [
  {
    id: 'c4-vol1-apex-regulators',
    titleEn: 'All-India Apex Financial Institutions & Market Regulators',
    titleHi: 'भारत की शीर्ष वित्तीय संस्थाएँ एवं बाजार नियामक',
    paragraphsEn: [
      'Beyond the RBI and commercial banks, specialized statutory agencies provide long-term refinancing, housing credit, MSME support, export guarantees, and sector-specific regulation. Matching each institution accurately to its headquarters and founding year is a staple of CET, Junior Accountant, and RAS examinations.',
    ],
    paragraphsHi: [
      'RBI व वाणिज्यिक बैंकों के अतिरिक्त विशिष्ट वैधानिक संस्थाएँ दीर्घकालिक पुनर्वित्त, आवास ऋण, MSME सहायता, निर्यात प्रोत्साहन तथा बाजार नियमन का कार्य करती हैं। इन संस्थाओं का स्थापना वर्ष व मुख्यालय अक्सर परीक्षा में मिलान प्रश्न के रूप में पूछा जाता है।',
    ],
    tables: [
      {
        id: 'c4-vol1-tbl-apex',
        titleEn: 'Apex Development Banks & Financial Regulators (Verified)',
        titleHi: 'प्रमुख शीर्ष विकास बैंक एवं नियामक संस्थाएँ',
        pyqBadge: 'PYQ: Jr. Acct. / CET',
        headersEn: ['Institution', 'Est. Year', 'Headquarters', 'Core Mandate'],
        headersHi: ['संस्था', 'स्थापना वर्ष', 'मुख्यालय', 'मुख्य कार्य'],
        rows: [
          { en: ['SIDBI', '1990 (Apr)', 'Lucknow', 'Refinancing & development of MSMEs'], hi: ['SIDBI', '1990 (अप्रैल)', 'लखनऊ', 'सूक्ष्म, लघु व मध्यम उद्योग (MSME) पुनर्वित्त'] },
          { en: ['EXIM Bank', '1982 (Jan)', 'Mumbai', 'Financing & promoting foreign trade / exports'], hi: ['EXIM बैंक', '1982 (जनवरी)', 'मुंबई', 'विदेशी व्यापार एवं निर्यात का वित्तपोषण'] },
          { en: ['NHB (National Housing Bank)', '1988 (Jul)', 'New Delhi', 'Apex agency for housing finance promotion'], hi: ['राष्ट्रीय आवास बैंक (NHB)', '1988 (जुलाई)', 'नई दिल्ली', 'आवास वित्त संस्थाओं का शीर्ष विकास बैंक'] },
          { en: ['SEBI', '1988 (Stat. 1992)', 'Mumbai', 'Capital, stock & mutual fund market regulator'], hi: ['SEBI', '1988 (वैधानिक 1992)', 'मुंबई', 'शेयर बाजार व म्यूचुअल फंड का नियामक'] },
          { en: ['IRDAI', '1999 (Stat. 2000)', 'Hyderabad', 'Insurance sector regulator (Malhotra Comm.)'], hi: ['IRDAI', '1999 (वैधानिक 2000)', 'हैदराबाद', 'बीमा क्षेत्र का नियामक (मल्होत्रा समिति)'] },
          { en: ['PFRDA', '2003 (Stat. 2013)', 'New Delhi', 'Pension funds & NPS regulator'], hi: ['PFRDA', '2003 (वैधानिक 2013)', 'नई दिल्ली', 'पेंशन निधि व NPS का नियामक'] },
        ],
      },
    ],
  },
  {
    id: 'c4-vol1-gst-revolutions',
    titleEn: 'GST Structural Matrix & Major Agricultural Revolutions of India',
    titleHi: 'GST कर संरचना एवं भारत की प्रमुख कृषि क्रांतियाँ',
    paragraphsEn: [
      'A clear comparison of GST components, excluded commodities, and the September 2025 GST 2.0 rate rationalisation removes common confusion between the original 2017 slabs and the current streamlined tiers. Alongside this, the complete agricultural revolutions matrix remains one of the highest-yield quick-recall tables in Rajasthan competitive exams.',
    ],
    paragraphsHi: [
      'GST के विभिन्न घटकों, छूट प्राप्त वस्तुओं तथा सितंबर 2025 से प्रभावी GST 2.0 युक्तिसंगत दरों की तुलना परीक्षा में पुराने व नए स्लैब के भ्रम को दूर करती है। इसके साथ ही भारत की प्रमुख कृषि क्रांतियों की सूची प्रत्येक प्रतियोगी परीक्षा के लिए अत्यंत उपयोगी है।',
    ],
    tables: [
      {
        id: 'c4-vol1-tbl-gst',
        titleEn: 'GST Framework — Components, Excluded Items & 2025 Rationalisation',
        titleHi: 'GST संरचना — घटक, अपवर्जित वस्तुएँ एवं 2025 युक्तिसंगत स्लैब',
        pyqBadge: 'Updated 2025–26',
        headersEn: ['Parameter', 'Verified Provision'],
        headersHi: ['बिंदु', 'सत्यापित प्रावधान'],
        rows: [
          { en: ['Subsumed Old Taxes', 'Excise Duty, Service Tax, VAT, CST, Octroi, Entry Tax, Luxury Tax'], hi: ['समाहित पुराने कर', 'उत्पाद शुल्क, सेवा कर, VAT, CST, चुंगी, प्रवेश कर, विलासिता कर'] },
          { en: ['Constitutional Exclusions', 'Alcohol for human consumption (permanently outside GST)'], hi: ['संवैधानिक रूप से बाहर', 'मानव उपभोग हेतु मदिरा (स्थायी रूप से GST के बाहर)'] },
          { en: ['Pending Council Decision', '5 Petroleum items: Crude, Diesel, Petrol, Natural Gas, ATF'], hi: ['परिषद के निर्णय तक बाहर', '5 पेट्रोलियम उत्पाद: कच्चा तेल, डीजल, पेट्रोल, प्राकृतिक गैस, ATF'] },
          { en: ['Original Slabs (2017)', '0%, 5%, 12%, 18%, 28% (+ Compensation Cess on sin/luxury goods)'], hi: ['मूल स्लैब (2017)', '0%, 5%, 12%, 18%, 28% (+ हानिकारक/विलासिता वस्तुओं पर उपकर)'] },
          { en: ['GST 2.0 Slabs (w.e.f. 22 Sept 2025)', '0% (essentials, indiv. health/life insurance), 5% (merit), 18% (standard), 40% (sin/luxury); 3% on gold'], hi: ['GST 2.0 स्लैब (22 सितंबर 2025 से)', '0% (आवश्यक वस्तु/व्यक्तिगत स्वास्थ्य-जीवन बीमा), 5% (मेरिट), 18% (मानक), 40% (विलासिता/हानिकारक); सोने पर 3%'] },
        ],
      },
      {
        id: 'c4-vol1-tbl-revolutions',
        titleEn: 'Complete Table of Indian Agricultural & Allied Revolutions',
        titleHi: 'भारत की प्रमुख कृषि एवं संबद्ध क्रांतियाँ',
        pyqBadge: 'PYQ: Patwari / CET',
        headersEn: ['Revolution', 'Primary Commodity / Sector', 'Key Pioneer (if noted)'],
        headersHi: ['क्रांति', 'प्रमुख उत्पाद / क्षेत्र', 'प्रमुख जनक / नोट'],
        rows: [
          { en: ['Green Revolution', 'Foodgrains (Wheat & Rice)', 'M.S. Swaminathan (India) / N. Borlaug'], hi: ['हरित क्रांति', 'खाद्यान्न (गेहूँ व चावल)', 'एम.एस. स्वामीनाथन (भारत) / नॉर्मन बोरलॉग'] },
          { en: ['Blue Revolution', 'Fisheries & Aquaculture', 'Dr. Arun Krishnan / Hiralal Chaudhuri'], hi: ['नीली क्रांति', 'मत्स्य उत्पादन', 'डॉ. अरुण कृष्णन / हीरालाल चौधरी'] },
          { en: ['Yellow Revolution', 'Oilseeds (Mustard, etc.)', 'Sam Pitroda (Oilseeds Tech Mission)'], hi: ['पीली क्रांति', 'तिलहन उत्पादन (सरसों आदि)', 'सैम पित्रोदा'] },
          { en: ['Pink Revolution', 'Onion & Prawn / Meat processing', 'Durgesh Patel'], hi: ['गुलाबी क्रांति', 'प्याज, झींगा व मांस प्रसंस्करण', 'दुर्गेश पटेल'] },
          { en: ['Silver Revolution', 'Eggs & Poultry production', 'Indira Gandhi era mission'], hi: ['रजत क्रांति', 'अंडा एवं कुक्कुट उत्पादन', '—'] },
          { en: ['Golden Revolution', 'Horticulture, Fruits & Honey', 'Nirpakh Tutej'], hi: ['सुनहरी (स्वर्ण) क्रांति', 'बागवानी, फल व शहद उत्पादन', 'निरपख तुतेज'] },
          { en: ['Brown Revolution', 'Leather / Cocoa / Non-conventional energy', '—'], hi: ['भूरी क्रांति', 'चमड़ा / कोको / गैर-परंपरागत ऊर्जा', '—'] },
          { en: ['Grey Revolution', 'Fertilizer production', '—'], hi: ['धूसर (ग्रे) क्रांति', 'उर्वरक उत्पादन', '—'] },
          { en: ['Red / Round Revolution', 'Red: Meat & Tomato | Round: Potato', 'Vishal Tewari (Red)'], hi: ['लाल / गोल क्रांति', 'लाल: मांस व टमाटर | गोल: आलू', 'विशाल तिवारी (लाल क्रांति)'] },
          { en: ['Golden Fibre / Silver Fibre', 'Golden Fibre: Jute | Silver Fibre: Cotton', 'High-frequency matching pair'], hi: ['स्वर्ण रेशा / रजत रेशा', 'स्वर्ण रेशा: जूट | रजत रेशा: कपास', 'अक्सर पूछा जाने वाला युग्म'] },
        ],
      },
    ],
  },
];

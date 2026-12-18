import { CetDeepSection } from '../../types';

/**
 * Chapter 4 Reference Volume 2: Rajasthan Industrial Firsts, Zones/SEZs, State Agencies & Direct vs Indirect Tax Classification.
 */
export const CH4_VOL2_RAJ_ECONOMY_SCHEMES: CetDeepSection[] = [
  {
    id: 'c4-vol2-raj-industries-zones',
    titleEn: 'Historic Industrial Firsts & Major Industrial / SEZ Hubs of Rajasthan',
    titleHi: 'राजस्थान के ऐतिहासिक प्रथम उद्योग एवं प्रमुख औद्योगिक / SEZ केंद्र',
    paragraphsEn: [
      'RSSB questions on Rajasthan’s economy routinely test the state’s earliest factories (year, town, and promoter) alongside modern export zones such as Neemrana’s Japanese Zone, Sitapura (gems and jewellery), and Boranada (handicrafts). Reviewing both tables together connects pre-Independence foundations with contemporary industrial clusters.',
    ],
    paragraphsHi: [
      'राजस्थान के आर्थिक इतिहास में प्रथम कारखानों (वर्ष व स्थान) के साथ-साथ आधुनिक औद्योगिक पार्क व विशेष आर्थिक क्षेत्र (SEZ)—जैसे नीमराणा जापानी जोन, सीतापुरा (रत्न-आभूषण) और बोरानाडा (हस्तशिल्प)—लगातार परीक्षाओं में पूछे जाते हैं।',
    ],
    tables: [
      {
        id: 'c4-vol2-tbl-firsts',
        titleEn: 'Historic Industrial "Firsts" of Rajasthan (Verified)',
        titleHi: 'राजस्थान के प्रथम आधुनिक उद्योग (सत्यापित)',
        pyqBadge: 'RSSB Classic',
        headersEn: ['Industry', 'Factory Name', 'Location', 'Est. Year'],
        headersHi: ['उद्योग', 'कारखाने का नाम', 'स्थान', 'स्थापना वर्ष'],
        rows: [
          { en: ['Cotton Textile (1st)', 'The Krishna Mills Ltd.', 'Beawar (Seth Damodar Das Rathi)', '1889 (Prod. 1891)'], hi: ['प्रथम सूती वस्त्र मिल', 'द कृष्णा मिल्स लि.', 'ब्यावर (सेठ दामोदरदास राठी)', '1889 (उत्पादन 1891)'] },
          { en: ['Cement (1st)', 'ACC Cement Works', 'Lakheri (Bundi)', '1915–16 (Prod. 1917)'], hi: ['प्रथम सीमेंट कारखाना', 'ACC सीमेंट वर्क्स', 'लाखेरी (बूंदी)', '1915–16 (उत्पादन 1917)'] },
          { en: ['Sugar (1st, Private)', 'Mewar Sugar Mill', 'Bhopalsagar (Chittorgarh)', '1932'], hi: ['प्रथम चीनी मिल (निजी)', 'मेवाड़ शुगर मिल', 'भोपालसागर (चित्तौड़गढ़)', '1932'] },
          { en: ['Glass (1st)', 'Dholpur Glass Works', 'Dholpur', '1944–45'], hi: ['प्रथम काँच कारखाना', 'धौलपुर ग्लास वर्क्स', 'धौलपुर', '1944–45'] },
          { en: ['Sugar (Public Sector)', 'Sri Ganganagar Sugar Mills', 'Sri Ganganagar', '1937 (Govt 1956)'], hi: ['सार्वजनिक क्षेत्र चीनी मिल', 'गंगानगर शुगर मिल्स', 'श्रीगंगानगर', '1937 (सरकारी 1956)'] },
          { en: ['Vegetable Oil (1st)', 'Maharaja Vanaspati / Bhilwara', 'Bhilwara', '1964'], hi: ['प्रथम वनस्पति घी कारखाना', 'भीलवाड़ा इकाई', 'भीलवाड़ा', '1964'] },
        ],
      },
      {
        id: 'c4-vol2-tbl-parks',
        titleEn: 'Specialized Industrial Parks & Support Agencies in Rajasthan',
        titleHi: 'राजस्थान के प्रमुख विशेष औद्योगिक पार्क एवं सहायक संस्थाएँ',
        headersEn: ['Hub / Agency', 'Location / Year', 'Core Specialization'],
        headersHi: ['केंद्र / संस्था', 'स्थान / स्थापना', 'मुख्य विशेषज्ञता'],
        rows: [
          { en: ['Japanese Industrial Zone', 'Neemrana (Kotputli-Behror)', 'First dedicated Japanese park in India (DMIC belt)'], hi: ['जापानी औद्योगिक क्षेत्र', 'नीमराणा (कोटपूतली-बहरोड़)', 'DMIC पट्टी में स्थित प्रमुख जापानी निवेश केंद्र'] },
          { en: ['Sitapura Gems & IT Park', 'Jaipur', 'Major jewellery export, apparel & IT cluster'], hi: ['सीतापुरा रत्न एवं IT पार्क', 'जयपुर', 'रत्न-आभूषण निर्यात, परिधान व IT केंद्र'] },
          { en: ['Boranada Agro & Craft Park', 'Jodhpur', 'Export-oriented handicrafts & agro-food processing'], hi: ['बोरानाडा हस्तशिल्प पार्क', 'जोधपुर', 'हस्तशिल्प निर्यात व कृषि प्रसंस्करण'] },
          { en: ['Kaladera Agro Food Park', 'Jaipur region', 'Dedicated food processing park developed by RIICO'], hi: ['कालाडेरा एग्रो फूड पार्क', 'जयपुर क्षेत्र', 'RIICO द्वारा विकसित खाद्य प्रसंस्करण पार्क'] },
          { en: ['RuDA', 'Est. Nov 1995', 'Rural non-farm micro-enterprises (leather, wool, minor minerals)'], hi: ['रूडा (RuDA)', 'नवंबर 1995', 'ग्रामीण गैर-कृषि क्षेत्र (चमड़ा, ऊन, लघु खनिज)'] },
          { en: ['BIP', 'Est. 1991', 'Single-window investment promotion agency (Rising Rajasthan)'], hi: ['निवेश संवर्धन ब्यूरो (BIP)', '1991', 'बड़े निवेश प्रस्तावों हेतु सिंगल-विंडो समन्वय'] },
          { en: ['RSCB (Apex Bank)', 'Jaipur (14 Oct 1953)', 'Top tier of Rajasthan’s 3-tier cooperative credit system'], hi: ['राजस्थान राज्य सहकारी बैंक (RSCB)', 'जयपुर (14 अक्टू. 1953)', 'त्रि-स्तरीय सहकारी साख व्यवस्था का शीर्ष बैंक'] },
        ],
      },
    ],
  },
  {
    id: 'c4-vol2-taxes-curves',
    titleEn: 'Tax Classification (Direct vs Indirect) & Fiscal Terminology Quick Reference',
    titleHi: 'कर वर्गीकरण (प्रत्यक्ष बनाम अप्रत्यक्ष) एवं राजकोषीय शब्दावली',
    paragraphsEn: [
      'A direct tax places both the impact (initial liability) and the incidence (final economic burden) on the same person, whereas an indirect tax allows the taxpayer to shift the burden onward to the final consumer. Likewise, understanding progressive, proportional, and regressive tax structures prepares students for conceptual economics MCQs.',
    ],
    paragraphsHi: [
      'प्रत्यक्ष कर में कराघात (प्रारंभिक दायित्व) और करापात (अंतिम आर्थिक भार) एक ही व्यक्ति पर पड़ते हैं, जबकि अप्रत्यक्ष कर में कर का भार अंतिम उपभोक्ता पर स्थानांतरित हो जाता है। इसके साथ ही प्रगतिशील, आनुपातिक व प्रतिगामी करों का अंतर समझना अवधारणात्मक प्रश्नों में सहायक होता है।',
    ],
    tables: [
      {
        id: 'c4-vol2-tbl-taxes',
        titleEn: 'Direct vs Indirect Taxes & Tax Rate Structures',
        titleHi: 'प्रत्यक्ष बनाम अप्रत्यक्ष कर एवं कर प्रणाली के प्रकार',
        headersEn: ['Category', 'Key Principle / Examples'],
        headersHi: ['श्रेणी', 'मूल सिद्धांत / उदाहरण'],
        rows: [
          { en: ['Direct Taxes', 'Burden non-transferable: Income Tax, Corporate Tax, Capital Gains Tax, Securities Transaction Tax (STT)'], hi: ['प्रत्यक्ष कर', 'भार स्थानांतरित नहीं होता: आयकर, निगम कर, पूँजीगत लाभ कर, STT'] },
          { en: ['Indirect Taxes', 'Burden shifted to consumer: GST, Customs Duty, State Excise (on alcohol), Petroleum VAT'], hi: ['अप्रत्यक्ष कर', 'भार उपभोक्ता पर पड़ता है: GST, सीमा शुल्क, राज्य उत्पाद शुल्क (मदिरा), पेट्रोलियम VAT'] },
          { en: ['Progressive Tax', 'Tax rate rises as income rises (e.g., Income Tax slabs — promotes equity)'], hi: ['प्रगतिशील कर', 'आय बढ़ने के साथ कर की दर बढ़ती है (जैसे आयकर — समतामूलक)'] },
          { en: ['Regressive Tax', 'Takes a larger % share from low-income earners (e.g., flat indirect tax on essentials)'], hi: ['प्रतिगामी कर', 'कम आय वर्ग पर आय के अनुपात में अधिक भार (जैसे आवश्यक वस्तुओं पर समान अप्रत्यक्ष कर)'] },
          { en: ['Laffer Curve', 'Shows relationship between tax rates and total government tax revenue (inverted-U shape)'], hi: ['लैफर वक्र', 'कर दर और कुल कर राजस्व के मध्य संबंध (उल्टा U आकार)'] },
          { en: ['Fiscal Drag / Pump Priming', 'Fiscal Drag: inflation pushes earners into higher tax brackets | Pump Priming: govt spending to revive recession'], hi: ['राजकोषीय ड्रैग / पंप प्राइमिंग', 'राजकोषीय ड्रैग: मुद्रास्फीति से उच्च कर स्लैब में जाना | पंप प्राइमिंग: मंदी से उबरने हेतु सरकारी व्यय'] },
        ],
      },
    ],
  },
];
